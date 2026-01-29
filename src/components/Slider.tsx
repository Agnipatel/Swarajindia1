"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";

const images = [
  "/img/Steam-Distillation-Unit.jpg",
  "/img/Mobile-Distillation-Unit.jpg",
  "/img/Vertical-Extraction-Unit.jpg",
];

export default function HeroSlider() {
  return (
    <div className="w-full  ">
      <Swiper
        modules={[Autoplay, Navigation]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        loop={true}
        slidesPerView={1}
        className="w-full"
      >
        {images.map((url, index) => (
          <SwiperSlide key={index}>
            <div className="w-full aspect-[16/9] sm:aspect-[21/9] md:aspect-[16/7] lg:aspect-[16/6] xl:aspect-[16/5]">
              <Image src={url} alt={`Hero Slide ${index + 1}`} fill />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
