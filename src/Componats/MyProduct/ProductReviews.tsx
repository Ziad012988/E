import type { ProductReview } from "@/api/services/routmisr.service";

export default function ProductReviews({ reviews, count }: { reviews: ProductReview[]; count: number }) {
  return <section className="mt-8 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.06)]" id="reviews">
    <div className="border-b border-gray-100 px-5 py-4 sm:px-6"><h2 className="text-base font-semibold text-slate-900">Customer reviews <span className="font-normal text-gray-500">({count})</span></h2><p className="mt-1 text-xs text-gray-500">Feedback from customers who bought this product.</p></div>
    {reviews.length ? <div className="divide-y divide-gray-100 px-5 sm:px-6">{reviews.map((review) => <article key={review._id} className="py-4"><div className="flex items-center justify-between gap-3"><b className="text-sm text-slate-800">{review.user?.name || "FreshCart customer"}</b><span className="text-xs text-amber-500">{"★".repeat(Math.max(0, Math.min(5, Math.round(review.rating))))}{"☆".repeat(Math.max(0, 5 - Math.min(5, Math.round(review.rating))))}</span></div><p className="mt-2 text-sm leading-relaxed text-gray-600">{review.review}</p><time className="mt-2 block text-[11px] text-gray-400">{new Date(review.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</time></article>)}</div> : <div className="px-5 py-7 text-sm text-gray-500 sm:px-6">No written reviews yet. The product has {count} rating{count === 1 ? "" : "s"}.</div>}
  </section>;
}
