import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FlavourCloud from "./components/FlavourCloud";
import MenuSection from "./components/MenuSection";
import WhyFroyo from "./components/WhyFroyo";
import Footer from "./components/Footer";
import Outlets from "./components/Outlets";
import FroyoBuilder from "./components/FroyoBuilder3D";

import {
  classicFlavours,
  seasonalSpecials,
  sugarFree,
  beverages,
} from "./data/menuData";
import FroyoBuilder3D from "./components/FroyoBuilder3D";

export default function App() {
  return (
    <main className="min-h-screen bg-brand-ice text-brand-purple overflow-hidden">
      <Navbar />
      <Hero />
      <FlavourCloud />
      <Outlets/>
      <FroyoBuilder3D/>

      <section id="menu" className="px-5 md:px-10 lg:px-20 py-20">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm font-black text-brand-magenta uppercase tracking-[0.3em]">
            Our Fro-Yo Range
          </p>

          <h2 className="mt-3 text-4xl md:text-6xl font-black tracking-tight">
            Flavours that actually pop.
          </h2>

          <p className="mt-4 max-w-2xl text-lg text-brand-muted">
            Classic froyo, seasonal specials, sugar-free options, matcha drinks,
            iced teas, and coolers — all styled around the real Fomo Froyo vibe.
          </p>

          <div className="grid lg:grid-cols-2 gap-8 mt-12">
            <MenuSection
              title="Classic Flavours"
              subtitle="Available in-store"
              items={classicFlavours}
              color="from-brand-blue to-brand-magenta"
            />

            <MenuSection
              title="Sugar-Free Fro-Yo"
              subtitle="Subject to availability"
              items={sugarFree}
              color="from-brand-blue to-brand-purple"
            />

            <MenuSection
              title="Seasonal Specials"
              subtitle="Fresh limited-time flavours"
              items={seasonalSpecials}
              color="from-brand-magenta to-brand-blue"
            />

            <MenuSection
              title="Beverages"
              subtitle="Matcha, teas, coolers & thirst-quenchers"
              items={beverages}
              color="from-brand-purple to-brand-magenta"
              hasPrice
            />
          </div>
        </div>
      </section>

      <WhyFroyo />
      <Footer />
    </main>
  );
}