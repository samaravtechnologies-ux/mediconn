import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhatElseWeDo from "@/components/WhatElseWeDo";
import Testimonials from "@/components/Testimonials";
import Founder from "@/components/Founder";
import Pillars from "@/components/Pillars";
import Partners from "@/components/Partners";
import News from "@/components/News";
import { getSiteConfig } from "@/app/actions/siteConfig";

export const revalidate = 60;

export default async function Home() {
  const homeConfig = await getSiteConfig("home");

  return (
    <>
      <Hero config={homeConfig} />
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
