"use client";

import { useState, type FormEvent } from "react";
import { FiArrowRight, FiMail, FiTag, FiTruck, FiFeather } from "react-icons/fi";
import toast from "react-hot-toast";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    toast.success("Thanks for subscribing!");
    setEmail("");
  }

  return (
    <section className="mx-3 my-16 grid max-w-[1500px] gap-8 rounded-[28px] border border-emerald-100 bg-[linear-gradient(120deg,#f5fbf7,#fff_54%,#fff5f5)] p-5 shadow-[0_20px_60px_rgba(14,165,83,.08)] sm:mx-4 sm:p-8 lg:my-20 lg:grid-cols-[1.7fr_0.9fr] lg:items-center lg:p-12">
      <div className="min-w-0">
        <div className="mb-5 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"><FiMail size={22} /></span>
          <span><b className="block text-[11px] tracking-wide text-emerald-600">NEWSLETTER</b><small className="text-xs text-slate-500">50,000+ subscribers</small></span>
        </div>
        <h2 className="max-w-3xl text-2xl font-bold leading-tight text-slate-900 sm:text-3xl lg:text-4xl">Get the Freshest Updates <span className="text-emerald-600">Delivered Free</span></h2>
        <p className="mt-3 text-sm text-slate-500 sm:text-base">Weekly recipes, seasonal offers &amp; exclusive member perks.</p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-600">
          {[{ icon: FiFeather, text: "Fresh Picks Weekly" }, { icon: FiTruck, text: "Free Delivery Codes" }, { icon: FiTag, text: "Members-Only Deals" }].map(({ icon: Icon, text }) => <span key={text} className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/80 px-3 py-2"><Icon className="text-emerald-600" />{text}</span>)}
        </div>
        <form onSubmit={subscribe} className="mt-6 flex flex-col gap-2 sm:flex-row">
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <input id="newsletter-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="h-12 min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100" />
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700">Subscribe <FiArrowRight /></button>
        </form>
        <small className="mt-2 block text-[10px] text-slate-400">✨ Unsubscribe anytime. No spam, ever.</small>
      </div>
      <aside className="rounded-[22px] bg-[radial-gradient(circle_at_85%_10%,#0d76614d,transparent_30%),linear-gradient(135deg,#111827,#1f2937)] p-6 text-white shadow-xl sm:p-8">
        <span className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-500/15 px-3 py-1 text-[10px] font-bold tracking-wide text-emerald-400">📱 MOBILE APP</span>
        <h3 className="mt-4 text-xl font-bold">Shop Faster on Our App</h3>
        <p className="mt-2 text-xs leading-6 text-slate-300">Get app-exclusive deals &amp; 15% off your first order.</p>
        <div className="mt-5 grid gap-2"><a href="#app-store" className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-xs"><span className="block text-[9px] text-slate-400">DOWNLOAD ON</span> App Store</a><a href="#google-play" className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-xs"><span className="block text-[9px] text-slate-400">GET IT ON</span>▶ Google Play</a></div>
        <p className="mt-5 text-xs"><span className="text-amber-400">★★★★★</span><span className="ml-2 text-slate-400">4.9 · 100K+ downloads</span></p>
      </aside>
    </section>
  );
}
