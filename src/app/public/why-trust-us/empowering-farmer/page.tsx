import { Breadcrumb } from "@/components/Breadcrumbs";
import { Header } from "@/components/Header";
import Navbar from "@/components/Navbar"; // You can render <Navbar /> if needed
import ImageSlider from "@/components/ImageSlider"; // Not used here currently

import ProfileImageGrid from "@/components/ProfileImageGrid";
import OurAssociation from "@/components/OurAssociation";

export default function EmpoweringFarmer() {
  const labLogos = [
    { src: "/img/client/1.png", label: "CSIR-IHBT" },
    { src: "/img/client/2.png", label: "NIELT" },
    { src: "/img/client/3.png", label: "CSIR-NBRI" },
    { src: "/img/client/4.png", label: "IIT Delhi" },
    { src: "/img/client/5.png", label: "CSIR-IHBT" },
    { src: "/img/client/6.png", label: "NIELT" },
    { src: "/img/client/7.png", label: "CSIR-NBRI" },
    { src: "/img/client/8.png", label: "IIT Delhi" },
    { src: "/img/client/9.png", label: "CSIR-IHBT" },
    { src: "/img/client/10.png", label: "NIELT" },
    { src: "/img/client/11.png", label: "CSIR-NBRI" },
    { src: "/img/client/12.png", label: "IIT Delhi" },
    { src: "/img/client/13.png", label: "CSIR-IHBT" },
    { src: "/img/client/14.png", label: "NIELT" },
    { src: "/img/client/15.png", label: "CSIR-NBRI" },
  ];

  const imageLists = Array.from({ length: 35 }, (_, i) => ({
    src: `/img/aroma/aroma-${i + 1}.${i < 12 ? "jpg" : "png"}`,
    alt: `Aroma ${i + 1}`,
  }));

  return (
    <>
      <div className="bg-[#FAFAF5] text-center py-6 px-4">
        <Header
          heading="Empowering Farmer"
          title="We specialize in providing top-of-the-line custom machine solutions for all of your production needs."
        />
      </div>
      <Breadcrumb />
      {/* Section: CSIR Labs */}

      <div className="px-4 sm:px-6 lg:px-8 text-justify">
        <div className="py-8">
          <h2 className="text-lg md:text-3xl font-bold text-[#214842] mb-4">
            CSIR Labs
          </h2>
          <p className="text-gray-700 text-base md:text-lg mb-2">
            Central Institute of Medicinal and Aromatic Plants, popularly known
            as CIMAP, is a frontier plant research laboratory of the Council of
            Scientific and Industrial Research (CSIR).
          </p>
          <p className="text-gray-700 text-base md:text-lg">
            CIMAP Research Centres are aptly situated in different agro-climatic
            zones of the country to facilitate multi-location field trials and
            research.
          </p>
        </div>

        {/* Section: Lab Logos */}
        <OurAssociation images={labLogos} />

        {/* Section: Aroma Mission */}
        <div className="py-8">
          <h2 className="text-lg md:text-3xl font-bold text-[#214842] mb-4">
            Aroma Mission
          </h2>
        </div>
      </div>
      <div className="p-2">
        <ProfileImageGrid images={imageLists} />
      </div>
    </>
  );
}
