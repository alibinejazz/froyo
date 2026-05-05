import { Sparkles, Smile, Leaf, CupSoda } from "lucide-react";

const items = [
  {
    icon: Sparkles,
    title: "Fresh Flavours",
    text: "Classic and seasonal options designed to keep the menu exciting.",
  },
  {
    icon: Smile,
    title: "Feel-Good Indulgence",
    text: "Light, playful, colourful, and perfect for every sweet craving.",
  },
  {
    icon: Leaf,
    title: "Sugar-Free Options",
    text: "Selected sugar-free flavours available for lighter choices.",
  },
  {
    icon: CupSoda,
    title: "Drinks Too",
    text: "Matcha, iced teas, coconut water, coolers, and hot chocolate.",
  },
];

export default function WhyFroyo() {
  return (
    <section id="why" className="px-5 md:px-10 lg:px-20 py-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <p className="text-sm font-black text-brand-magenta uppercase tracking-[0.3em]">
          Why Creamy Yogurt
        </p>

        <h2 className="mt-3 text-4xl md:text-6xl font-black tracking-tight text-brand-purple">
          More than dessert. <br />
          It’s a whole mood.
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {items.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-[2rem] bg-brand-ice p-7 shadow-lg hover:-translate-y-1 transition border border-brand-blue/25"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-purple text-white flex items-center justify-center shadow-md">
                <Icon />
              </div>

              <h3 className="mt-6 text-xl font-black text-brand-purple">
                {title}
              </h3>

              <p className="mt-3 text-brand-muted font-medium">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
