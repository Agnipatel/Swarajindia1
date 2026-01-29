"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Link from "next/link";
import Image from "next/image";

const testimonials = [
  {
    name: "CSIR-CIMAP",
    text: "Experts in the stainless industry, Swaraj has consistently delivered on time-sensitive, challenging-to-machine parts for us as a method to serve our picky clientele.",
    image: "/img/avtar.png",
  },
  {
    name: "Jagat Aroma Oil Distillery, Kannauj",
    text: "The excellence of the company goods and services had us extremely delighted.",
    image: "/img/avtar.png",
  },
  {
    name: "Jallaun",
    text: "Doing business with Swaraj Herbal Plants was enjoyable. Hope to acquire more equipment soon.",
    image: "/img/avtar.png",
  },
  {
    name: "Tanager International, Lucknow",
    text: "Swaraj Herbal Plants has been a valuable supplier to our business. We appreciate their support.",
    image: "/img/avtar.png",
  },
  {
    name: "CSIR-CIMAP",
    text: "Experts in the stainless industry, Swaraj has consistently delivered for us.",
    image: "/img/avtar.png",
  },
  {
    name: "Jagat Aroma Oil Distillery, Kannauj",
    text: "The excellence of the company’s goods and services had us extremely delighted.",
    image: "/img/avtar.png",
  },
];

export default function TestimonialCarousel() {
  return (
    <section>
      <div className="container mx-auto bg-white py-12 px-3 text-center">
        <h2 className="text-3xl font-bold text-[#214842] mb-2">
          Why believe in us?
        </h2>
        <p className="text-lg text-gray-600 mb-10">
          We believe in delivering exceptional customer service and satisfaction.
        </p>

        <div className="relative">
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            spaceBetween={30}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-16"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <div className="bg-white rounded-3xl border border-gray-200 px-6 py-10 flex flex-col justify-between items-center text-center h-full shadow">
                  <Image
                    src={t.image}
                    alt={`Avatar of ${t.name}`}
                    width={64}
                    height={64}
                    className="rounded-full mb-4"
                  />
                  <div className="text-yellow-500 text-2xl mb-4">
                    {"★".repeat(5)}
                  </div>
                  <p className="text-[#214842] text-base md:text-lg mb-6 px-2 line-clamp-2">
                    "{t.text}"
                  </p>
                  <p className="text-sm font-semibold text-[#214842]">{t.name}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Pagination Styles */}
          <style jsx global>{`
            .swiper-pagination {
              position: absolute;
              bottom: -70px !important;
              display: contents !important;
              left: 0;
              right: 0;
              display: flex;
              justify-content: center;
              margin-top: 1rem;
            }
            .swiper-pagination-bullet {
              background-color: #214842;
              opacity: 1;
              margin: 0 6px !important;
            }
            .swiper-pagination-bullet-active {
              background-color: #efc368;
              transform: scale(1.2);
            }
          `}</style>
        </div>

        <div className="mt-12">
          <Link
            href="/public/testimonial"
            className="inline-block bg-[#efc368] text-[#214842] hover:bg-[#e0b75c] text-lg font-semibold px-6 py-3 rounded-full shadow transition"
          >
            View All Reviews
          </Link>
        </div>
      </div>
    </section>
  );
}
