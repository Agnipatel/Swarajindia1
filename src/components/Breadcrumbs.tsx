"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Breadcrumb() {
  const pathname = usePathname();

  // Get only the last segment of the path
  const segments = pathname.split("/").filter(Boolean);
  const lastSegment = segments[segments.length - 1];

  // Convert lastSegment to Title Case
  const pageTitle = lastSegment
    .replace(/-/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <div className="container mx-auto">
      <div className="px-5 mt-4">
        <ul className="flex flex-wrap text-lg text-gray-500">
          <li className="mr-2">
            <Link href="/" className="text-[#214842] hover:underline">
              Home
            </Link>
            <span className="mx-2">/</span>
          </li>
          <li className="text-[#556260] font-medium">{pageTitle}</li>
        </ul>
      </div>
    </div>
  );
}
