"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Phone,
  MapPin,
  Mail,
  ChevronRight,
} from "lucide-react";
import { Button } from "./ui/button";
import DnbSealBadge from "./DnbSealBadge";

const Footer = () => {
  return (
    <footer className=" text-white footer_main">
      <div className="container mx-auto">
        <div className=" p-5 grid grid-cols-1 md:grid-cols-5 gap-10 text-sm">
          {/* Company Info */}
          <div className="space-y-4">
            <Image
              src="/img/logo_main_white.png"
              alt="Swaraj Logo"
              width={160}
              height={50}
            />
            <p>
              Swaraj Herbal Plants Pvt. Ltd. is a renowned name engaged in
              manufacturing and exporting a wide range of industrial plants and
              machinery systems.
            </p>
            <div className="flex space-x-4 text-yellow-400 text-xl">
              <a
                href="https://www.facebook.com/swarajherbal"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook />
              </a>
              <a
                href="https://twitter.com/swarajherbal"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter />
              </a>
              <a
                href="https://www.linkedin.com/company/swarajherbalplants"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin />
              </a>
              <a
                href="https://www.youtube.com/channel/UC96VEmQik_xDCWb9eJbxcW"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Information</h3>
            <div className="flex items-start space-x-3">
              <span className="bg-yellow-400 p-2 rounded-full text-black">
                <Phone size={16} />
              </span>
              <span>+91-8887148792</span>
            </div>
            <div className="flex items-start space-x-3">
              <span className="bg-yellow-400 p-2 rounded-full text-black">
                <MapPin size={16} />
              </span>
              <span>
                Naka Satrikh, Ayodhya Road, Barabanki 225001 Uttar Pradesh,
                INDIA
              </span>
            </div>
            <div className="flex items-start space-x-3">
              <span className="bg-yellow-400 p-2 rounded-full text-black">
                <Mail size={16} />
              </span>
              <span>swaraj@swarajindia.com</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Explore More</h3>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/public/about/why-choose-us" },
                { label: "Privacy", href: "/public/privacy-policy" },
                { label: "Terms & Condition", href: "/public/terms-condition" },
                { label: "Contact Us", href: "/public/contacts" },
              ].map((item) => (
                <li key={item.label} className="flex items-center space-x-2">
                  <ChevronRight size={16} className="text-yellow-400" />
                  <Link href={item.href} className="hover:text-yellow-500">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Products Link</h3>
            <ul className="space-y-2">
              {[
                {
                  label: "Mini Distillation Unit",
                  href: "/public/product?id=mini-distillation-unit",
                },
                {
                  label: "Reaction Vessel",
                  href: "/public/product?id=reaction-vessel",
                },
                {
                  label: "Rotary Extraction Unit",
                  href: "/public/product?id=rotary-extraction-unit",
                },
                {
                  label: "Falling Film Evaporator",
                  href: "/public/product?id=falling-film-evaporator",
                },
                { label: "All Products", href: "/public/Catalogue" },
              ].map((item) => (
                <li key={item.label} className="flex items-center space-x-2">
                  <ChevronRight size={16} className="text-yellow-400" />
                  <Link href={item.href} className="hover:text-yellow-500">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <DnbSealBadge />
          </div>
        </div>
      </div>
      {/* Footer Bottom Section */}
      <div className="mt-10 text-center space-y-2">
        <div className="text-center pb-2">
          <img
            src="https://counter6.optistats.ovh/private/freecounterstat.php?c=yx3efr4e85zbuq7alqly4g2pc21w8pqz"
            alt="hit counter"
            title="hit counter"
            className="mx-auto"
            style={{ width: "176px" }}
          />
        </div>

        <div className="bg-[#163a35] py-2 mt-2 border-t-1 border-solid border-green-900">
          <p className="text-white text-sm">
            © {new Date().getFullYear()} All rights reserved, Swaraj Herbal
            Plants Pvt. Ltd.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
