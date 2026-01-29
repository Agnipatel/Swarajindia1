import { Breadcrumb } from "@/components/Breadcrumbs";
import { Header } from "@/components/Header";
import Image from "next/image";

export default function OurJourney() {
  return (
    <>
      <div className="bg-[#fafaf5]">
        <Header
          heading="Our Journey"
          title="Experience the journey of innovation with us."
        />
      </div>
      <Breadcrumb />

      <div className="container mx-auto p-6 flex justify-between  text-justify items-center">
        <div className="my-6">
          {/* Timeline Item 1 */}
          <div className="relative ps-8 sm:pl-32 py-6 group">
            <div className="flex times-div flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-[#086908] sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-[#086908] after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
              <time
                className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center font-semibold uppercase w-20 h-6 mb-3 sm:mb-0"
                style={{ color: "#bd9f36" }}
              >
                1981-2002
              </time>
              <div className="text-xl font-bold" style={{ color: "#086908" }}>
                Foundation of &quot;SWARAJ&quot;: Swaraj Fabricators
              </div>
            </div>
            <div className="text-slate-500">
              <p>
                The Journey began in 1981-82 with a team of 02 unskilled workers
                with 3 products:
              </p>
              <p>Agriculture Equipment Fabrication</p>
              <p>Office Furniture</p>
              <p>Hacksaw Blade Manufacturing</p>
              <p>
                Entered the market with good quality products and earned
                customers&apos; trust and confidence. Kept connected with the
                world of technology and development.
              </p>
              <p>
                In the late 80s, got a chance to fabricate a Distillation Unit
                for the local market.
              </p>
              <p>
                Achieved great success by sticking to core basics and our
                commitment.
              </p>
            </div>
          </div>

          {/* Timeline Item 2 */}
          <div className="relative pl-8 sm:pl-32 py-6 group">
            <hr />
            <div className="flex times-div flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-[#086908] sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-[#086908] after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
              <time
                className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center font-semibold uppercase w-20 h-6 mb-3 sm:mb-0"
                style={{ color: "#bd9f36" }}
              >
                2003
              </time>
              <div className="text-xl font-bold text-slate-900">
                Reached 5K customers
              </div>
            </div>
            <div className="text-slate-500">
              With our mission to become industry leaders, we registered Swaraj
              Herbal Plants in 2003 as North India&apos;s Leading Distillation
              Unit Manufacturing Company.
            </div>
          </div>

          <div className="relative pl-8 sm:pl-32 py-6 group">
            <hr className="border-1  border-dashed" />
            <div className="flex times-div flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-[#086908] sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-[#086908] after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
              <time
                className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center font-semibold uppercase w-20 h-6 mb-3 sm:mb-0"
                style={{ color: "#bd9f36" }}
              >
                2004
              </time>
            </div>
            <div className="text-slate-500">
              Qualified with ISO9001 Certification. With the zest and intensity,
              we have been advancing in this sector, this gave us new
              opportunities for success.
            </div>
          </div>

          <div className="relative pl-8 sm:pl-32 py-6 group">
            <hr />
            <div className="flex times-div flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-[#086908] sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-[#086908] after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
              <time
                className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center font-semibold uppercase w-20 h-6 mb-3 sm:mb-0"
                style={{ color: "#bd9f36" }}
              >
                2005-2007
              </time>
            </div>
            <div className="text-slate-500">
              A proud moment to have installed a distillation plant through
              CSIR-CIMAP Lucknow in the herbal garden at Rashtrapati Bhawan in
              New Delhi.
            </div>
            <div className="grid gap-2 grid-cols-1 sm:grid-cols-2 mt-4">
              <div>
                <Image
                  src="/img/t-1.jpg"
                  alt="Timeline Image 1"
                  width={600}
                  height={400}
                  className="rounded-md shadow"
                />
              </div>
              <div>
                <Image
                  src="/img/t-2.jpg"
                  alt="Timeline Image 2"
                  width={600}
                  height={400}
                  className="rounded-md shadow"
                />
              </div>
            </div>
          </div>

          <div className="relative pl-8 sm:pl-32 py-6 group">
            <hr />
            <div className="flex times-div flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-[#086908] sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-[#086908] after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
              <time
                className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center font-semibold uppercase w-20 h-6 mb-3 sm:mb-0"
                style={{ color: "#bd9f36" }}
              >
                2008
              </time>
            </div>
            <div className="text-slate-500">
              Accomplished the benchmark chosen by CSIR-CIMAP in March 2008 to
              include the know-how and design of distillation and extraction
              plants to provide the most effective and affordable plants for the
              herbal processing business.
            </div>
          </div>

          <div className="relative pl-8 sm:pl-32 py-6 group">
            <hr />
            <div className="flex times-div flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-[#086908] sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-[#086908] after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
              <time
                className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center font-semibold uppercase w-20 h-6 mb-3 sm:mb-0"
                style={{ color: "#bd9f36" }}
              >
                2018-Now
              </time>
            </div>
            <div className="text-slate-500">
              Exported the Distillation Units to Germany, Nepal, Bhutan, Oman,
              Kuwait, UAE, Sudan, Papua New Guinea, Syria, Thailand, and Zambia.
              Participated effectively in the &quot;Aroma Mission&quot; set up
              by the Honest &amp; Dynamic Prime Minister of India and CSIR
              Laboratories all around India, which helped to advance Indian
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
