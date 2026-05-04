const flavours = [
  "Bubble Gum",
  "Vanilla",
  "Chocolate",
  "Mango",
  "Blueberry",
  "Pistachio Kunafa",
  "Pina Colada",
  "Lychee",
  "Raspberry",
  "Strawberry",
];

export default function FlavourCloud() {
  return (
    <section className="py-8 bg-brand-purple overflow-hidden border-y-4 border-brand-blue">
      <div className="flex gap-6 animate-marquee whitespace-nowrap">
        {[...flavours, ...flavours].map((flavour, index) => (
          <span
            key={index}
            className="text-white text-2xl md:text-4xl font-black"
          >
            {flavour} <span className="text-brand-magenta">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
