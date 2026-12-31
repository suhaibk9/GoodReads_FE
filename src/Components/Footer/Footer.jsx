const LINKS = [
  { label: "GitHub", href: "https://github.com/suhaibk9/GoodReads_FE" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/suhaibk9/" },
];

const Footer = () => (
  <footer className="bg-base-200">
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-(--gutter) py-6">
      <p>Book Nest, a demo by Suhaib Khan</p>
      <div className="flex gap-6">
        {LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
