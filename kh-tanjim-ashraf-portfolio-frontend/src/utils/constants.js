import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { faStickyNote } from "@fortawesome/free-solid-svg-icons";
import { faFolder } from "@fortawesome/free-solid-svg-icons";

import { faStar } from "@fortawesome/free-solid-svg-icons";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";
import { faTags } from "@fortawesome/free-solid-svg-icons";
import { faComment } from "@fortawesome/free-solid-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faUser } from "@fortawesome/free-solid-svg-icons";

export const NavbarLinks = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
  { name: "Blog", path: "/blogs" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export const SocialLinks = [
  { name: "Facebook", path: "#facebook" },
  { name: "LinkedIn", path: "#linkedin" },
  { name: "HashNode", path: "#hashnode" },
];

export const DashboardSidebarLinks = [
  { name: "Overview", path: "/dashboard", icon: faHouse },
  { name: "Posts", path: "/dashboard/posts", icon: faStickyNote },
  { name: "Projects", path: "/dashboard/projects", icon: faFolder },
  { name: "Skills", path: "/dashboard/skills", icon: faStar },
  { name: "Experience", path: "/dashboard/experiences", icon: faBriefcase },
  { name: "Taxonomy", path: "/dashboard/taxonomy", icon: faTags },
  {
    name: "Comments",
    path: "/dashboard/comment/moderation-queue",
    icon: faStickyNote,
    faComment,
  },

  { name: "Messages", path: "/dashboard/contact-inbox", icon: faEnvelope },
  { name: "Profile", path: "/dashboard/profile", icon: faUser },
];
