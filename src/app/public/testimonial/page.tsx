import { Breadcrumb } from "@/components/Breadcrumbs";
import { Header } from "@/components/Header";
import Image from "next/image";
import Link from "next/link";

const testimonials = [
  {
    name: "CSR-CIMAP",
    text: "Experts in the stainless industry, Swaraj has consistently delivered on time-sensitive, challenging-to-machine parts for us as a method to serve our picky clientele.",
    avatar: "/img/avtar.png",
  },
  {
    name: "Jagat Aroma Oil Distillery, Kannauj",
    text: "The excellence of the company's goods and services had us extremely delighted.",
    avatar: "/img/avtar.png",
  },
  {
    name: "Jalluan",
    text: "Doing business with Swaraj Herbal Plants was enjoyable. In the not-too-distant future, hope to be seeking to acquire some more pieces of equipment from them.",
    avatar: "/img/avtar.png",
  },
  {
    name: "Principal Director, Fragrance & Flavour Development Centre, Kannauj Dept. of MSME",
    text: "Within this fast-paced industry of high demand, Swaraj Herbal Plants has proven itself to be an extremely reliable with advanced machinery that gives you the honest delivery, pricing, and quality every customer expects.",
    avatar: "/img/avtar.png",
  },
  {
    name: "In charge Renewable Energy Dept. IIT, BHU, Varanasi",
    text: "Everything went off without a hitch. I couldn’t have asked for more. Watching experienced people at work. Thank you for your assistance.",
    avatar: "/img/avtar.png",
  },
  {
    name: "IIT, Delhi",
    text: "Swaraj’s team responded with the utmost professionalism, from the quick, accurate response to the timely installation of the Field Distillation Plant. They handled all aspects of the project quickly, efficiently, and cost-effectively. I am looking forward to working with them again.",
    avatar: "/img/avtar.png",
  },
  {
    name: "Santhalia, Kolkata",
    text: "We want to thank the Swaraj Herbal Plant team for the prompt, easy, and smooth installation, and alignment.",
    avatar: "/img/avtar.png",
  },
  {
    name: "Vadodara, Gujarat",
    text: "Swaraj Herbal Plant’s unit helps us improve product quality and seriously influences assembly at the end. Thanks to their Distillation Unit for our Chamomile distillation, we can be more competitive at the pricing in our market.",
    avatar: "/img/avtar.png",
  },
  {
    name: "",
    text: "For the price, Swaraj’s claims of service and the equipment’s quality and technology looked too good to be true. They really go above and beyond.",
    avatar: "/img/avtar.png",
  },
  {
    name: "Satya Herbs, Nepal",
    text: "We have bought much equipment from Swaraj Herbal Plants over the years, and we can say unconditionally that no one stands behind their product better than Swaraj.",
    avatar: "/img/avtar.png",
  },
  {
    name: "Joint General Manager Technical D S Group, Noida",
    text: "Swaraj Herbal Plants has established itself as a dependable organization that provides you with the honest delivery, price, and quality every consumer need in this fast-paced, high-demand sector.",
    avatar: "/img/avtar.png",
  },
  {
    name: "S.A. Essential Oils, Kannauj",
    text: "We have worked with Swaraj for a long time, and one of the reasons is that they perfectly fulfil our needs and have much enthusiasm for new technology.",
    avatar: "/img/avtar.png",
  },
  {
    name: "University of Papua New Guinea, Papua New Guinea",
    text: "Swaraj Herbal Plants is a high-quality company with a large inventory of stainless-steel Distillation Units. They have a stellar track of delivery on time. The staff is very knowledgeable and courteous and cares about helping its clients. Excellent company.",
    avatar: "/img/avtar.png",
  },
  {
    name: "Sudan",
    text: "Everyone was so pleased with the quality and finish of the product. You and your company have done a first-rate job. Thanks for your hard effort.",
    avatar: "/img/avtar.png",
  },
  {
    name: "The University of Nizwa, Sultanate of Oman",
    text: "The products that Swaraj Herbal Plants has been giving us for years are of high calibre, and we are impressed. When it comes to quality, they are among the finest in the business!",
    avatar: "/img/avtar.png",
  },
  {
    name: "ANSAB Nepal",
    text: "Swaraj understands our needs and ensures the effective completion of all our projects since they are dependable and trustworthy partners. We like working with them!",
    avatar: "/img/avtar.png",
  },
  {
    name: "Kuwait Perfume Factory, Kuwait",
    text: "We are pleased to report that the team at Swaraj is highly competent, devoted, and attentive to our requirements. They supported our extraction infrastructure with great expertise.",
    avatar: "/img/avtar.png",
  },
  {
    name: "H.H. Sheikh Mohammed Bin Rashid Al, Maktoum Office, Dubai",
    text: "Thanks for your help with Seed Siever Shaker. The machine is running great, and our production has improved a lot. If anyone needs a recommendation on this machine, you can find one here.",
    avatar: "/img/avtar.png",
  },
  {
    name: "M/s Renee Herbs and Agro Pvt. Ltd., Nepal",
    text: "Our staff had a great time working with Swaraj Herbal Plants, and they made it easier for us to provide reliable outcomes. Anyone seeking distillation columns should consider Swaraj.",
    avatar: "/img/avtar.png",
  },
  {
    name: "Tanager International, Lucknow",
    text: "Swaraj Herbal Plants has been a valuable supplier to our business, and we appreciate the support they have given us. We look forward to continuing our relationship.",
    avatar: "/img/avtar.png",
  },
  {
    name: "Institute of Himalayan Bioresource Technology, Palampur",
    text: "The team Swaraj performed a fantastic job. They made the process easy and precise. It was a pleasure working with them.",
    avatar: "/img/avtar.png",
  },
];

export default function TestimonialsPage() {
  return (
    <div className="bg-[#fff] min-h-screen">
      <div className="bg-[#fafaf5]">
        <Header heading={"Testimonial"} title={"What people says about us"} />

      </div>
      <div className="container mx-auto">
        <Breadcrumb />
        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 py-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-sm p-6 flex flex-col justify-between h-auto min-h-[400px]"
            >
              <div>
                <div className="flex justify-center mb-4">
                  <Image
                    src={t.avatar}
                    alt="avatar"
                    width={60}
                    height={60}
                    className="rounded-full"
                  />
                </div>
                <div className="text-yellow-500 text-2xl mb-2 text-center">
                  {"★".repeat(5)}
                </div>
                <p className="text-[#214842] text-base sm:text-lg text-center px-2 leading-relaxed">
                  &quot;{t.text}&quot;
                </p>
              </div>
              <p className="text-sm font-semibold text-[#214842] pt-6 text-center break-words">
                {t.name || "Anonymous"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
