import { NavLink } from "react-router-dom";
import { DashboardSidebarLinks } from "../../../../utils/constants";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import BrandLogo from "../../../../assets/brand-logo.png";

export default function Sidebar() {
  return (
    <div className="w-64 shrink-0 min-h-screen flex flex-col justify-center">
      <div className="flex flex-col gap-2 h-[95%] rounded-4xl ml-8 shadow-2xl shadow-amber-600/70 border border-slate-400/20">
        {/* Brand Logo & Name */}
        <div className="border-b border-slate-400/30 px-6 py-4">
          <NavLink
            to={DashboardSidebarLinks[0].path}
            className="flex gap-2 items-center"
          >
            <img
              src={BrandLogo}
              alt="brand-logo"
              className="rounded-lg w-8 h-8"
            />
            <div>
              <p className="text-sm font-medium">Tanjim Ashraf</p>
              <p className="text-xs text-slate-600/70">Software Engineer</p>
            </div>
          </NavLink>
        </div>
        {/* Nav Links */}
        <ul className="flex flex-col px-2 py-4 grow">
          {DashboardSidebarLinks.map((link, index) => (
            <NavLink key={index} to={link.path}>
              <li className="px-2 py-4 rounded-xl text-sm text-slate-700 hover:text-slate-800 hover:bg-amber-600/20 transition duration-150 ease-in-out flex items-center gap-2">
                {/* <FontAwesomeIcon icon={faCoffee} color="#C2410C" /> */}
                <FontAwesomeIcon icon={link?.icon} color="#C2410C" />
                {link.name}
              </li>
            </NavLink>
          ))}
        </ul>
        <p className="text-sm px-6 py-4 border-t border-slate-400/30 flex items-center gap-2">
          <FontAwesomeIcon icon={faArrowRightFromBracket} color="#C2410C" />
          Logout
        </p>
      </div>
    </div>
  );
}
