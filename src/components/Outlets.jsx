import { motion } from "framer-motion";

import scene1 from "../assets/scene1.jpg";
import scene2 from "../assets/scene2.jpg";
import scene3 from "../assets/scene3.jpg";
import scene4 from "../assets/scene4.jpg";

const outletImages = [
  {
    image: scene1,
    title: "Flavours That Hit Different",
    subtitle: "Mix, match, and scoop your favourites - every cup, your way.",
  },
  {
    image: scene2,
    title: "Step Into Louie's",
    subtitle: "Where colour, cravings, and cool vibes come together.",
  },
  {
    image: scene3,
    title: "You Had Me at Ice Cream",
    subtitle: "Chill, click, and enjoy the moment.",
  },
  {
    image: scene4,
    title: "Where the Magic Happens",
    subtitle: "Fresh scoops, endless toppings, zero regrets.",
  },
];

export default function Outlets() {
  return (
    <section
      id="outlets"
      className="px-5 md:px-10 lg:px-20 py-24 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-black text-brand-magenta uppercase tracking-[0.3em]">
            Our Outlets
          </p>

          <h2 className="mt-3 text-4xl md:text-6xl font-black tracking-tight text-brand-purple">
            Experience the vibe.
          </h2>

          <p className="mt-4 text-lg text-brand-muted">
            Not just ice cream, it is colour, mood, and moments you actually
            remember.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-5 mt-12 auto-rows-[420px]">
          {outletImages.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={`group relative overflow-hidden rounded-[2rem] shadow-xl border border-brand-blue/20 cursor-pointer ${
                index === 0 || index === 3 ? "md:col-span-2" : ""
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-110 group-hover:blur-[1px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-brand-purple/90 via-brand-purple/35 to-transparent" />

              <div className="absolute inset-0 bg-brand-blue/0 group-hover:bg-brand-blue/10 transition duration-500" />

              <div className="absolute top-5 right-5 h-12 w-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white text-xl opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition duration-500">
                ✦
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-3 group-hover:translate-y-0 transition duration-500">
                <h3 className="text-white text-2xl md:text-3xl font-black leading-tight">
                  {item.title}
                </h3>

                <p className="mt-2 text-white/85 font-medium text-sm md:text-base max-w-md opacity-85 group-hover:opacity-100 transition duration-500">
                  {item.subtitle}
                </p>

                <div className="mt-4 h-1 w-16 rounded-full bg-brand-blue scale-x-0 origin-left group-hover:scale-x-100 transition duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
