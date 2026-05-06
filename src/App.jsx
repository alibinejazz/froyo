import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FlavourCloud from "./components/FlavourCloud";
import MenuSection from "./components/MenuSection";
import WhyLouies from "./components/WhyIceCream";
import Footer from "./components/Footer";
import Outlets from "./components/Outlets";

import {
  iceCreamItems,
  altConesAddOns,
  sundaes,
  shakesMalts,
  drizzles,
  regularToppings,
  fancyNutsPremiumToppings,
  flavors,
} from "./data/menuData";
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
            Louie's Signature Menu
          </p>

          <h2 className="mt-3 text-4xl md:text-6xl font-black tracking-tight">
            Your full scoop lineup.
          </h2>

          <p className="mt-4 max-w-2xl text-lg text-brand-muted">
            Everything from scoops and sundaes to shakes, toppings, drizzles,
            and premium add-ons at Louie's Ice Cream Shop.
          </p>

          <div className="grid lg:grid-cols-2 gap-8 mt-12">
            <MenuSection
              title="Ice Cream"
              subtitle="Scoops, flights, and hand-packed take-home tubs"
              items={iceCreamItems}
              color="from-brand-blue to-brand-magenta"
              hasPrice
            />

            <MenuSection
              title="Alt Cones / Add-ons"
              subtitle="Cone and bowl upgrades"
              items={altConesAddOns}
              color="from-brand-blue to-brand-purple"
              hasPrice
            />

            <MenuSection
              title="Sundaes"
              subtitle="Includes drizzle, topping, Reddi-Wip, and cherry"
              items={sundaes}
              color="from-brand-magenta to-brand-blue"
              hasPrice
            />

            <MenuSection
              title="Shakes & Malts"
              subtitle="Creamy classics and signatures"
              items={shakesMalts}
              color="from-brand-purple to-brand-magenta"
              hasPrice
            />

            <MenuSection
              title="Drizzles"
              subtitle="No separate price listed"
              items={drizzles}
              color="from-brand-blue to-brand-magenta"
            />

            <MenuSection
              title="Regular Toppings"
              subtitle="No separate price listed"
              items={regularToppings}
              color="from-brand-magenta to-brand-blue"
            />

            <MenuSection
              title="Fancy Nuts / Premium Toppings"
              subtitle="Priced per topping"
              items={fancyNutsPremiumToppings}
              color="from-brand-purple to-brand-magenta"
              hasPrice
            />

            <MenuSection
              title="Flavors"
              subtitle="Current lineup"
              items={flavors}
              color="from-brand-blue to-brand-purple"
            />
          </div>
        </div>
      </section>

      <WhyLouies />
      <Footer />
    </main>
  );
}
