import { profile } from "../data/content";

const links = [
  { label: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Google Scholar", href: profile.scholar },
  { label: "X", href: profile.x },
];

const ContactLinks = () => (
  <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
    {links.map(({ label, href }) => (
      <a
        key={label}
        href={href}
        {...(href.startsWith("mailto:")
          ? {}
          : { target: "_blank", rel: "noreferrer" })}
        className="underline decoration-rule underline-offset-4 hover:decoration-ink"
      >
        {label}
      </a>
    ))}
  </div>
);

export default ContactLinks;
