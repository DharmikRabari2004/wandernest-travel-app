import { Link, useLocation } from "react-router-dom";
import { ReactNode } from "react";

interface NavLinkProps {
  href: string;
  icon: ReactNode;
  children: ReactNode;
}

export const NavLink = ({ href, icon, children }: NavLinkProps) => {
  const location = useLocation();
  const active = location.pathname === href;

  return (
    <Link
      to={href}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-colors ${
        active ? "bg-white/15 text-white font-medium" : "text-nav-foreground/70 hover:text-white hover:bg-white/10"
      }`}
    >
      {icon}
      {children}
    </Link>
  );
};
