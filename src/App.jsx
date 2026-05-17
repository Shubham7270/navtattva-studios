import Cursor from "./components/Cursor";
import Particles from "./components/Particles";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MarqueeStrip from "./components/MarqueeStrip";
import Statement from "./components/Statement";
import Services from "./components/Services";
import ColorPhilosophy from "./components/ColorPhilosophy";
import Countdown from "./components/Countdown";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Divider from "./components/Divider";

export default function App() {
  return (
    <>
      {/* Global ambient layers */}
      <div className="grain-overlay" aria-hidden="true" />
      <Particles count={65} />
      <Cursor />

      {/* Navigation */}
      <Navbar />

      {/* Page sections */}
      <main>
        <Hero />
        <MarqueeStrip />
        <Countdown />
        <Statement />
        <Divider />
        <Services />
        <Divider />
        {/* <ColorPhilosophy /> */}
        <Divider />
        <Divider />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
