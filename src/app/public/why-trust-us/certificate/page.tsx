import { Breadcrumb } from "@/components/Breadcrumbs";
import { Header } from "@/components/Header";

import ProfileImageGrid from "@/components/ProfileImageGrid";

export default function Certificate() {
  const imageLists = [
    { src: "/img/Certificate/1.jpg", alt: "" },
    { src: "/img/Certificate/2.jpg", alt: "" },
    { src: "/img/Certificate/3.jpg", alt: "" },
    { src: "/img/Certificate/4.jpg", alt: "" },
    { src: "/img/Certificate/5.jpg", alt: "" },
    { src: "/img/Certificate/swaraj.jpg", alt: "" },
  ];

  return (
    <>
      <div className="bg-[#FAFAF5] text-center text-justify">
        <Header
          heading={"Certificate"}
          title={
            "Our certificates guarantee our products' highest quality and safety standards."
          }
        />
      </div>
      <Breadcrumb />
      <div className="mt-10 pr-2 pl-2 ">
        <ProfileImageGrid images={imageLists} />
      </div>
    </>
  );
}
