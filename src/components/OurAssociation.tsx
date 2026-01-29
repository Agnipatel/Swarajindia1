'use client';

import ImageSlider from "./ImageSlider";



export default function OurAssociation() {
  const labLogos = [
    { src: '/img/client/1.png', label: 'CSIR-IHBT' },
    { src: '/img/client/2.png', label: 'NIELT' },
    { src: '/img/client/3.png', label: 'CSIR-NBRI' },
    { src: '/img/client/4.png', label: 'IIT Delhi' },
    { src: '/img/client/5.png', label: 'CSIR-IHBT' },
    { src: '/img/client/6.png', label: 'NIELT' },
    { src: '/img/client/7.png', label: 'CSIR-NBRI' },
    { src: '/img/client/8.png', label: 'IIT Delhi' },
    { src: '/img/client/9.png', label: 'CSIR-IHBT' },
    { src: '/img/client/10.png', label: 'NIELT' },
    { src: '/img/client/11.png', label: 'CSIR-NBRI' },
    { src: '/img/client/12.png', label: 'IIT Delhi' },
    { src: '/img/client/13.png', label: 'CSIR-IHBT' },
    { src: '/img/client/14.png', label: 'NIELT' },
    { src: '/img/client/15.png', label: 'CSIR-NBRI' },
  ];

  return (
  <section className="pb-10 pt-5 bg-white text-center">
    <div className ="container mx-auto">
    <ImageSlider images={labLogos} />
    </div>
  </section>
)
};