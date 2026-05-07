import { iceCreamItems } from "../data/menuData";

export default function FlavourCloud() {
  return (
    <section className="py-8 bg-brand-purple overflow-hidden border-y-4 border-brand-blue">
      <div className="flex gap-6 animate-marquee whitespace-nowrap">
        {[...iceCreamItems, ...iceCreamItems].map((item, index) => (
          <span
            key={index}
            className="text-white text-2xl md:text-4xl font-black"
          >
            {item.name} {item.price} <span className="text-brand-magenta">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
