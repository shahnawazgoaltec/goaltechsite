import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Beliefs from "@/components/Beliefs";
import Approach from "@/components/Approach";
import WhatWeMake from "@/components/WhatWeMake";
import Toolbox from "@/components/Toolbox";
import Mix from "@/components/Mix";
import Work from "@/components/Work";
//import Testimonials from "@/components/Testimonials";
import Careers from "@/components/Careers";
import Contact from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Beliefs />
      <Approach />
      <WhatWeMake />
      <Toolbox />
      <Mix />
      <Work />
      {/* <Testimonials /> */}
      <Careers />
      <Contact />
    </>
  );
}
