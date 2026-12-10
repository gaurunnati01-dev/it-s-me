import { mySocials } from "../constants";
const Footer = () => {
  return (
    <section className="flex flex-wrap items-center justify-between gap-5 pb-3 text-sm text-neutral-400 c-space">
      <div className="mb-4 bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />
      <div className="flex gap-2">
        <p>Terms & Conditions</p>
        <p>|</p>
        <p>Privacy Policy</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <a
          href="/Unnati_Gaur_Resume.pdf"
          download="Unnati_Gaur_Resume.pdf"
          className="px-3.5 py-1.5 text-xs font-medium text-white rounded-full border border-white/15 bg-white/10 hover:bg-white/20 transition-all"
        >
          Resume (PDF) ↓
        </a>
        {mySocials.map((social, index) => (
          <a
            href={social.href}
            key={index}
            target="_blank"
            rel="noopener noreferrer"
            title={social.name}
            className="p-2 transition-all duration-300 rounded-full border border-white/10 bg-white/5 hover:bg-white/20 hover:scale-110"
          >
            <img
              src={social.icon}
              className="w-5 h-5"
              alt={social.name}
              style={{ filter: "brightness(0) invert(1)" }}
            />
          </a>
        ))}
      </div>
      <p>© Unnati Gaur. All rights reserved.</p>
    </section>
  );
};

export default Footer;
