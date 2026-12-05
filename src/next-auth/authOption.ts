import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { encode as encodeJwt } from "next-auth/jwt";

const DAY_IN_SECONDS = 24 * 60 * 60;
const THIRTY_DAYS_IN_SECONDS = 30 * DAY_IN_SECONDS;

export const authOptions: NextAuthOptions = {
  // Keep this value private. Set NEXTAUTH_SECRET in .env.local and in the
  // production deployment environment before serving authenticated routes.
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
    maxAge: THIRTY_DAYS_IN_SECONDS,
  },
  jwt: {
    maxAge: THIRTY_DAYS_IN_SECONDS,
    // A short-lived token remains invalid after one day when "Keep me signed
    // in" is unchecked, even though the browser cookie has the maximum age.
    async encode({ token, secret, maxAge }) {
      return encodeJwt({
        token,
        secret,
        maxAge: token?.rememberMe === false ? DAY_IN_SECONDS : maxAge,
      });
    },
  },
  providers: [
    Credentials({
      name: "myLogin",
      credentials: {
        email: { label: "Email", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
        rememberMe: { label: "Keep me signed in", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          throw new Error("Email and password are required.");
        }

        try {
          const payload = {
            email: credentials.email,
            password: credentials.password,
          };

          const res = await fetch(
            "https://ecommerce.routemisr.com/api/v1/auth/signin",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            },
          );

          const data = await res.json().catch(() => null);

          if (!res.ok) {
            // Credentials provider turns null into its standard credentials
            // error, which the login form can display without leaking API data.
            if (res.status === 400 || res.status === 401) return null;
            throw new Error(data?.message ?? "Unable to sign in right now.");
          }

          if (!data?.token) {
            throw new Error("The sign-in service returned an invalid response.");
          }

          return {
            id: data?.user?._id ?? data?.user?.id ?? credentials.email,
            email: data?.user?.email ?? credentials.email,
            name: data?.user?.name,
            image: data?.user?.photo ?? data?.user?.image ?? null,
            token: data.token,
            rememberMe: credentials.rememberMe === "true",
          };
        } catch (error) {
          if (error instanceof TypeError) {
            throw new Error("Could not reach the sign-in service. Check your connection and try again.");
          }
          throw error instanceof Error ? error : new Error("Unable to sign in right now.");
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const authenticatedUser = user as typeof user & {
          token?: string;
          image?: string | null;
          rememberMe?: boolean;
        };
        token.apiToken = authenticatedUser.token;
        token.userId = authenticatedUser.id;
        token.name = authenticatedUser.name;
        token.email = authenticatedUser.email;
        token.picture = authenticatedUser.image ?? token.picture;
        token.rememberMe = authenticatedUser.rememberMe ?? false;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.userId) session.user.id = String(token.userId);
      session.apiToken = typeof token.apiToken === "string" ? token.apiToken : undefined;
      return session;
    },
  },
};
