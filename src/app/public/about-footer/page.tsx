import OurAssociation from "@/components/OurAssociation";
import Link from "next/link";
import Image from "next/image";

export default function AboutSwaraj() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-[#FAFAF5] text-center py-10 px-4">
        <h1 className="text-[32px] md:text-[37px] font-black tracking-wide font-sans text-[#214842] mb-2">
          About Swaraj
        </h1>
        <p className="text-[#556260] text-lg tracking-wide mt-2 max-w-3xl mx-auto">
          Delivering superior-quality equipment to ensure maximum output and
          efficiency with decades of experience.
        </p>
      </div>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4">
        <nav className="text-gray-600 text-lg flex items-center space-x-2 py-4">
          <Link href="/Home" className="text-[#258F67] font-semibold">
            Home
          </Link>
          <span className="text-[#258F67] font-semibold">/</span>
          <span className="text-[#556260]">Client</span>
        </nav>

        {/* Image + Why Choose Us Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
          <div className="relative w-full h-64 md:h-[400px] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/img/whoweare-aboutus.jpg"
              alt="Who we are"
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-[26px] md:text-[30px] leading-snug text-[#214842] mb-5">
                Why Choose Us?
              </h2>
              <p className="text-[#333] text-justify">
                We are proud of introducing ourselves as one of the most leading
                manufacturers of Distillation & Extraction Plants for Aromatic
                and medicinal plants oil Extraction Plants having a strong in –
                Depth and background with efficient practical knowledge in this
                challenging field of around 30 years.
              </p>

              <ul className="space-y-4 mt-4 text-justify">
                {[
                  "An ISO certified Company.",
                  "Prompt Services and timely execution of project.",
                  "Highly motivated and dedicated staff.",
                  "Customer focused approach.",
                ].map((text, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-gray-800"
                  >
                    <span className="bg-green-800  text-justify rounded-full w-5 h-5 flex items-center justify-center mt-1">
                      <svg
                        className="w-4 h-4 text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Vision / Mission / R&D Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {[
            {
              title: "Vision",
              description:
                "To lead the field of herbal extraction plants globally as the premier organization.",
              image: "/img/vision.jpg",
            },
            {
              title: "Mission",
              description:
                "To maintain a dominant position while offering modern goods at affordable prices.",
              image: "/img/mission.jpg",
            },
            {
              title: "Research & Development",
              description:
                "We have an R&D department with testing facilities to innovate and stay current.",
              image: "/img/research.jpg",
            },
          ].map((card, index) => (
            <div
              key={index}
              className="group relative h-64 rounded-xl overflow-hidden shadow-lg cursor-pointer"
              style={{
                backgroundImage: `url(${card.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black opacity-40 group-hover:opacity-60 transition duration-300" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                <h2 className="text-xl font-bold">{card.title}</h2>
                <p className="text-sm mt-1">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Association Section */}
      <OurAssociation />
    </>
  );
}
