"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import heroImg from "@/assets/images/vegetables.jpg";
import "swiper/css";

const slides = [
  { title: "Fresh Products Delivered to your Door", subtitle: "Get 20% off your first order", primary: "Shop Now", secondary: "View Deals", primaryText: "text-green-600" },
  { title: "Premium Quality Guaranteed", subtitle: "Fresh from farm to your table", primary: "Shop Now", secondary: "Learn More", primaryText: "text-green-600" },
  { title: "Fast & Free Delivery", subtitle: "Same day delivery available", primary: "Order Now", secondary: "Delivery Info", primaryText: "text-purple-600" },
];

export default function HeroSlider() {
  return (
    <section className="relative h-[250px] w-full sm:h-[320px] lg:h-[360px]">
      <Swiper
        modules={[Navigation, Pagination]}
        loop
        speed={500}
        slidesPerView={1}
        navigation={{ prevEl: ".hero-prev", nextEl: ".hero-next" }}
        pagination={{
          el: ".hero-pagination",
          clickable: true,
          renderBullet: (_, className) =>
            `<span class="${className} h-3 w-3 cursor-pointer rounded-full bg-white opacity-50 transition-all duration-300 [&.swiper-pagination-bullet-active]:w-8 [&.swiper-pagination-bullet-active]:opacity-100"></span>`,
        }}
        className="h-full"
      >
        {slides.map((s, i) => (
          <SwiperSlide key={s.title}>
            {({ isActive }) => (
              <div className="relative h-full w-full text-white">
                <Image src={heroImg} alt="Fresh groceries" fill priority={i === 0} className="object-cover" />

                <div className="absolute inset-0 bg-gradient-to-r from-green-600/90 via-green-500/65 to-green-700/45" />
                <div className="relative mx-auto flex h-full w-full max-w-[1500px] items-center px-4 sm:px-8">
                  <div
                    className={`transition-all duration-700 ease-out ${
                      isActive ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                    }`}
                  >
                    <h2 className="max-w-[360px] text-xl font-bold leading-tight sm:text-2xl lg:text-[28px]">{s.title}</h2>
                    <p className="mt-3 text-sm sm:text-base">{s.subtitle}</p>
                    <div className="mt-4 flex gap-2">
                      <Link href="/products" className={`rounded-lg bg-white px-5 py-2 text-sm font-semibold transition duration-300 hover:scale-105 sm:px-6 ${s.primaryText}`}>
                        {s.primary}
                      </Link>
                      <Link href="/products" className="rounded-lg border border-white/60 px-5 py-2 text-sm font-semibold transition duration-300 hover:bg-white/15 sm:px-6">
                        {s.secondary}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      <button aria-label="Previous slide" className="hero-prev absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-green-600 shadow-md transition hover:bg-white">
        <FiChevronLeft />
      </button>
      <button aria-label="Next slide" className="hero-next absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-green-600 shadow-md transition hover:bg-white">
        <FiChevronRight />
      </button>

      <div className="hero-pagination absolute bottom-3.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2" />
    </section>
  );
}
