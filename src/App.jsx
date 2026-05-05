import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FlavourCloud from "./components/FlavourCloud";
import MenuSection from "./components/MenuSection";
import WhyFroyo from "./components/WhyFroyo";
import Footer from "./components/Footer";
import Outlets from "./components/Outlets";

import {
  menuSections,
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
            Our Yogurt Range
          </p>

          <h2 className="mt-3 text-4xl md:text-6xl font-black tracking-tight">
            Full Menu, Freshly Updated.
          </h2>

          <p className="mt-4 max-w-2xl text-lg text-brand-muted">
            Yogurt flavours, coffees, matcha, mojitos, shakes, and add-ons from
            the latest Creamy Yogurt menu.
          </p>

          <div className="grid lg:grid-cols-2 gap-8 mt-12">
            {menuSections.map((section) => (
              <MenuSection
                key={section.title}
                title={section.title}
                subtitle={section.subtitle}
                items={section.items}
                color={section.color}
                hasPrice={section.hasPrice}
              />
            ))}
          </div>
        </div>
      </section>

      <WhyFroyo />
      <Footer />
    </main>
  );
}
