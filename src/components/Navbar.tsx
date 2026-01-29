"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleMobileMenu = () => {
    setMobileOpen(!mobileOpen);
    setActiveDropdown(null);
  };

  return (
    <nav className="bg-white border-1 text-base font-extrabold z-20 relative sticky top-0 z-10">
      <div className="container mx-auto p-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/img/logo_main.png"
            alt="Swaraj Logo"
            width={200}
            height={50}
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex space-x-6 items-center text-[#214842] font-medium">
          <Link href="/">Home</Link>

          {/* About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("about")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Button
              variant="ghost"
              className="flex items-center p-0 hover:bg-transparent text-base"
            >
              About Us <ChevronDown size={16} className="ml-1" />
            </Button>
            {activeDropdown === "about" && (
              <div className="absolute top-full left-0 bg-white shadow-md py-2 rounded z-50 w-48">
                <Link
                  href="/public/about/Our-journey"
                  className="block px-4 py-2 hover:text-green-700"
                >
                  Our Journey
                </Link>
                <Link
                  href="/public/about/Profile"
                  className="block px-4 py-2 hover:text-green-700"
                >
                  Profile
                </Link>
                <Link
                  href="/public/about/why-choose-us"
                  className="block px-4 py-2 hover:text-green-700"
                >
                  Why Choose Us?
                </Link>
              </div>
            )}
          </div>

          <Link href="/public/Catalogue">Catalogue</Link>

          {/* Trust Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("trust")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Button
              variant="ghost"
              className="flex items-center p-0 hover:bg-transparent text-base"
            >
              Why Trust Us <ChevronDown size={16} className="ml-1" />
            </Button>
            {activeDropdown === "trust" && (
              <div className="absolute top-full left-0 bg-white shadow-md py-2 rounded z-50 w-48">
                <Link
                  href="/public/why-trust-us/empowering-farmer"
                  className="block px-4 py-2 hover:text-green-700"
                >
                  Empowering Farmer
                </Link>
                <Link
                  href="/public/why-trust-us/certificate"
                  className="block px-4 py-2 hover:text-green-700"
                >
                  Certifications
                </Link>
              </div>
            )}
          </div>

          {/* Media Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("media")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Button
              variant="ghost"
              className="flex items-center p-0 hover:bg-transparent text-base"
            >
              Media <ChevronDown size={16} className="ml-1" />
            </Button>
            {activeDropdown === "media" && (
              <div className="absolute top-full left-0 bg-white shadow-md py-2 rounded z-50 w-48">
                <Link
                  href="/public/gallery"
                  className="block px-4 py-2 hover:text-green-700"
                >
                  Images
                </Link>
                <Link
                  href="/public/video-gallery"
                  className="block px-4 py-2 hover:text-green-700"
                >
                  Videos
                </Link>
              </div>
            )}
          </div>

          <Link href="/public/clientele">Clientele</Link>
          <Link href="/public/contacts">Contact Us</Link>
          <Link href="/login">
            <Button className="flex flex-wrap items-center gap-2 md:flex-row bg-[#214842]">
              Login
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}

        <div className="lg:hidden">
          <button
            onClick={toggleMobileMenu}
            className="text-green-900 focus:outline-none"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="container mx-auto px-6 py-6 flex justify-between items-center">
          <div className="lg:hidden bg-white px-6 pb-6 pt-2 text-green-900 font-medium space-y-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block"
            >
              Home
            </Link>

            {/* About Us */}
            <details className="group">
              <summary className="cursor-pointer font-semibold flex justify-between items-center">
                About Us{" "}
                <ChevronDown
                  className="group-open:rotate-180 transition-transform"
                  size={16}
                />
              </summary>
              <div className="pl-4 mt-2 space-y-1">
                <Link
                  href="/public/about/Our-journey"
                  onClick={() => setMobileOpen(false)}
                  className="block"
                >
                  Our Journey
                </Link>
                <Link
                  href="/public/about/Profile"
                  onClick={() => setMobileOpen(false)}
                  className="block"
                >
                  Profile
                </Link>
                <Link
                  href="/public/about/why-choose-us"
                  onClick={() => setMobileOpen(false)}
                  className="block"
                >
                  Why Choose Us?
                </Link>
              </div>
            </details>

            <Link
              href="/public/Catalogue"
              onClick={() => setMobileOpen(false)}
              className="block"
            >
              Catalogue
            </Link>

            {/* Why Trust Us */}
            <details className="group">
              <summary className="cursor-pointer font-semibold flex justify-between items-center">
                Why Trust Us{" "}
                <ChevronDown
                  className="group-open:rotate-180 transition-transform"
                  size={16}
                />
              </summary>
              <div className="pl-4 mt-2 space-y-1">
                <Link
                  href="/public/why-trust-us/empowering-farmer"
                  onClick={() => setMobileOpen(false)}
                  className="block"
                >
                  Empowering Farmer
                </Link>
                <Link
                  href="/public/why-trust-us/certificate"
                  onClick={() => setMobileOpen(false)}
                  className="block"
                >
                  Certifications
                </Link>
              </div>
            </details>

            {/* Media */}
            <details className="group">
              <summary className="cursor-pointer font-semibold flex justify-between items-center">
                Media{" "}
                <ChevronDown
                  className="group-open:rotate-180 transition-transform"
                  size={16}
                />
              </summary>
              <div className="pl-4 mt-2 space-y-1">
                <Link
                  href="/public/gallery"
                  onClick={() => setMobileOpen(false)}
                  className="block"
                >
                  Images
                </Link>
                <Link
                  href="/public/video-gallery"
                  onClick={() => setMobileOpen(false)}
                  className="block"
                >
                  Videos
                </Link>
              </div>
            </details>

            <Link
              href="/public/clientele"
              onClick={() => setMobileOpen(false)}
              className="block"
            >
              Clientele
            </Link>

            <Link
              href="/public/contacts"
              onClick={() => setMobileOpen(false)}
              className="block"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
