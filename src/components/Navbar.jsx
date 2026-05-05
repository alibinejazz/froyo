import {
    CupSoda,
    Heart,
    Home,
    IceCreamBowl,
    MapPin,
    Menu as MenuIcon,
    Phone,
} from "lucide-react";
import logo from "../assets/cylogo.png";

const navItems = [
    { href: "#", label: "Home", icon: Home },
    { href: "#outlets", label: "Outlets", icon: MapPin },
    { href: "#builder", label: "Builder", icon: IceCreamBowl, featured: true },
    { href: "#menu", label: "Menu", icon: MenuIcon },
    { href: "#why", label: "Why", icon: Heart },
    { href: "#contact", label: "Contact", icon: Phone },
];

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-10 md:py-5">
            <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-brand-blue/25 bg-white/88 shadow-brand backdrop-blur-xl">
                <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-5">
                    <a href="#" className="flex shrink-0 items-center">
                        <img
                            src={logo}
                            alt="Creamy Yogurt"
                            className="h-14 w-auto object-contain md:h-16 drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)] contrast-125 saturate-110"
                        />
                    </a>

                    <div className="hidden items-center rounded-full border border-brand-blue/20 bg-brand-ice/80 p-1.5 shadow-inner lg:flex">
                        {navItems.map(({ href, label, icon: Icon, featured }) => (
                            <a
                                key={label}
                                href={href}
                                className={`group flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-black transition ${featured
                                        ? "bg-brand-purple text-white shadow-md hover:bg-brand-magenta"
                                        : "text-brand-purple hover:bg-white hover:text-brand-magenta hover:shadow-sm"
                                    }`}
                            >
                                <Icon
                                    size={16}
                                    strokeWidth={2.6}
                                    className={featured ? "text-brand-blue" : "text-brand-magenta"}
                                />
                                <span>{label}</span>
                            </a>
                        ))}
                    </div>

                    <a
                        href="#builder"
                        className="flex shrink-0 items-center gap-2 rounded-full bg-brand-magenta px-4 py-2.5 font-black text-white shadow-lg transition hover:bg-brand-purple md:px-5"
                    >
                        <CupSoda size={18} strokeWidth={2.6} />
                        <span className="hidden sm:inline">Build Cup</span>
                    </a>
                </div>

                <div className="border-t border-brand-blue/15 bg-brand-ice/70 px-2 py-2 lg:hidden">
                    <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {navItems.map(({ href, label, icon: Icon, featured }) => (
                            <a
                                key={label}
                                href={href}
                                className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-xs font-black transition ${featured
                                        ? "border-brand-purple bg-brand-purple text-white shadow-sm"
                                        : "border-brand-blue/20 bg-white text-brand-purple hover:border-brand-magenta/30 hover:text-brand-magenta"
                                    }`}
                            >
                                <Icon
                                    size={15}
                                    strokeWidth={2.6}
                                    className={featured ? "text-brand-blue" : "text-brand-magenta"}
                                />
                                <span>{label}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
}
