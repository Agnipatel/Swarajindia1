import { Breadcrumb } from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import { Header } from "@/components/Header";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactUs() {
  return (
    <>
      <div className="bg-[#FAFAF5] text-center ">
        <Header
          heading={"Contacts"}
          title={
            "Our friendly customer service team is happy to assist you with any inquiries you may have."
          }
        />
      </div>
      <Breadcrumb />

      <section className=" p-5 container mx-auto">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-50% ">
            <h1 className=" md:text-3xl font-bold text-[#214842] mb-4">
              Have any Questions?
            </h1>
            <p className="text-gray-700 text-lg ">
              For any query regarding any of our products, contact us here:
            </p>

            <ContactForm />
          </div>

          <div className="w-full  md:w-1/2">
            <ul className="space-y-6">
              {/* Address */}
              <li className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pl-0 sm:pl-4 md:pl-10 lg:pl-20">
                <div className="w-12 h-12 rounded-full bg-[#efc368] flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-[#214842]" />
                </div>
                <div className="flex flex-col text-[#214842] text-base sm:text-lg sm:text-left text-center">
                  <span>Naka Satrikh, Ayodhya Road, Barabanki</span>
                  <span>225001 Uttar Pradesh, INDIA</span>
                </div>
              </li>

              {/* Phone */}
              <li className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pl-0 sm:pl-4 md:pl-10 lg:pl-20">
                <div className="w-12 h-12 rounded-full bg-[#efc368] flex items-center justify-center">
                  <Phone className="w-6 h-6 text-[#214842]" />
                </div>
                <div className="flex flex-col text-center sm:text-left">
                  <a
                    href="tel:+91-8887148792"
                    className="text-[#214842] hover:underline text-base sm:text-lg"
                  >
                    +91-8887148792
                  </a>
                </div>
              </li>

              {/* Email */}
              <li className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pl-0 sm:pl-4 md:pl-10 lg:pl-20">
                <div className="w-12 h-12 rounded-full bg-[#efc368] flex items-center justify-center">
                  <Mail className="w-6 h-6 text-[#214842]" />
                </div>
                <div className="flex flex-col text-center sm:text-left">
                  <a
                    href="mailto:swaraj@swarajindia.com"
                    className="text-[#214842] hover:underline text-base sm:text-lg"
                  >
                    swaraj@swarajindia.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
