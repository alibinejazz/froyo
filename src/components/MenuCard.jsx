export default function MenuCard({ item, hasPrice }) {
  const name = typeof item === "string" ? item : item.name;
  const desc = typeof item === "string" ? null : item.desc;
  const price = typeof item === "string" ? null : item.price;

  return (
    <div className="group rounded-3xl bg-brand-ice border border-brand-blue/25 p-5 hover:bg-brand-lavender hover:-translate-y-1 transition shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="font-black text-lg text-brand-purple">{name}</h4>

          {desc && (
            <p className="text-sm text-brand-muted font-semibold mt-1">
              {desc}
            </p>
          )}
        </div>

        {hasPrice && (
          <span className="shrink-0 rounded-full bg-white px-3 py-1 text-sm font-black text-brand-magenta shadow border border-brand-blue/20">
            {price}
          </span>
        )}
      </div>
    </div>
  );
}