import MenuCard from "./MenuCard";

export default function MenuSection({ title, subtitle, items, color, hasPrice }) {
  return (
    <div className="rounded-[2.5rem] bg-white p-6 md:p-8 shadow-xl border border-brand-blue/20">
      <div className={`h-2 rounded-full bg-gradient-to-r ${color}`} />

      <div className="mt-6">
        <h3 className="text-3xl font-black text-brand-purple">{title}</h3>

        <p className="text-sm font-semibold text-brand-muted mt-1">
          {subtitle}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mt-7">
        {items.map((item, index) => (
          <MenuCard
            key={index}
            item={item}
            hasPrice={hasPrice}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}