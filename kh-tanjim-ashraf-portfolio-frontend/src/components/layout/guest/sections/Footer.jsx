import { NavLink } from "react-router-dom";
import { NavbarLinks, SocialLinks } from "../../../../utils/constants";

export default function Footer() {
  return (
    <footer className="min-h-10 bg-red-500/10 ">
      {/* Footer Wrapper */}
      <div className="footer-wrapper mx-auto w-full max-w-7xl">
        <div className="bg-red-500/50 grow mx-auto flex flex-col">
          {/* Brand Logo */}
          <NavLink
            to={NavbarLinks[0].path}
            className="navbar-brand bg-red-500/40 text-center"
            aria-label="Homepage"
          >
            BrandLogo
          </NavLink>
          {/* Footer Links */}
          <ul className="flex gap-14 justify-center">
            {NavbarLinks.map((link) => (
              <NavLink to={link.path}>
                <li>{link.name}</li>
              </NavLink>
            ))}
          </ul>
          {/* Social Links */}
          <div className="bg-red-500/60 mx-auto">
            <ul className="flex gap-14 justify-center">
              {SocialLinks.map((link) => (
                <a href={link.path} className="cursor-pointer">
                  <li>{link.name}</li>
                </a>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
