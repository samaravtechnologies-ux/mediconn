import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhatElseWeDo from "@/components/WhatElseWeDo";
import Testimonials from "@/components/Testimonials";
import Founder from "@/components/Founder";
import Pillars from "@/components/Pillars";
import Partners from "@/components/Partners";
import News from "@/components/News";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <WhatElseWeDo />
      <Testimonials />
      <Pillars />
      <Partners />
      <Founder />
      <News />
    </>
  );
}
