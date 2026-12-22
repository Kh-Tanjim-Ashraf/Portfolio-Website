import { useState } from "react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
  { name: "Blog", path: "/blog" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(true);
  const [hover, setHover] = useState({ name: null, side: null });

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const handleMouseEnter = (e, name) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX;
    const center = rect.left + rect.width / 2;
    setHover({ name, side: x < center ? "left" : "right" });
  };

  const handleMouseLeave = () => setHover({ name: null, side: null });

  return (
    <>
      <nav className="navbar bg-red-500/20" aria-label="Main Navigation">
        <div className="navbar-wrapper bg-red-500/30 max-w-7xl mx-auto flex justify-between items-center px-4 py-2 rounded-2xl">
          {/* Brand / Logo */}
          <a href="/" className="navbar-brand" aria-label="Homepage">
            BrandLogo
          </a>

          {/* Navigation Links */}
          <ul
            id="primary-navigation"
            className={`navbar-menu ${isOpen ? "block" : "hidden"} flex gap-8`}
          >
            {navLinks.map((link) => {
              const active = hover.name === link.name;
              return (
                <li key={link.name} className="navbar-item py-4">
                  <a
                    href={link.path}
                    className="navbar-link relative inline-block font-semibold p-4 rounded-xl transition-colors duration-300 text-red-900 hover:text-red-700"
                    onMouseEnter={(e) => handleMouseEnter(e, link.name)}
                    onMouseLeave={handleMouseLeave}
                  >
                    {link.name}
                    <span
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600 transition-transform duration-300 ease-out"
                      style={{
                        transformOrigin: active ? hover.side : "center",
                        transform: active ? "scaleX(1)" : "scaleX(0)",
                      }}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
}
