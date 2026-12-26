const links = [
  { href: 'https://www.linkedin.com/in/ubaid-ullah-swati/', label: 'LinkedIn' },
  { href: 'https://github.com/ubaidullah31357', label: 'GitHub' },
  { href: 'https://www.fiverr.com/ubaidullah295', label: 'Fiverr' },
];

export const Footer = () => {
  return (
    <footer className="mx-auto flex max-w-[1208px] flex-col-reverse items-center gap-1.5 px-5 pt-5 pb-8 text-[16px] md:flex-row md:justify-between md:gap-8 md:px-6 md:py-7">
      <p className="text-muted">© 2026 Ubaid Ullah, Swat, Pakistan</p>
      <ul className="flex gap-7 font-semibold">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="-mx-1 block px-1 py-2.5"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
};
