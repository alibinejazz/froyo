import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FlavourCloud from "./components/FlavourCloud";
import MenuSection from "./components/MenuSection";
import WhyIceCream from "./components/WhyIceCream";
import Footer from "./components/Footer";
import Outlets from "./components/Outlets";

import { iceCreamItems } from "./data/menuData";
import IceCreamBuilder3D from "./components/IceCreamBuilder3D";

export default function App() {
  return (
    <main className="min-h-screen bg-brand-ice text-brand-purple overflow-hidden">
      <Navbar />
      <Hero />
      <FlavourCloud />
      <Outlets/>
      <IceCreamBuilder3D/>

      <section id="menu" className="px-5 md:px-10 lg:px-20 py-20">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm font-black text-brand-magenta uppercase tracking-[0.3em]">
            1895 Signature Menu
          </p>

          <h2 className="mt-3 text-4xl md:text-6xl font-black tracking-tight">
            Full Menu
          </h2>

          <p className="mt-4 max-w-2xl text-lg text-brand-muted">
            Official menu for 1895 Homemade Ice Cream.
          </p>

          <div className="grid gap-8 mt-12">
            <MenuSection
              title="Ice Cream"
              subtitle="Current shop menu"
              items={iceCreamItems}
              color="from-brand-blue to-brand-magenta"
              hasPrice
            />
          </div>
        </div>
      </section>

      <WhyIceCream />
      <Footer />
    </main>
  );
}
