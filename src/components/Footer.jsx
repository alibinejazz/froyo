import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-brand-purple text-white px-5 md:px-10 lg:px-20 py-14"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <img
            src={logo}
            alt="Fomo Froyo"
            className="w-48 bg-white rounded-3xl p-4"
          />

          <p className="mt-5 text-white/75 font-medium">
            Frozen Yogurt • Fresh Flavours • Feel-Good Indulgence
          </p>
        </div>

        <div className="space-y-2 text-white/85 font-semibold">
          <p>0333-3999310</p>
          <p>instagram.com/fomofroyo</p>
          <p>fomofroyo.com</p>
        </div>
      </div>
    </footer>
  );
}