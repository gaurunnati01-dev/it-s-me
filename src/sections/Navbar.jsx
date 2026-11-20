import { useState } from "react";
import { motion } from "motion/react";

function Navigation({ onClose }) {
  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <ul className="nav-ul">
      {links.map(({ label, href }) => (
        <li key={label} className="nav-li">
          <a
            className="nav-link"
            href={href}
            onClick={onClose}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <div className="fixed inset-x-0 z-50 w-full backdrop-blur-lg bg-primary/40 border-b border-white/5">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-3 sm:py-0">
          {/* Brand */}
          <a
            href="#home"
            className="text-xl font-bold transition-colors text-neutral-200 hover:text-white tracking-tight"
          >
            Unnati<span className="text-aqua">Gaur</span>
          </a>

          {/* Hamburger (mobile) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none sm:hidden"
          >
            <img
              src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"}
              className="w-6 h-6"
              alt="toggle"
            />
          </button>

          {/* Desktop nav */}
          <nav className="hidden sm:flex">
            <Navigation onClose={close} />
          </nav>
        </div>
      </div>

      {/* Mobile dropdown */}
      {isOpen && (
        <motion.div
          className="block overflow-hidden text-center sm:hidden border-t border-white/10"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          <nav className="pb-5 pt-2">
            <Navigation onClose={close} />
          </nav>
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;
