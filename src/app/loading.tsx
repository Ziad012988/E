import { FaShoppingCart } from "react-icons/fa";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-white bg-[radial-gradient(circle_at_center,rgba(34,178,76,0.10),transparent_60%)] [animation:fc-fade-in_0.3s_ease-out] motion-reduce:[animation:none]"
    >
      <style>{`
        @keyframes fc-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fc-fade-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fc-cart {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          25% { transform: translateX(-2px) rotate(-7deg); }
          75% { transform: translateX(2px) rotate(7deg); }
        }
        @keyframes fc-slide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>

      {/* Logo mark */}
      <div className="relative flex h-28 w-28 items-center justify-center">
        {/* Soft pulsing halo */}
        <span className="absolute inset-0 animate-ping rounded-full bg-green-500/15 [animation-duration:2s] motion-reduce:animate-none" />

        {/* Spinning gradient ring */}
        <span className="absolute inset-2 animate-spin rounded-full bg-[conic-gradient(from_0deg,rgba(34,178,76,0)_0%,#22b24c_100%)] [animation-duration:1.2s] motion-reduce:animate-none" />
        <span className="absolute inset-2.75 rounded-full bg-white" />

        {/* Cart icon */}
        <FaShoppingCart
          size={34}
          className="relative text-green-600 animate-[fc-cart_1.6s_ease-in-out_infinite] motion-reduce:[animate-none]"
        />
      </div>

      {/* Wordmark */}
      <h1 className="mt-7 text-4xl font-extrabold tracking-tight text-slate-900 animate[:fc-fade-up_0.6s_ease-out_both] motion-reduce:[animate-none]">
        Fresh<span className="text-green-600">Cart</span>
      </h1>

      <p className="mt-2 text-sm text-gray-500 animate[:fc-fade-up_0.6s_ease-out_0.15s_both] motion-reduce:[animate-none]">
        Fresh picks, delivered fast
      </p>

      {/* Progress bar */}
      <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-gray-100 animate:[fc-fade-up_0.6s_ease-out_0.3s_both] motion-reduce:[animate:none]">
        <span className="block h-full w-1/3 rounded-full bg-linear-to-r from-green-400 to-green-600 animate:[fc-slide_1.4s_ease-in-out_infinite] motion-reduce:[animate:none]" />
      </div>

      {/* Bouncing dots */}
      <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-green-500 motion-reduce:animate-none" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-green-500 [animation-delay:150ms] motion-reduce:animate-none" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-green-500 [animation-delay:300ms] motion-reduce:animate-none" />
      </div>

      <span className="sr-only">Loading FreshCart</span>
    </div>
  );
}
