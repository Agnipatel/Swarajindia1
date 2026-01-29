import { Breadcrumb } from "@/components/Breadcrumbs";
import { Header } from "@/components/Header";

export default function videoGallery() {
  const videos = [
    "E8AItAbvQz8",
    "MfdESn1D_G0",
    "M7lc1UVf-VE",
    "MfdESn1D_G0",
    "46vnWtaB9bw",
    "Y7_LZAgFxtY",
    "mMOKZYcCK88",
    "CJWbit9eK0o",
  ];
  return (
    <>
      <div className="bg-[#FAFAF5] text-center ">
        <Header
          heading={"Video Gallery"}
          title={
            "We offering engineering, architecture and construction services"
          }
        />
      </div>
      <Breadcrumb />
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 pt-5">
          {videos.map((id, index) => (
            <div key={index} className="w-full aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${id}`}
                title={`YouTube video ${index + 1}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
