import { Camera, Clock, MapPin, Phone } from "lucide-react";
import logo from "../assets/logo.png";

const mapQuery = encodeURIComponent(
  "102 E Main St, Shawnee, OK 74801, United States"
);

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-purple px-4 py-9 text-white md:px-6 lg:px-8">
      <div className="mx-auto w-full border-y border-white/15 py-7">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <div>
            <div className="flex items-center gap-4">
              <img src={logo} alt="1895 Homemade Ice Cream" className="h-24 w-24 rounded-xl bg-white p-1.5 object-contain shadow-lg" />
              <div>
                <h3 className="text-2xl font-black leading-tight">1895 Homemade Ice Cream</h3>
                <p className="mt-1 max-w-md text-sm font-semibold text-white/75">
                  Treat yourself to handcrafted scoops, classic favorites, and signature ice cream since 1895.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="mb-2 flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-brand-blue">
                  <MapPin size={15} strokeWidth={2.6} />
                  Visit Us
                </p>
                <p className="text-sm font-bold leading-relaxed text-white/90">
                  102 E Main St
                  <br />
                  Shawnee, OK 74801, United States
                </p>
              </div>

              <div>
                <p className="mb-2 flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-brand-blue">
                  <Phone size={15} strokeWidth={2.6} />
                  Contact
                </p>
                <div className="space-y-1 text-sm font-bold text-white/90">
                  <a href="tel:+14055106961" className="hover:text-brand-blue transition">
                    +1 405-510-6961
                  </a>
                  <p className="text-white/80">Treat yourself</p>
                </div>
              </div>

              <div>
                <p className="mb-2 flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-brand-blue">
                  <Clock size={15} strokeWidth={2.6} />
                  Hours
                </p>
                <div className="space-y-1 text-sm font-bold text-white/90">
                  {[
                    ["Mon", "1-9 PM"],
                    ["Tue", "1-9 PM"],
                    ["Wed", "1-9 PM"],
                    ["Thu", "1-9 PM"],
                    ["Fri", "1-9 PM"],
                    ["Sat", "1-9 PM"],
                    ["Sun", "1-9 PM"],
                  ].map(([day, time]) => (
                    <p key={day} className="grid grid-cols-[3.2rem_1fr] gap-2">
                      <span>{day}</span>
                      <span>{time}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <a
              href="https://www.instagram.com/1895homemade/"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-black text-white transition hover:border-brand-blue/50 hover:text-brand-blue"
            >
              <Camera size={15} strokeWidth={2.6} />
              Follow on Instagram
            </a>
          </div>

          <div className="lg:border-l lg:border-white/15 lg:pl-8">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.14em] text-brand-blue">Find Us</p>
                <p className="mt-1 text-sm font-semibold text-white/70">Exact location on Google Maps</p>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-brand-blue px-4 py-2 text-xs font-black text-brand-purple transition hover:bg-white"
              >
                Open Maps
              </a>
            </div>

            <div className="overflow-hidden rounded-xl ring-1 ring-white/15">
              <iframe
                title="1895 Homemade Ice Cream Shawnee map"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-[390px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="text-center">
        Powered By{" "}
        <a
          href="https://techdiversi.com/"
          target="_blank"
          rel="noreferrer"
          className="font-bold underline decoration-brand-blue/70 underline-offset-4 transition hover:text-brand-blue"
        >
          TechDiversi
        </a>
      </div>
      
    </footer>
  );
}
