import { NavLink } from "react-router-dom";
import { NavbarLinks, SocialLinks } from "../../../../utils/constants";
import BrandLogo from "../../../../assets/brand-logo.png";

export default function Footer() {
  return (
    <footer className="min-h-10 bg-red-500/10 ">
      {/* Footer Wrapper */}
      <div className="footer-wrapper mx-auto w-full max-w-7xl">
        <div className="bg-red-500/50 grow mx-auto flex items-center">
          {/* Brand & Copyright */}
          <div className="flex flex-col">
            {/* Brand Logo */}
            <NavLink
              to={NavbarLinks[0].path}
              className="navbar-brand bg-red-500/40"
              aria-label="Homepage"
            >
              <img src={BrandLogo} alt="brand-logo" className="w-14 h-14" />
            </NavLink>
            <p className="text-xs text-slate-600">
              © 2026 Kh Tanjim Ashraf. All rights reserved.
            </p>
          </div>
          {/* Footer Links */}
          <ul className="flex gap-14 justify-center grow">
            {NavbarLinks.map((link) => (
              <NavLink to={link.path}>
                <li className="text-sm text-slate-600 hover:text-slate-700 transition duration-150 ease-in-out">
                  {link.name}
                </li>
              </NavLink>
            ))}
          </ul>
          {/* Social Links */}
          <div className="bg-red-500/60 mx-auto">
            <ul className="flex gap-4 justify-center">
              {SocialLinks.map((link) => (
                <a href={link.path} className="cursor-pointer">
                  <li className="text-sm text-slate-600/70 hover:text-slate-600 transition duration-150 ease-in-out">
                    {link.name}
                  </li>
                </a>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
