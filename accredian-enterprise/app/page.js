import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Pillars from "@/components/Pillars";
import Process from "@/components/Process";
import Stats from "@/components/Stats";
import Specializations from "@/components/Specializations";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main id="top">
      <Navbar />
      <Hero />
      <Stats />
      <Pillars />
      <Process />
      <Specializations />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
