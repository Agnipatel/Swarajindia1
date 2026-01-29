import { Breadcrumb } from "@/components/Breadcrumbs";
import { Header } from "@/components/Header";

import ProfileImageGrid from "@/components/ProfileImageGrid";

export default function Profile() {
  const paragraphBeforeImages = [
    "We are proud of introducing ourselves as one of the most leading manufacturers of Distillation & Extraction Plants for Aromatic and Medicinal Plants. Our extraction plants have a strong background with efficient practical knowledge in this challenging field for more than 40 years.",
    "It was as early as 1982, when the fabrication of small Distillation Plants for Mentha oil at village-level in Barabanki District was started with the help of just 2 workers. After successful accomplishments, we transformed our venture into a company in 2003 and obtained the prestigious marks of ISO 9001:2015, CE & GMP certification — opening new avenues of success for us with renewed zeal and vigor.",
    "We have achieved tremendous success in specialized manufacturing of Herbal and Aromatic oil Extraction plants for our valuable customers in India and Abroad.",
    "We have also great proud of installing DISTILLATION PLANT IN HERBAL GARDEN AT RASHTRAPATI BHAWAN through CIMAP, Lucknow, which in it self shows our determination, zeal and enthusiasm . It may be recalled that CSIR was looking for supplier who could successfully finish the job and then CIMAP™ strong recommendation brought the laurels for SWARAJ HERBAL PLANTS PVT. LTD.",
    "In March 2008, Swaraj Herbal Plants Pvt. Ltd. has achieved the bench mark of being selected by C.I.M.A.P. to get the khow - how and design of Distillation & Extraction Plants for manufacturing most efficient and economical plants for the herbal processing industry (March 2008 to March 2014).",
  ];

  const imageLists = [
    { src: "/img/vision.jpg", alt: "" },
    { src: "/img/mission.jpg", alt: "" },
    { src: "/img/mission.jpg", alt: "" },
  ];

  return (
    <>
      <div className="bg-[#fafaf5] text-justify container mx-auto p-2  text-justify">
        <Header
          heading="Profile"
          title="Delivering superior-quality equipment to ensure maximum output and efficiency with decades of experience.."
        />
      </div>

      <Breadcrumb />
      <div className="container mx-auto p-2 flex justify-between  items-center">
        <div className="p-2">
          <h1 className="text-3xl font-bold mb-4" style={{ color: "#214842" }}>
            Our Profile
          </h1>

          {paragraphBeforeImages.map((text, index) => (
            <p
              key={index}
              className="mt-2 text-lg- text-justify"
              style={{ color: "#556260" }}
            >
              {" "}
              {text}
            </p>
          ))}

          <ProfileImageGrid images={imageLists} />

          <div className="grid grid-cols-3 gap-2 mt-2 text-justify"></div>
          <p
            className="text-lg pt-2 mt-2 text-justify"
            style={{ color: "#556260" }}
          >
            In September 2009, We have achieved another milestone by getting
            License of manufacturing of An Apparatus Decortication of Oil
            Fruits/Seeds For Separation of Shell & Kernel from most prestigious
            institution of India the Indian Institute of Technology, New Delhi.
          </p>
          <p
            className="mt-2 text-lg pt-2 text-justify"
            style={{ color: "#556260" }}
          >
            Our state-of-the-art infrastructure is equipped with the latest
            machinery such as TIG welding machines, Lathe machines, rolling
            machines, overhead cranes and more. In addition, we have a team of
            highly qualified and experienced professionals who are committed to
            offer our clients timely and cost-effective solutions for all their
            specific needs.
          </p>
          <p
            className="mt-2 text-lg pt-2 text-justify"
            style={{ color: "#556260" }}
          >
            Our spectrum of activities includes: consultancy for cultivation of
            Aromatic & Medicinal Plants/Extraction/
            Formulation/Concentrates/Absolutes of spices/Flowers/Herbs and more.
          </p>
          <p
            className="mt-2 text-lg pt-2 text-justify"
            style={{ color: "#556260" }}
          >
            We have a team of highly qualified and experienced professionals who
            are committed to offer our clients timely and cost-effective
            solutions for all their specific needs.
          </p>
          <p className="text-lg pt-2 text-justify" style={{ color: "#214842" }}>
            We have diversified to provide :
          </p>
          <p
            className="mt-2 text-lg pt-2 text-justify"
            style={{ color: "#556260" }}
          >
            Consultancy for cultivation of Aromatic & Medicinal Plants /
            Extraction / Formulation / Concentrates / Absolutes of spices /
            Flowers / herbs & so on.
          </p>
          <p
            className="mt-2 text-lg pt-2 text-justify"
            style={{ color: "#556260" }}
          >
            We have a quite competent and well organized research and
            engineering wing which is constantly on the search for new
            innovations in the field so that latest techniques and technologies
            could be given Practical shape at the most opportune time & cost.
          </p>
          <p
            className="mt-2 text-lg pt-2 text-justify"
            style={{ color: "#556260" }}
          >
            Our company explains to our customers in detail the techniques and
            designs of our products to enable them to make best use.
          </p>
          <p
            className="mt-2 text-lg  text-justify"
            style={{ color: "#556260" }}
          >
            We also provide solutions to our customers for sales and marketing
            of there products.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mx-auto mt-4 ">
            {/* Card 1 */}
            <div className="group relative h-64 rounded-xl overflow-hidden shadow-lg cursor-pointer">
              {/* Background image */}
              <div className="absolute inset-0 bg-[url('/img/vision.jpg')] bg-cover bg-center transition duration-300" />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black opacity-40 group-hover:opacity-60 transition duration-300" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                <h2 className="text-xl font-bold">Vision</h2>
                <p className="text-sm mt-1 text-justify">
                  To lead the field of herbal extraction plants globally as the
                  premier organization.
                </p>
              </div>
            </div>
            {/* Card 2 - Mission */}
            <div className="group relative h-64 rounded-xl overflow-hidden shadow-lg cursor-pointer">
              {/* Background image */}
              <div className="absolute inset-0 bg-[url('/img/mission.jpg')] bg-cover bg-center transition duration-300" />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black opacity-40 group-hover:opacity-60 transition duration-300" />

              {/* Content */}
              <div
                className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-10 opacity-0 
              group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out"
              >
                <h2 className="text-xl font-bold">Mission</h2>
                <p className="text-sm mt-1 text-justify">
                  To establish and maintain a dominant position in the related
                  business while offering the best and most modern goods at the
                  most affordable
                </p>
              </div>
            </div>

            {/* Card 3 - Research */}
            <div className="group relative h-64 rounded-xl overflow-hidden shadow-lg cursor-pointer">
              {/* Background image */}
              <div className="absolute inset-0 bg-[url('/img/research.jpg')] bg-cover bg-center transition duration-300" />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black opacity-40 group-hover:opacity-60 transition duration-300" />

              {/* Content */}
              <div
                className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-10 opacity-0 
              group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out"
              >
                <h2 className="text-xl font-bold">Research & Development</h2>
                <p className="text-sm mt-1 text-justify">
                  We have a well-established R&D department with all the
                  necessary tools and a testing facility to create new goods and
                  keep up with the rapid
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
