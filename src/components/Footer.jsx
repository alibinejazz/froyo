import { Camera, Clock, Globe, MapPin, Phone } from "lucide-react";
import logo from "../assets/logo.png";

const locations = [
  {
    name: "Mohammad Ali Society",
    address:
      "Yogurtbar, 30/f Main Commercial Rd, Mohammad Ali Society area MACHS, Karachi, 54670, Pakistan",
  },
  {
    name: "DHA Phase 8",
    address:
      "Yogurtbar, Plot no, 15-C Zulfiqar Ave, D.H.A. Phase 8 Zulfiqar & Al Murtaza Commercial Area Phase 8 Defence Housing Authority, Karachi, 75500, Pakistan",
  },
  {
    name: "North Nazimabad",
    address:
      "Yogurt Bar, W2PR+PJ5, Block E North Nazimabad Town, Karachi",
  },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-brand-purple px-5 py-12 text-white md:px-10 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 border-y border-white/15 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="w-fit shrink-0 rounded-[1.4rem] bg-white p-3 shadow-lg">
                <img
                  src={logo}
                  alt="Yogurtbar"
                  className="h-24 w-24 object-contain"
                />
              </div>

              <div>
                <p className="text-xl font-black leading-tight">
                  Yogurtbar
                </p>
                <p className="mt-2 max-w-sm font-semibold leading-relaxed text-white/72">
                  Frozen yogurt, fresh flavours, and feel-good indulgence across
                  Karachi.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <div className="mb-2 flex items-center gap-2 font-black text-brand-blue">
                  <MapPin size={19} strokeWidth={2.7} />
                  Visit Us
                </div>
                <p className="font-bold leading-relaxed text-white/88">
                  3 locations in Karachi
                  <br />
                  Mohammad Ali, DHA Phase 8, and North Nazimabad
                </p>
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 font-black text-brand-blue">
                  <Clock size={19} strokeWidth={2.7} />
                  Hours
                </div>
                <div className="space-y-1 font-bold text-white/88">
                  <p>Monday - Thursday: 1PM - 1AM</p>
                  <p>Friday - Sunday: 12PM - 2AM</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-black">
              <a
                href="tel:03333999310"
                className="inline-flex items-center gap-2 text-white transition hover:text-brand-blue"
              >
                <Phone size={16} strokeWidth={2.6} />
                0307-3186135
              </a>
              <a
                href="https://instagram.com/yogurtbar"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-white transition hover:text-brand-blue"
              >
                <Camera size={16} strokeWidth={2.6} />
                Instagram
              </a>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <p className="font-black text-brand-blue">Find Us</p>
              <p className="mt-1 text-sm font-semibold text-white/65">
                Three Yogurtbar locations on Google Maps
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {locations.map((location, index) => {
                const mapQuery = encodeURIComponent(location.address);

                return (
                  <div
                    key={location.name}
                    className={`overflow-hidden rounded-[1.25rem] bg-white/5 ring-1 ring-white/15 ${
                      index === 2 ? "md:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 px-4 py-3">
                      <p className="text-sm font-black text-brand-blue">
                        {location.name}
                      </p>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-brand-blue px-3 py-1.5 text-[11px] font-black text-brand-purple transition hover:bg-white"
                      >
                        Open
                      </a>
                    </div>

                    <iframe
                      title={`${location.name} map`}
                      src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                      className="h-[165px] w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
