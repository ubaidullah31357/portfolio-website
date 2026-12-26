import { useEffect, useRef, useState } from 'react';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        menuButton.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <header
      id="top"
      className="mx-auto max-w-[1208px] md:flex md:items-center md:justify-between md:gap-8 md:px-6 md:py-5"
    >
      <div className="flex items-center justify-between px-5 py-2.5 md:p-0">
        <a href="#top" className="py-2 text-[20px] font-extrabold">
          Ubaid Ullah
        </a>
        <button
          ref={menuButton}
          type="button"
          aria-controls="main-menu"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          className="-mr-3 flex size-12 items-center justify-center md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 26 26"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path
              d={
                isOpen
                  ? 'M5 5 L21 21 M21 5 L5 21'
                  : 'M3 7 H23 M3 13 H23 M3 19 H23'
              }
            />
          </svg>
        </button>
      </div>
      <nav
        id="main-menu"
        aria-label="Main"
        className={`${isOpen ? 'block' : 'hidden'} px-5 pb-4 md:block md:p-0`}
      >
        <ul className="md:flex md:items-center md:gap-[clamp(12px,2.2vw,28px)]">
          {links.map((link) => (
            <li key={link.href} className="border-t border-line md:border-t-0">
              <a
                href={link.href}
                className="block py-[13px] md:-mx-1 md:px-1 text-[19px] font-bold md:py-2.5 md:text-[clamp(15px,1.3vw,16px)] md:font-semibold"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
