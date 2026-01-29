"use client";

import { useSearchParams } from "next/navigation";
import { ProductId, productData } from "@/lib/productData";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Breadcrumb } from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import EnquiryForm from "@/components/EnquiryForm";

const ProductPage = () => {
  const params = useSearchParams();
  const id = params.get("id");
  const data = id && productData[id as ProductId];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  if (!data) {
    return (
      <div className="text-center w-full  text-red-500 mt-10">
        Product not found.
      </div>
    );
  }

  const handleNext = () => {
    if (data.images.length > 1) {
      setCurrentIndex((prev) => (prev + 1) % data.images.length);
    }
  };

  const handlePrev = () => {
    if (data.images.length > 1) {
      setCurrentIndex(
        (prev) => (prev - 1 + data.images.length) % data.images.length
      );
    }
  };

  return (
    <div className="container mx-auto w-full">
      <div className="bg-[#FAFAF5] text-center w-full p-10 ">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-wide font-sans text-[#214842] mb-2">
          {data.title}
        </h1>
        <p className="text-[#556260] text-sm sm:text-base md:text-lg tracking-wide mt-2">
          We offering engineering, architecture and construction services
        </p>
      </div>

      <Breadcrumb />

      <div className="flex flex-col  text-justify md:flex-row w-full px-4 md:px-8 py-10 gap-6">
        {/* Left Column - Images */}
        <div className="w-full md:w-1/2">
          <div className="relative aspect-[4/3] w-full rounded-xl text-justify overflow-hidden">
            <Image
              src={data.sliderImages[currentIndex]}
              alt={data.title}
              fill
              className="object-cover rounded-xl"
            />
            {data.images.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute top-1/2 left-3 transform -translate-y-1/2 bg-white text-gray-500 hover:bg-gray-100/70 shadow-md rounded-full w-10 h-10 flex items-center justify-center transition"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-6 h-6"
                  >
                    <path d="M15.5 5.5c-.4 0-.8.2-1.1.5l-6 6c-.3.3-.3.9 0 1.2l6 6c.6.6 1.6.2 1.6-.7V6.7c0-.6-.5-1.2-1.1-1.2z" />
                  </svg>
                </button>
                <button
                  onClick={handleNext}
                  className="absolute top-1/2 right-3 transform -translate-y-1/2 bg-white text-gray-500 hover:bg-gray-100/70 shadow-md rounded-full w-10 h-10 flex items-center justify-center transition"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-6 h-6"
                  >
                    <path d="M8.5 5.5c.4 0 .8.2 1.1.5l6 6c.3.3.3.9 0 1.2l-6 6c-.6.6-1.6.2-1.6-.7V6.7c0-.6.5-1.2 1.1-1.2z" />
                  </svg>
                </button>
              </>
            )}
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-4 mt-6">
            {data.images[0] && (
              <div className="w-full text-justify sm:w-1/2 rounded-xl overflow-hidden h-60 sm:h-72">
                <Image
                  src={data.images[0]}
                  alt={data.title}
                  width={500}
                  height={400}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            )}
            {data.images[1] && (
              <div className="w-full  text-justify sm:w-1/2 rounded-xl overflow-hidden h-60 sm:h-72">
                <Image
                  src={data.images[1]}
                  alt={data.title}
                  width={500}
                  height={400}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Details */}
        <div className="w-full md:w-1/2">
          <h1 className="text-xl sm:text-2xl text-justify md:text-3xl font-bold text-[#214842]">
            {data.title}
          </h1>
          <p className="py-2 text-sm sm:text-base md:text-lg text-[#556260]">
            {data.description}
          </p>

          {data.points && (
            <ul className="space-y-3 mt-6">
              {data.points.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="bg-green-800 rounded-full w-4.5 h-4.5 flex items-center justify-center mt-1">
                    <svg
                      className="w-3.5 h-3.5 text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span className="text-[#556260] text-justify tracking-wide font-semibold text-sm">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {data.keyFeatures && (
            <div className="pt-8">
              <div className="border border-[#ffaf5e] bg-[#ffedc6] rounded-lg p-6">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#214842] mb-4">
                  Key Features
                </h2>
                <ul className="space-y-3  overflow-y-auto pr-2">
                  {data.keyFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 flex-shrink-0">
                        <Image
                          src="/img/list-bullet.png"
                          alt="Bullet"
                          width={20}
                          height={20}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-[#556260] text-sm sm:text-base leading-6">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div>
            <h2 className="text-lg  text-justify sm:text-xl md:text-2xl text-[#214842] font-bold pt-6">
              Customization and ease of use
            </h2>
            <p className="pt-4  text-justify text-sm sm:text-base md:text-lg text-[#556260]">
              {data.Customization}
            </p>
          </div>
        </div>
      </div>

      {/* Enquiry Floating Button */}

      <button
        onClick={() => setIsOpen(true)}
        className="btnenquiry shadow-md z-50 "
      >
        Enquiry
      </button>

      {isOpen && (
        <EnquiryForm title={data.title} onClose={() => setIsOpen(false)} />
      )}
    </div>
  );
};

                export default ProductPage;
