import { Camera, Clock, MapPin } from "lucide-react";
import logo from "../assets/logo.png";

const mapQuery = encodeURIComponent(
  "414 E Main St Unit 1A, Buena Vista, CO 81211, United States"
);

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-purple px-4 py-9 text-white md:px-6 lg:px-8">
      <div className="mx-auto w-full border-y border-white/15 py-7">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <div>
            <div className="flex items-center gap-4">
              <img src={logo} alt="Louie's Ice Cream Shop" className="h-16 w-16 rounded-xl bg-white p-1.5 object-contain shadow-lg" />
              <div>
                <h3 className="text-2xl font-black leading-tight">Louie's Ice Cream Shop</h3>
                <p className="mt-1 max-w-md text-sm font-semibold text-white/75">
                  Scoop shop vibes, sundae favorites, and handcrafted treats in Buena Vista, Colorado.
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
                  414 E Main St Unit 1A
                  <br />
                  Buena Vista, CO 81211, United States
                </p>
              </div>

              <div>
                <p className="mb-2 flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-brand-blue">
                  <Clock size={15} strokeWidth={2.6} />
                  Hours
                </p>
                <div className="space-y-1 text-sm font-bold text-white/90">
                  {[
                    ["Mon", "12-8 PM"],
                    ["Tue", "12-8 PM"],
                    ["Wed", "Closed"],
                    ["Thu", "12-8 PM"],
                    ["Fri", "12-8 PM"],
                    ["Sat", "12-8 PM"],
                    ["Sun", "12-8 PM"],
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
              href="https://www.instagram.com/officiallouiesicecream/"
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
                title="Louie's Ice Cream Shop Buena Vista map"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-[230px] w-full border-0"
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
