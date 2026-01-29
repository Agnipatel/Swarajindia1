import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumbs";

export default function Catalogue() {
  return (
    <div className="container-fluid  mx-auto">
      <div className="bg-[#FAFAF5] text-center py-10">
        <h1 className="text-[37px] font-black tracking-wide font-sans text-[#214842] mb-2">
          Product Swaraj
        </h1>
        <p className="text-[#556260] text-lg tracking-wide mt-2">
          We offering engineering, architecture and construction services
        </p>
      </div>
      <div className="container mx-auto">
        <Breadcrumb />

        <div className="grid grid-cols-1 sm:grid-cols-2 text-sm tracking-wide md:grid-cols-3 lg:grid-cols-4 gap-6 px-3 pt-16 pb-20">
          <div className="relative w-full h-60 md:h-72 rounded-xl">
            <Image
              src="/img/category/Mini-Distillation-Unit/Mini-Distillation-Unit-7.jpg"
              alt="Mini Distillation Unit"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover rounded-xl"
            />
            <div className="absolute bottom-0 w-full bg-[#016035D6] text-white text-center rounded-b-xl py-5">
              <Link href={`/public/product?id=mini-distillation-unit`}>
                Mini Distillation Unit
              </Link>
            </div>
          </div>
          <div className="relative w-full h-60 md:h-72 rounded-xl">
            <Image
              src="/img/category/Rose-Geranium-Oil-Dist/Rose-Geranium-Oil-Dist-2.jpg"
              alt="Rose Geranium Oil Dist"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover rounded-xl"
            />
            <div className="absolute bottom-0 w-full bg-[#016035D6] text-white text-center rounded-b-xl py-5">
              <Link href={`/public/product?id=rose-geranium-oil-dist`}>
                Rose Geranium Oil Dist
              </Link>
            </div>
          </div>
          <div className="relative w-full h-60 md:h-72 rounded-xl">
            <Image
              src="/img/category/Mobile-Distillation-Unit/Mobile-Distillation-Unit-1.jpg"
              alt="Mobile Distillation Unit"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover rounded-xl"
            />
            <div className="absolute bottom-0 w-full bg-[#016035D6] text-white text-center rounded-b-xl py-5">
              <Link href={`/public/product?id=mobile-distillation-unit`}>
                Mobile Distillation Unit
              </Link>
            </div>
          </div>
          <div className="relative w-full h-60 md:h-72 rounded-xl">
            <Image
              src="/img/category/Reaction-Vessel/reaction-vessel.jpg"
              alt="Reaction Vessel"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover rounded-xl"
            />
            <div className="absolute bottom-0 w-full bg-[#016035D6] text-white text-center rounded-b-xl py-5">
              <Link href={`/public/product?id=reaction-vessel`}>
                Reaction Vessel
              </Link>
            </div>
          </div>
          <div className="relative w-full h-60 md:h-72 rounded-xl">
            <Image
              src="/img/category/Rotary-Extraction-Unit/Rotary-Extraction-Unit-1.jpg"
              alt="Rotary Extraction Unit"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover rounded-xl"
            />
            <div className="absolute bottom-0 w-full bg-[#016035D6] text-white text-center rounded-b-xl py-5">
              <Link href={`/public/product?id=rotary-extraction-unit`}>
                Rotary Extraction Unit
              </Link>
            </div>
          </div>
          <div className="relative w-full h-60 md:h-72 rounded-xl">
            <Image
              src="/img/category/Steam-Distillation-Unit/Steam-Distillation-Unit-4.jpg"
              alt="Stream Distillation Unit"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover rounded-xl"
            />
            <div className="absolute bottom-0 w-full bg-[#016035D6] text-white text-center rounded-b-xl py-5">
              <Link href={`/public/product?id=steam-distillation-unit`}>
                Steam Distillation Unit
              </Link>
            </div>
          </div>
          <div className="relative w-full h-60 md:h-72 rounded-xl">
            <Image
              src="/img/category/Vertical-Extraction-Unit/Vertical-Extraction-Unit-1.jpg"
              alt="Vertical Extraction Unit"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover rounded-xl"
            />
            <div className="absolute bottom-0 w-full bg-[#016035D6] text-white text-center rounded-b-xl py-5">
              <Link href={`/public/product?id=vertical-extraction-unit`}>
                Vertical Extraction Unit
              </Link>
            </div>
          </div>
          <div className="relative w-full h-60 md:h-72 rounded-xl">
            <Image
              src="/img/category/Direct-Fired-Field-Distillation-Unit/Direct-Fired-Field-Distillation-Unit-4.jpg"
              alt="Direct Fired Field Distillation Unit"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover rounded-xl"
            />
            <div className="absolute bottom-0 w-full bg-[#016035D6] text-white text-center rounded-b-xl py-5">
              <Link
                href={`/public/product?id=direct-fired-field-distillation-unit`}
              >
                Direct Fired Field Distillation Unit
              </Link>
            </div>
          </div>
          <div className="relative w-full h-60 md:h-72 rounded-xl">
            <Image
              src="/img/category/Falling-Film_Evaporator/falling-film-evaporator.jpg"
              alt="Falling Film Evaporator"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover rounded-xl"
            />
            <div className="absolute bottom-0 w-full bg-[#016035D6] text-white text-center rounded-b-xl py-5">
              <Link href={`/public/product?id=falling-film-evaporator`}>
                Falling Film Evaporator
              </Link>
            </div>
          </div>
          <div className="relative w-full h-60 md:h-72 rounded-xl">
            <Image
              src="/img/category/storage-tank/storage-tank-1.png"
              alt="Stainless Steel Storage Tanks"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover rounded-xl"
            />
            <div className="absolute bottom-0 w-full bg-[#016035D6] text-white text-center rounded-b-xl py-5">
              <Link href={`/public/product?id=stainless-steel-storage-tanks`}>
                Stainless Steel Storage Tanks
              </Link>
            </div>
          </div>
          <div className="relative w-full h-60 md:h-72 rounded-xl">
            <Image
              src="/img/category/Engineering-services/engineering-services.jpg"
              alt="Engineering Services Pharmaceuticals and Food Processing Industry"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover rounded-xl"
            />
            <div className="absolute bottom-0 w-full bg-[#016035D6] text-white text-center rounded-b-xl py-0.8">
              <a
                href="/img/swaraj-herbals-brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Engineering Services <br />
                Pharmaceuticals and Food <br />
                Processing Industry
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
