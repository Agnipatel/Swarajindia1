"use client";

import React from "react";

interface ImageItem {
  src: string;
  alt: string;
}

export default function ProfileImageGrid({
  images = [],
}: {
  images?: ImageItem[];
}) {
  return (
    <div className="container mx-auto ">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-10">
        {images.map((img, index) => (
          <div key={index} className="w-full rounded-lg overflow-hidden">
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full rounded-md shadow object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
