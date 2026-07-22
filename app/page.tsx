import { Hero } from "@/components/sections/Hero";
import { Mission } from "@/components/sections/Mission";
import { Industries } from "@/components/sections/Industries";
import { Portfolio } from "@/components/sections/Portfolio";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Impact } from "@/components/sections/Impact";
import { CaseStudySpotlight } from "@/components/sections/CaseStudySpotlight";
import { Connect } from "@/components/sections/Connect";
import { Engagement } from "@/components/sections/Engagement";
import { Faq } from "@/components/sections/Faq";
import { BlogTeaser } from "@/components/sections/BlogTeaser";

export default function Home() {
  return (
    <>
      <Hero />
      <Mission />
      <Industries />
      <Portfolio />
      <Services />
      <Process />
      <Impact />
      <CaseStudySpotlight />
      <Connect />
      <Engagement />
      <Faq />
      <BlogTeaser />
    </>
  );
}
