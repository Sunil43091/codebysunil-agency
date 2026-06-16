import Brand from "./Brand";
import CaseStudies from "./CaseStudies";
import Contact from "./Contact";
import FAQ from "./FAQ";
import Hero from "./Hero";
import OurPortfolio from "./OurPortfolio";
import OurProcess from "./OurProcess";
import Service from "./Service";
import Testimonials from "./Testimonials";
import WhyChooseUs from "./WhyChooseUs";
export default function Home() {
  return (
    <div>
        <Hero />
        <Brand/>
        <Service/>
        <WhyChooseUs/>
        <OurProcess/>
        <OurPortfolio/>
        <CaseStudies/>
        <Testimonials/>
        <FAQ/>
        <Contact/>
    </div>
  )
}
