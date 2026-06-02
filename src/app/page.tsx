import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import HowItWorks from "./sections/HowItWorks";
import Stats from "./sections/Stats";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <HowItWorks />
      <Stats />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}