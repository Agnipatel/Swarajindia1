"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const products = [
  {
    img: "/img/category/Mini-Distillation-Unit/Mini-Distillation-Unit-7.jpg",
    title: "Mini Distillation Unit",
    slug: "mini-distillation-unit",
  },
  {
    img: "/img/category/Rose-Geranium-Oil-Dist/Rose-Geranium-Oil-Dist-2.jpg",
    title: "Rose Geranium Oil Dist",
    slug: "rose-geranium-oil-dist",
  },
  {
    img: "/img/shop/4.jpg",
    title: "Mobile Distillation Unit",
    slug: "mobile-distillation-unit",
  },
  {
    img: "/img/shop/10.jpg",
    title: "Reaction Vessel",
    slug: "reaction-vessel",
  },
  {
    img: "/img/shop/2.jpg",
    title: "Rotary extraction unit",
    slug: "rotary-extraction-unit",
  },
  {
    img: "/img/shop/3.jpg",
    title: "Steam Distillation Unit",
    slug: "steam-distillation-unit",
  },
  {
    img: "/img/shop/5.jpg",
    title: "Vertical Extraction Unit",
    slug: "vertical-extraction-unit",
  },
  {
    img: "/img/shop/9.jpg",
    title: "Falling Film Evaporator",
    slug: "direct-fired-field-distillation-unit",
  },
  {
    img: "/img/category/Falling-Film_Evaporator/falling-film-evaporator.jpg",
    title: "Stainless steel storage tanks",
    slug: "falling-film-evaporator",
  },
  {
    img: "/img/shop/7.jpg",
    title: "Mini Distillation Unit",
    slug: "stainless-steel-storage-tanks",
  },
  {
    img: "/img/category/Rose-Geranium-Oil-Dist/Rose-Geranium-Oil-Dist-2.jpg",
    title: "Rose / Geranium Oil Distillation Unit",
    slug: "engineering-services",
  },
  {
    img: "/img/shop/4.jpg",
    title: "Mobile steam distillation",
    slug: "engineering-services",
  },
  {
    img: "/img/shop/10.jpg",
    title: "Reaction Vessel",
    slug: "engineering-services",
  },
  {
    img: "/img/shop/2.jpg",
    title: "Rotary extraction unit",
    slug: "engineering-services",
  },
];

export default function Ourproductslider() {
  return (
    <section className="bg-[#fafaf5] py-12 px-4">
      <div className="container mx-auto">
        <h2 className="text-center text-4xl font-bold text-[#214842] mb-2">
          Our Products
        </h2>
        <p className="text-center text-lg text-gray-600 mb-10">
          We have the expertise and experience to create custom solutions for
          any business need.
        </p>

        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{
            clickable: true,
            el: "#custom-pagination",
          }}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          spaceBetween={20}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 10 },
            640: { slidesPerView: 3, spaceBetween: 15 },
            768: { slidesPerView: 4, spaceBetween: 20 },
            1024: { slidesPerView: 5, spaceBetween: 20 },
            1280: { slidesPerView: 6, spaceBetween: 20 },
          }}
          className="mb-12"
        >
          {products.map((product, index) => (
            <SwiperSlide key={index} className="flex justify-center">
              <Link
                  href={`/public/product?id=${product.slug}`}
                passHref
                aria-label={`View ${product.title}`}
              >
                <div className="relative w-full aspect-square max-w-[180px] sm:max-w-[100%] md:max-w-[100%] rounded-3xl overflow-hidden shadow-md bg-white cursor-pointer">
                  <Image
                    src={product.img}
                    alt={product.title}
                    fill
                    className="object-cover rounded-3xl"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 180px"
                  />
                  <div className="absolute bottom-0 w-full bg-green-800/80 text-white text-center rounded-b-xl py-5 text-sm sm:text-base">
                    {product.title}
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Pagination Dots */}
        <div
          id="custom-pagination"
          className="flex justify-center gap-2 mt-[-2rem] mb-10"
        />

        {/* Call to Action */}
        <div className="text-center">
          <Link
            href="/public/Catalogue"
            className="inline-block mt-10 bg-[#efc368] text-[#214842] hover:bg-[#e0b75c] text-lg font-semibold px-6 py-3 rounded-full shadow  transition"
          >
            All Products
          </Link>
        </div>
        
      </div>
    </section>
  );
}
