import { NavLink, Link } from "react-router-dom";

const linkClass = ({ isActive }) =>
  [
    "text-sm transition-colors hover:text-ink",
    isActive ? "text-ink" : "text-muted",
  ].join(" ");

const NavBar = () => {
  return (
    <header className="sticky top-0 z-20 border-b border-rule bg-paper/85 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4">
        <Link to="/" className="text-sm font-medium tracking-tight">
          Aly Shariff
        </Link>
        <nav className="flex items-center gap-5">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/blog" className={linkClass}>
            Blog
          </NavLink>
          <a
            href="https://github.com/alys28"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted transition-colors hover:text-ink"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
