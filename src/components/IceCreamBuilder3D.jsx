import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IceCreamBowl, Sparkles } from "lucide-react";
import IceCreamScene from "./IceCreamScene";

const flavours = [
  {
    id: "cappuccino-caramel",
    name: "Cappuccino Caramel",
    color: "#b8835a",
  },
  {
    id: "strawberry-sorbet",
    name: "Strawberry Sorbet",
    color: "#f07aa7",
  },
  {
    id: "salty-butter-caramel",
    name: "Salty Butter Caramel",
    color: "#d8a463",
  },
  {
    id: "pistachio",
    name: "Pistachio",
    color: "#9ecf8b",
  },
  {
    id: "mint-chocolate-chip",
    name: "Mint Chocolate Chip",
    color: "#9fd7c6",
  },
];

const toppings = [
  { id: "brownie-bits", name: "Brownie Bits" },
  { id: "oreo-bits", name: "Oreo Bits" },
  { id: "mini-mms", name: "Mini M&Ms" },
  { id: "gummy-bears", name: "Gummy Bears" },
  { id: "sprinkles", name: "Sprinkles" },
];

export default function IceCreamBuilder3D() {
  const [selectedFlavours, setSelectedFlavours] = useState([]);
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [toppingWarning, setToppingWarning] = useState("");

  const toggleFlavour = (flavour) => {
    const active = selectedFlavours.some((item) => item.id === flavour.id);
    const nextFlavours = active
      ? selectedFlavours.filter((item) => item.id !== flavour.id)
      : [...selectedFlavours, flavour];

    setSelectedFlavours(nextFlavours);
    setToppingWarning("");

    if (nextFlavours.length === 0) {
      setSelectedToppings([]);
    }
  };

  const toggleTopping = (topping) => {
    if (selectedFlavours.length === 0) {
      setToppingWarning("Oopsie scoop first! Add an ice cream flavour before toppings.");
      return;
    }

    setSelectedToppings((prev) =>
      prev.some((item) => item.id === topping.id)
        ? prev.filter((item) => item.id !== topping.id)
        : [...prev, topping]
    );
    setToppingWarning("");
  };

  const reset = () => {
    setSelectedFlavours([]);
    setSelectedToppings([]);
    setToppingWarning("");
  };

  useEffect(() => {
    if (!toppingWarning) return undefined;

    const timeout = setTimeout(() => setToppingWarning(""), 2600);
    return () => clearTimeout(timeout);
  }, [toppingWarning]);

  return (
    <section
      id="builder"
      className="overflow-hidden bg-brand-ice px-5 py-24 md:px-10 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-brand-magenta">
            Build Your Cup
          </p>

          <h2 className="mt-3 text-4xl font-black tracking-tight text-brand-purple md:text-6xl">
            Build it in 3D.
          </h2>

          <p className="mt-4 text-lg text-brand-muted">
            Choose your flavour, add toppings, and watch your ice cream cup come to
            life.
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-10 lg:grid-cols-[360px_1fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-brand-blue/20 bg-white p-6 shadow-xl">
              <h3 className="text-2xl font-black text-brand-purple">
                Choose Flavour
              </h3>

              <div className="mt-5 space-y-3">
                {flavours.map((flavour) => (
                  <button
                    key={flavour.id}
                    onClick={() => toggleFlavour(flavour)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-4 font-black transition ${selectedFlavours.some((item) => item.id === flavour.id)
                        ? "bg-brand-purple text-white"
                        : "bg-brand-ice text-brand-purple hover:bg-brand-lavender"
                      }`}
                  >
                    <span>{flavour.name}</span>
                    <span
                      className="h-7 w-7 rounded-full border-2 border-white shadow"
                      style={{ backgroundColor: flavour.color }}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-brand-blue/20 bg-white p-6 shadow-xl">
              <h3 className="text-2xl font-black text-brand-purple">
                Add Toppings
              </h3>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {toppings.map((topping) => {
                  const active = selectedToppings.some(
                    (item) => item.id === topping.id
                  );
                  const needsIceCream = selectedFlavours.length === 0;

                  return (
                    <button
                      key={topping.id}
                      onClick={() => toggleTopping(topping)}
                      aria-disabled={needsIceCream}
                      className={`rounded-2xl border px-4 py-4 text-left transition ${active
                          ? "border-brand-magenta bg-brand-lavender"
                          : needsIceCream
                            ? "border-brand-blue/10 bg-brand-ice/70 opacity-70 hover:border-brand-magenta/30 hover:bg-brand-lavender/70"
                            : "border-brand-blue/20 bg-brand-ice hover:bg-brand-lavender"
                        }`}
                    >
                      <span className="text-sm font-black text-brand-purple">
                        {topping.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={reset}
                className="mt-5 w-full rounded-full bg-brand-magenta py-3 font-black text-white transition hover:bg-brand-purple cursor-pointer"
              >
                Reset Cup
              </button>
            </div>
          </div>

          <div className="relative min-h-[520px] self-stretch overflow-hidden rounded-[3rem] border border-brand-blue/20 bg-white shadow-hero lg:min-h-0">
            <div className="absolute left-10 top-10 z-0 h-72 w-72 rounded-full bg-brand-blue/25 blur-3xl" />
            <div className="absolute bottom-10 right-10 z-0 h-72 w-72 rounded-full bg-brand-magenta/20 blur-3xl" />

            <AnimatePresence>
              {toppingWarning && (
                <motion.div
                  initial={{ opacity: 0, y: -18, scale: 0.92 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { type: "spring", stiffness: 420, damping: 22 },
                  }}
                  exit={{
                    opacity: 0,
                    y: -12,
                    scale: 0.95,
                    transition: { duration: 0.18 },
                  }}
                  aria-live="polite"
                  className="absolute left-1/2 top-7 z-30 w-[min(88%,420px)] -translate-x-1/2"
                >
                  <div className="relative overflow-hidden rounded-[1.75rem] border border-brand-magenta/25 bg-white/95 p-4 shadow-hero backdrop-blur-xl mt-10">
                    <div className="absolute -right-8 -top-10 h-24 w-24 rounded-full bg-brand-blue/25 blur-2xl" />
                    <div className="absolute -bottom-10 left-8 h-24 w-24 rounded-full bg-brand-magenta/20 blur-2xl" />

                    <div className="relative flex items-center gap-4">
                      <motion.div
                        animate={{ rotate: [-5, 5, -5], y: [0, -2, 0] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-lavender text-brand-magenta shadow-md"
                      >
                        <IceCreamBowl size={30} strokeWidth={2.4} />
                      </motion.div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-brand-magenta">
                          <Sparkles size={15} strokeWidth={2.6} />
                          Scoop first
                        </div>
                        <p className="mt-1 text-base font-black leading-snug text-brand-purple">
                          {toppingWarning}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <IceCreamScene
              flavours={selectedFlavours}
              selectedToppings={selectedToppings}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
