"use client";

import { useRef } from "react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Portfolio } from "@/components/Portfolio";
import { Services } from "@/components/Services";
import { Pricing } from "@/components/Pricing";
import { QuoteForm } from "@/components/QuoteForm";
import { Testimonials } from "@/components/Testimonials";
import { Instagram } from "@/components/Instagram";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (section: string) => {
    const refs: { [key: string]: React.RefObject<HTMLDivElement | null> } = {
      hero: heroRef,
      about: aboutRef,
      portfolio: portfolioRef,
      services: servicesRef,
      pricing: pricingRef,
      quote: quoteRef,
      contact: contactRef,
    };

    const targetRef = refs[section];
    if (targetRef?.current) {
      const offsetTop = targetRef.current.offsetTop;
      const offset = section === "hero" ? 0 : 80;
      window.scrollTo({
        top: offsetTop - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Navigation onScrollTo={scrollToSection} />
      
      <div ref={heroRef}>
        <Hero onScrollTo={scrollToSection} />
      </div>
      
      <div ref={aboutRef}>
        <About />
      </div>
      
      <div ref={portfolioRef}>
        <Portfolio />
      </div>
      
      <div ref={servicesRef}>
        <Services />
      </div>
      
      <div ref={pricingRef}>
        <Pricing onScrollTo={scrollToSection} />
      </div>
      
      <div ref={quoteRef}>
        <QuoteForm />
      </div>
      
      <Testimonials />
      
      <Instagram />
      
      <div ref={contactRef}>
        <Contact />
      </div>
      
      <Footer onScrollTo={scrollToSection} />
    </div>
  );
}
