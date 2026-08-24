const Footer = () => {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-content px-6 py-8 text-xs text-muted">
        <p>© {new Date().getFullYear()} Aly Shariff</p>
      </div>
    </footer>
  );
};

export default Footer;
