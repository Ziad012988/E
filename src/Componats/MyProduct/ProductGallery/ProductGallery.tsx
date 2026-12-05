"use client";

import { useState } from "react";

export default function ProductGallery({
  imageCover,
  images,
  title,
}: {
  imageCover: string;
  images: string[];
  title: string;
}) {
  const [selectedImage, setSelectedImage] = useState<string>(imageCover);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.06)] lg:col-span-1">
      {/* Main image */}
      <div className="overflow-hidden rounded-md bg-gray-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={selectedImage}
          src={selectedImage}
          alt={title}
          className="aspect-[2/3] w-full object-cover"
        />
      </div>

      {/* Thumbnails */}
      <div className="mt-3 flex gap-2.5 overflow-x-auto scrollbar-width:none [&::-webkit-scrollbar]:hidden pb-1">
        <button
          type="button"
          aria-label="Cover image"
          aria-pressed={selectedImage === imageCover}
          onClick={() => setSelectedImage(imageCover)}
          className={`h-28 w-20 shrink-0 overflow-hidden rounded border-2 bg-gray-100 transition ${
            selectedImage === imageCover
              ? "border-slate-500"
              : "border-transparent hover:border-gray-300"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageCover}
            alt=""
            className="h-full w-full object-cover"
          />
        </button>

        {images.map((image) => (
          <button
            key={image}
            type="button"
            aria-label="Product image"
            aria-pressed={selectedImage === image}
            onClick={() => setSelectedImage(image)}
              className={`h-28 w-20 shrink-0 overflow-hidden rounded border-2 bg-gray-100 transition ${
              selectedImage === image
                ? "border-slate-500"
                : "border-transparent hover:border-gray-300"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
