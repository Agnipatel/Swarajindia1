import { Breadcrumb } from "@/components/Breadcrumbs";
import { Header } from "@/components/Header";
import Image from "next/image";

export default function WhyChooseUs() {
  return (
    <>
      <div className="bg-[#fafaf5] text-justify">
        <Header
          heading="Why Choose us"
          title="We at Swaraj Herbals are a trusted machine manufacturing company that specializes in creating customized solutions for our clients."
        />
      </div>

      <Breadcrumb />

      <section>
        <div className="container mx-auto p-3 md:px-8 ">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="w-full md:w-1/2">
              <Image
                src="/img/project-details-3.jpg"
                alt="Meeting"
                width={800}
                height={600}
                className="rounded-xl shadow"
              />
            </div>

            <div className="w-full md:w-1/2 ">
              <h2 className="text-lg md:text-3xl font-bold text-[#214842] mb-4">
                Why Choose us?
              </h2>
              <p className="text-gray-700 text-lg mb-4 text-justify">
                Our specialized knowledge combined with cutting edge technology
                has enabled us to meet the requirements of the clients from
                diverse industries. We work with a zeal to achieve excellence in
                all the sphere of the business.
              </p>
              <p className="text-gray-700 text-lg mb-2 text-justify">
                Some of the factors that have made us the most reliable business
                partners are:
              </p>
              <ul className="list-disc pl-5 text-gray-700 text-lg space-y-2 text-justify">
                <li>
                  We have maintained good quality and gained our goodwill in the
                  market and confidence to grow more.
                </li>
                <li>
                  We kept ourselves connected to the current world of technology
                  and development.
                </li>
              </ul>
            </div>
          </div>

          <div className="text-gray-700 text-lg pt-5 text-justify">
            <p className="pt-2">
              An ISO 9001:2015, CE &amp; GMP certified Company
            </p>
            <p className="pt-1">
              Stringent quality control policy, involving close scrutiny and
              control over various components used in manufacturing
            </p>
            <p className="pt-1">
              Rich experience and technical expertise in providing custom
              designed solution for diverse industry
            </p>
            <p className="pt-1">
              Continuous research and development based on customer feedback and
              technological advancements
            </p>
            <p className="pt-1">
              Prompt Services and timely execution of project
            </p>
            <p className="pt-1">
              Highly motivated and dedicated staff with only one goal &quot;to
              achieve excellence&quot;
            </p>
            <p className="pt-1">Customer focused approach</p>
            <p className="pl-5">
              We are committed to work with dedication &amp; commitment for
              total satisfaction of our customers.
            </p>
            <p className="pl-5 mt-4">
              We offer best value for money to our customers by providing the
              best products with most advanced technology.
            </p>

            <div className="space-y-1 p-3 mt-3 text-justify">
              <p>
                <strong>Product</strong> - We provide best product.
              </p>
              <p>
                <strong>Price</strong> - Best Product in best price.
              </p>
              <p>
                <strong>Performance</strong> - Best priced products with best
                performance.
              </p>
              <p>
                <strong>Person</strong> - Best after sale service with best
                person in the field.
              </p>
            </div>

            <div className="pt-10  p-3  text-justify">
              <h2 className="text-lg md:text-3xl font-bold text-[#214842] mb-4">
                Sister Concerns
              </h2>
              <p>
                We, Swaraj Herbal Plants Ltd., are a part of leading group with
                a diverse business interest. With an integrated approach, our
                sister concern has made a strong market presence in Indian and
                overseas market. The introduction of these companies are as
                follows:
              </p>
              <p className="mt-2 font-medium">Swaraj Fabricators</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
