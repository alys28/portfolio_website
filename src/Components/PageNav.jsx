import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  [
    "text-sm transition-colors hover:text-ink",
    isActive ? "text-ink" : "text-muted",
  ].join(" ");

const PageNav = () => {
  return (
    <nav className="flex shrink-0 items-center gap-5 pt-2">
      <NavLink to="/" end className={linkClass}>
        Home
      </NavLink>
      <NavLink to="/blog" className={linkClass}>
        Blog
      </NavLink>
    </nav>
  );
};

export default PageNav;
