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

  const toggleMenu = () => setIsOpen((prev) => !prev);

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
            {navLinks.map((link) => (
              <li key={link.name} className="navbar-item py-4">
                <a
                  href={link.path}
                  className="navbar-link bg-red-500/40 p-4 rounded-xl font-semibold"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
