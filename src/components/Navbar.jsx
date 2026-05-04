import logo from "../assets/logo.png";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-5 md:px-10 py-5">
            <div className="max-w-7xl mx-auto rounded-full bg-white/85 backdrop-blur-xl shadow-brand px-6 py-3 flex items-center justify-between border border-brand-blue/25">
                <a href="#" className="flex items-center">
                    <img
                        src={logo}
                        alt="Fomo Froyo"
                        className="h-12 md:h-14 w-auto object-contain"
                    />
                </a>

                <div className="hidden md:flex items-center gap-8 font-bold text-sm text-brand-purple">
                    <a href="#menu" className="hover:text-brand-magenta transition">
                        Menu
                    </a>

                    <a href="#why" className="hover:text-brand-magenta transition">
                        Why Froyo
                    </a>

                    <a href="#contact" className="hover:text-brand-magenta transition">
                        Contact
                    </a>
                    <a href="#outlets" className="hover:text-brand-magenta transition">
                        Outlets
                    </a>
                </div>

                <a
                    href="#menu"
                    className="rounded-full bg-brand-purple text-white px-5 py-2.5 font-black hover:bg-brand-magenta transition shadow-lg"
                >
                    View Menu
                </a>
            </div>
        </nav>
    );
}