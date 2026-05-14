import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Services from "@/components/Services";
import StudioHighlight from "@/components/StudioHighlight";
import Merchandise from "@/components/Merchandise";
import Events from "@/components/Events";
import TechBadges from "@/components/TechBadges";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080808] overflow-hidden">
      <Navbar />
      <section id="home">
        <Hero />
      </section>
      <StatsBar />
      <section id="services">
        <Services />
      </section>
      <StudioHighlight />
      <section id="print-gifts">
        <Merchandise />
      </section>
      <section id="events">
        <Events />
      </section>
      <TechBadges />
      <section id="contact">
        <Contact />
      </section>
      <Footer />
    </main>
  );
}
