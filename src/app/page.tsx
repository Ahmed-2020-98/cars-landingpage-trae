import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import About from "@/components/sections/About";
import Vision from "@/components/sections/Vision";
import Services from "@/components/sections/Services";
import WhyUs from "@/components/sections/WhyUs";
import Brands from "@/components/sections/Brands";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <Hero />
      <Features />
      <About />
      <Vision />
      <Services />
      <WhyUs />
      <Brands />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
