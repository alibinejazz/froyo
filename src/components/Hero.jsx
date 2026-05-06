import { motion } from "framer-motion";
import logo from "../assets/logo.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-5 md:px-10 lg:px-20 pt-48 md:pt-44 lg:pt-32">
      <div className="absolute top-24 right-8 w-80 h-80 bg-brand-blue rounded-full blur-3xl opacity-45" />
      <div className="absolute bottom-16 left-8 w-80 h-80 bg-brand-magenta rounded-full blur-3xl opacity-25" />
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-brand-purple rounded-full blur-3xl opacity-15" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center relative z-10">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-black uppercase tracking-[0.35em] text-brand-magenta"
          >
            Louie's Ice Cream Shop • Handcrafted Scoops
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-5 text-6xl md:text-8xl font-black tracking-[-0.08em] leading-none text-brand-purple"
          >
            Scoop into
            <span className="block text-brand-blue drop-shadow-sm">
              happiness.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-brand-muted max-w-xl"
          >
            A bold, colourful ice cream experience with classic scoops,
            seasonal specials, lighter options, matcha drinks, iced teas, and
            coolers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="#menu"
              className="rounded-full bg-brand-purple text-white px-8 py-4 font-black shadow-xl hover:bg-brand-magenta hover:scale-105 transition"
            >
              Explore Flavours
            </a>

            <a
              href="#contact"
              className="rounded-full bg-white text-brand-purple px-8 py-4 font-black shadow-xl border border-brand-blue/30 hover:scale-105 transition"
            >
              Visit Us
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
          animate={{ opacity: 1, scale: 0.90, rotate: 0 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <div className="rounded-[3rem] bg-white p-8 shadow-hero rotate-2 border border-brand-blue/20">
            <div className="rounded-[2.5rem] bg-gradient-to-br from-brand-ice via-white to-brand-lavender min-h-[430px] flex flex-col items-center justify-center text-center p-8">
              <img
                src={logo}
                alt="Louie's Ice Cream Shop"
                className="w-64 md:w-80 object-contain drop-shadow-xl"
              />

              <h3 className="text-4xl font-black mt-6 text-brand-purple">
                Build Your Scoop
              </h3>

              <p className="mt-3 text-brand-muted font-semibold">
                Choose your scoops, add toppings, drizzle your sauce, and
                enjoy.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-3 w-full">
                {["🍓", "🥝", "🍫", "🥭", "🫐", "🍍"].map((item) => (
                  <div
                    key={item}
                    className="bg-white rounded-3xl py-5 text-4xl shadow-md border border-brand-blue/20"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-6 rounded-3xl bg-brand-purple text-white px-6 py-4 shadow-xl border-4 border-white">
            <p className="font-black text-2xl">Freshly Scooped Daily</p>
            <p className="text-sm text-brand-blue">Signature ice cream shop</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
