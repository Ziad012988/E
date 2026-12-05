import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";

export default function Stars({ rating, size = 18 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5 text-[#f5c518]">
      {[1, 2, 3, 4, 5].map((star) => {
        if (rating >= star) return <FaStar key={star} size={size} />; // نجمة كاملة
        if (rating >= star - 0.5) return <FaStarHalfAlt key={star} size={size} />; // نص نجمة
        return <FaRegStar key={star} size={size} />; // فاضية
      })}
    </div>
  );
}