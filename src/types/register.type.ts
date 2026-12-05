
export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  rePassword: string;
  phone: string;
}
 
/** Successful response shape of POST /auth/signup */
export interface RegisterResponse {
  message: string;
  user?: {
    name: string;
    email: string;
    role: string;
  };
  token?: string;
}