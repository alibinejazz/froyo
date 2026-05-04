import { useState } from "react";
import FroyoScene from "./FroyoScene";
import baseCup from "../assets/cup-base.png"

const flavours = [
  {
    id: "blueberry",
    name: "Berry Blue Rush",
    color: "#7fc7f3",
  },
  {
    id: "strawberry",
    name: "Strawberry Pop",
    color: "#f56ba6",
  },
  {
    id: "mango",
    name: "Mango Tango",
    color: "#ffc44d",
  },
  {
    id: "choco",
    name: "Choco Loco",
    color: "#9b6245",
  },
];

const toppings = [
  { id: "pomegranate", name: "Pomegranate" },
  { id: "blueberries", name: "Blueberries" },
  { id: "strawberry", name: "Strawberry" },
  { id: "sprinkles", name: "Sprinkles" },
];

export default function FroyoBuilder3D() {
  const [selectedFlavour, setSelectedFlavour] = useState(flavours[1]);
  const [selectedToppings, setSelectedToppings] = useState([]);

  const addTopping = (topping) => {
    if (selectedToppings.some((item) => item.id === topping.id)) return;
    setSelectedToppings((prev) => [...prev, topping]);
  };

  const reset = () => {
    setSelectedFlavour(flavours[1]);
    setSelectedToppings([]);
  };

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
            Choose your flavour, add toppings, and watch your froyo cup come to
            life.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[360px_1fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-brand-blue/20 bg-white p-6 shadow-xl">
              <h3 className="text-2xl font-black text-brand-purple">
                Choose Flavour
              </h3>

              <div className="mt-5 space-y-3">
                {flavours.map((flavour) => (
                  <button
                    key={flavour.id}
                    onClick={() => setSelectedFlavour(flavour)}
                    className={`flex w-full items-center justify-between rounded-2xl px-4 py-4 font-black transition ${selectedFlavour.id === flavour.id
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

                  return (
                    <button
                      key={topping.id}
                      onClick={() => addTopping(topping)}
                      className={`rounded-2xl border px-4 py-4 text-left transition ${active
                          ? "border-brand-magenta bg-brand-lavender"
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
                className="mt-5 w-full rounded-full bg-brand-magenta py-3 font-black text-white transition hover:bg-brand-purple"
              >
                Reset Cup
              </button>
            </div>
          </div>

          <div className="relative h-[720px] overflow-hidden rounded-[3rem] border border-brand-blue/20 bg-white shadow-hero">
            <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-brand-blue/25 blur-3xl" />
            <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-brand-magenta/20 blur-3xl" />

            <FroyoScene
              flavour={selectedFlavour}
              selectedToppings={selectedToppings}
            />

            <img
  src={baseCup}
  alt="Fomo Froyo Cup"
  className="pointer-events-none absolute left-1/2 bottom-[72px] z-1 w-[430px] -translate-x-1/2 object-contain drop-shadow-2xl"
/>
          </div>
        </div>
      </div>
    </section>
  );
}