"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

import Slider from "@/components/Slider";
import Ourproductslider from "@/components/Ourproductslider";
import Card from "@/components/TestimonialCarousel";
import CertificatesSlider from "@/components/CertificateSlider";
import OurAssociation from "@/components/OurAssociation";

import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog";

export default function WhyChooseUs() {
  const pathname = usePathname();
  const [showModal, setShowModal] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <>
      <Slider />

      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch min-h-[300px]">
          {/* Left Column - Video Image */}
          <div className="relative w-full rounded-2xl overflow-hidden shadow-lg aspect-video">
            <Image
              src="/img/whoweare.jpg"
              alt="Holding fresh mint"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

            <button
              onClick={() => setOpen(true)}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-10"
            >
              <div className="w-16 h-16 videobtn bg-white bg-opacity-80 rounded-full flex items-center justify-center shadow-lg">
                <div className="w-0 h-0 border-t-[12px] border-b-[9px] border-l-[22px] border-t-transparent border-b-transparent border-l-green-600" />
              </div>
            </button>
          </div>

          {/* Video Modal */}
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="p-0 rounded-lg overflow-hidden w-full">
              <iframe
                width="100%"
                height="400"
                src="https://www.youtube.com/embed/ptSJC2ypoWE?autoplay=1&rel=0"
                title="YouTube video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-[400px]"
              />
              <DialogClose className="absolute top-2 right-2 text-white text-3xl cursor-pointer">
                &times;
              </DialogClose>
            </DialogContent>
          </Dialog>

          {/* Right Column - Content */}
          <div className="flex flex-col justify-between text-justify">
            <div>
              <h2 className="text-[22px] sm:text-[30px] md:text-[40px] leading-[1.3] font-bold text-[#214842] mb-5">
                Why Choose Us?
              </h2>
              <p className="text-gray-600">
                Thanks to our specialist expertise and cutting-edge technology,
                we have satisfied clients' needs from a wide range of
                industries. We strive for excellence across the board in all
                areas of business. We are the most trustworthy business partners
                because of several criteria, including:
              </p>

              <ul className="space-y-4 mt-4">
                {[
                  "Maintained high standards, built a solid reputation in the industry, and acquired the trust of our customers.",
                  "Equipped with most recent technological advancements and developments.",
                  "A company that is ISO 9001:2015, CE- and GMP-certified",
                  "Stringent quality procedures that involve monitoring and controlling the manufacturing-related components.",
                ].map((text, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-gray-800"
                  >
                    <span className="bg-green-800 rounded-full w-5 h-5 flex items-center justify-center mt-1 p-1">
                      <svg
                        className="w-[10px] text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h2 className="text-[22px] sm:text-[30px] md:text-[40px] leading-[1.3] font-bold text-[#214842] mb-5">
                Quality &amp; Perfection is our main motto
              </h2>

              <Link
                href="/public/about/why-choose-us"
                className="inline-block mt-6 bg-[#efc368] text-[#214842] hover:bg-[#e0b75c] text-lg font-semibold px-6 py-3 rounded-full shadow transition"
              >
                Explore More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Optional fallback Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-gray-700/80 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl aspect-video">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/ptSJC2ypoWE?autoplay=1"
              title="YouTube video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-xl w-full h-full"
            />
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-2 bg-white text-black rounded-full p-1 shadow-md text-lg"
            >
              ×
            </button>
          </div>
        </div>
      )}

      <Ourproductslider />
      <Card />
      <CertificatesSlider />

      <h2 className="text-[22px] sm:text-[30px] md:text-[40px] font-bold text-gray-800 mb-4 text-center mt-20">
        Our Association
      </h2>
      <OurAssociation />
    </>
  );
}
