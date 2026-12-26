const LINKS = [
  { label: "GitHub", href: "https://github.com/suhaibk9/GoodReads_FE" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/suhaibk9/" },
];

const Footer = () => (
  <footer className="border-t border-base-300">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-6 sm:px-6">
      <p>Book Nest, a demo by Suhaib Khan</p>
      <div className="flex gap-6">
        {LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="link-hover link py-2 text-primary"
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
