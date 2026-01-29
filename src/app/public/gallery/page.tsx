import { Breadcrumb } from "@/components/Breadcrumbs";
import { Header } from "@/components/Header";
import ProfileImageGrid from "@/components/ProfileImageGrid";

export default function Images() {
  const imageLists = [
    { src: "/img/gallery/1.jpg", alt: "" },
    { src: "/img/gallery/2.jpg", alt: "" },
    { src: "/img/gallery/3.jpg", alt: "" },
    { src: "/img/gallery/4.jpg", alt: "" },
    { src: "/img/gallery/5.jpg", alt: "" },
    { src: "/img/gallery/6.jpg", alt: "" },
    { src: "/img/gallery/7.jpg", alt: "" },
    { src: "/img/gallery/8.jpg", alt: "" },
    { src: "/img/gallery/9.jpg", alt: "" },
    { src: "/img/gallery/10.jpg", alt: "" },
    { src: "/img/gallery/11.jpg", alt: "" },
    { src: "/img/gallery/12.jpg", alt: "" },
    { src: "/img/gallery/13.jpg", alt: "" },
    { src: "/img/gallery/14.jpg", alt: "" },
    { src: "/img/gallery/15.jpg", alt: "" },
    { src: "/img/gallery/16.jpg", alt: "" },
    { src: "/img/gallery/17.jpg", alt: "" },
    { src: "/img/gallery/18.jpg", alt: "" },
    { src: "/img/gallery/19.jpg", alt: "" },
    { src: "/img/gallery/20.jpg", alt: "" },
    { src: "/img/gallery/21.jpg", alt: "" },
    { src: "/img/gallery/22.jpg", alt: "" },
  ];

  return (
    <>
      <div className="bg-[#FAFAF5] text-center ">
        <Header
          heading="Gallery"
          title="We offer engineering, architecture and construction services"
        />
      </div>
      <Breadcrumb />
      <div className="p-2 sm:px-6 lg:px-8">
        <ProfileImageGrid images={imageLists} />
      </div>
    </>
  );
}
