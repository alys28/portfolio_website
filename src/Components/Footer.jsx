import { profile } from "../data/content";

const Footer = () => {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-3 px-6 py-8 text-xs text-muted">
        <p>© {new Date().getFullYear()} Aly Shariff</p>
        <div className="flex gap-4">
          <a className="hover:text-ink" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a
            className="hover:text-ink"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="hover:text-ink"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="hover:text-ink"
            href={profile.scholar}
            target="_blank"
            rel="noreferrer"
          >
            Google Scholar
          </a>
          <a
            className="hover:text-ink"
            href={profile.x}
            target="_blank"
            rel="noreferrer"
          >
            X
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
