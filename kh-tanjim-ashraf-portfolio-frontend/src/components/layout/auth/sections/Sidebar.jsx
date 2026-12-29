import { NavLink } from "react-router-dom";
import { DashboardSidebarLinks } from "../../../../utils/constants";

export default function Sidebar() {
  return (
    <div className="w-64 shrink-0 min-h-screen bg-red-500/20 flex flex-col gap-2">
      {/* Brand Logo */}
      <div className="border-b border-slate-400/30 px-3 py-4">
        <NavLink to={DashboardSidebarLinks[0].path}>
          <span>Brand Logo</span>
        </NavLink>
      </div>
      {/* Nav Links */}
      <ul className="flex flex-col gap-4 px-3 py-4 grow">
        {DashboardSidebarLinks.map((link, index) => (
          <NavLink key={index} to={link.path}>
            <li className="text-sm text-slate-700 hover:text-slate-800 transition duration-150 ease-in-out">
              {link.name}
            </li>
          </NavLink>
        ))}
      </ul>
      <p className="text-sm px-3 py-4 border-t border-slate-400/30">Logout</p>
    </div>
  );
}
