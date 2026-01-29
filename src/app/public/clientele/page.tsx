"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { clientsData, countryFlags } from "@/lib/clienteleData";
import { Header } from "@/components/Header";
import { Breadcrumb } from "@/components/Breadcrumbs";

export default function Clientele() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (country: string) => {
    setOpenSection(openSection === country ? null : country);
  };

  return (
    <div>
      <div className="bg-[#fafaf5]">
        <Header
          heading={"Clients"}
          title={
            "We offering engineering, architecture and construction services"
          }
        />
      </div>
      <div className="container mx-auto">
        <Breadcrumb />
        <div className=" p-6 text-xl mt-5 text-justify">
          <p>
            With drive and dynamism to create milestones in the industry, we
            have a niche for ourselves in the domestic as well as overseas
            market. We believe in building a mutually beneficial relationship
            with our clients by providing quality products and prompt services.
            With a relentless pursuit to perfection and sure solution, we have
            won the trust of our worldwide customers. Our clientele includes the
            following:
          </p>
        </div>

        {/* Accordion */}
        {Object.entries(clientsData).map(([country, clients]) => (
          <div
            key={country}
            className="mb-4 ml-3 mr-3 border rounded-xl overflow-hidden"
          >
            <button
              onClick={() => toggleSection(country)}
              className="w-full text-left px-4 py-3 bg-white hover:bg-gray-50 flex justify-between items-center"
              aria-expanded={openSection === country}
            >
              <div className="flex items-center gap-3 ml-4 mr-4 ">
                {countryFlags[country] && (
                  <Image
                    src={countryFlags[country]}
                    alt={`${country} flag`}
                    width={44}
                    height={24}
                    className="object-contain"
                  />
                )}
                <span className="font-semibold text-2xl">{country}</span>
              </div>
              {openSection === country ? <ChevronUp /> : <ChevronDown />}
            </button>

            {openSection === country && (
              <>
                {clients.length > 0 ? (
                  <div className="ml-7 mr-7 gap-4 border border-[#ffd5aa] bg-[#fff9eb] rounded-[0.5vw]">
                    {clients.map((client, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 ml-4 mr-4 mt-4 text-xl"
                      >
                        <Image
                          src="/img/list-bullet.png"
                          alt="Bullet"
                          width={20}
                          height={20}
                          className="mt-1 object-contain shrink-0"
                        />
                        <span className="text-gray-700">{client}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="px-6 py-4 text-gray-600 italic">
                    No clients listed yet.
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
