// components/WhyChooseUs.tsx
"use client";
import Link from "next/link";

import Slider from "@/components/Slider";
import Ourproductslider from "@/components/Ourproductslider";
import Card from "@/components/TestimonialCarousel";
import CertificatesSlider from "@/components/CertificateSlider";
import OurAssociation from "@/components/OurAssociation";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { CheckCircle } from "lucide-react";
import Image from "next/image";

export default function WhyChooseUs() {
  const pathname = usePathname();
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Slider />
      <section className="py-16 px-4 md:px-5 bg-white">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch min-h-[200px]">
          <div className="relative w-full h-40 rounded-2xl overflow-hidden shadow-lg min-h-[350px] md:min-h-[400px]">
            <Image
              src="/img/whoweare.jpg"
              alt="Holding fresh mint"
              fill
              className="object-cover"
            />
            <button
              onClick={() => {
                if (pathname === "/") {
                  setShowModal(true);
                } else {
                  window.open(
                    "https://www.youtube.com/watch?v=ptSJC2ypoWE",
                    "_blank"
                  );
                }
              }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-10"
            >
              <div className="w-16 h-16 bg-white bg-opacity-80 rounded-full flex items-center justify-center shadow-lg">
                <div className="w-0 h-0 border-t-[12px] border-b-[9px] border-l-[22px] border-t-transparent border-b-transparent border-l-green-600 ml-2"></div>
              </div>
            </button>
          </div>

          <div className="h-full flex flex-col justify-between">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
                Why Choose Us?
              </h2>
              <p>
                Thanks to our specialist expertise and cutting-edge technology,
                we have satisfied clients&apos; needs...
              </p>

              <ul className="space-y-4">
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
                    <span className="bg-green-600 text-white rounded-full p-1 mt-1">
                      <CheckCircle className="w-5 h-5" />
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="text-6xl md:text-5xl font-extrabold text-green-900 mb-4">
                Quality &amp; Perfection is our main motto
              </h3>

              <Link
                href="/public/Catalogue"
                className="inline-block bg-[#efc368] text-[#214842] hover:bg-[#e0b75c] px-6 py-2 rounded-3xl text-xl transition-colors duration-200"
              >
                Explore More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modal for YouTube Video */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-80 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl aspect-video">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/ptSJC2ypoWE?autoplay=1"
              title="YouTube video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-xl w-full h-full"
            ></iframe>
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
      <h2 className="text-4xl font-bold text-gray-800 flex items-center justify-center">
        Our Association
      </h2>
      <OurAssociation />
    </>
  );
}
