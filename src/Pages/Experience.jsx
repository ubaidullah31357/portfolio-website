import {
  container,
  sectionHeading,
  textLink,
} from '../components/UI/classNames';

// The vertical padding enlarges the tap area without moving the text.
const ProjectLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`${textLink} py-[11px]`}
  >
    {children}
  </a>
);

const Job = ({ title, company, dates, children }) => (
  <article className="grid gap-2.5 border-t border-[#3a5678] pt-[22px] md:grid-cols-[220px_minmax(0,1fr)] md:gap-10 md:py-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
    <div>
      <h3 className="text-[21px] leading-[1.3] font-bold lg:text-[23px]">
        {title}
      </h3>
      <p className="mt-2.5 font-semibold md:mt-1">{company}</p>
      <p className="text-muted md:mt-0.5">{dates}</p>
    </div>
    <div className="flex flex-col gap-2.5 text-muted md:gap-3">{children}</div>
  </article>
);

export const Experience = () => {
  return (
    <section id="experience" className="bg-panel">
      <div
        className={`${container} flex flex-col gap-7 py-[60px] md:gap-10 md:pt-[88px] md:pb-14`}
      >
        <h2 className={sectionHeading}>Experience</h2>
        <div className="flex flex-col gap-7 md:gap-0">
          <Job
            title="MERN stack and WordPress intern"
            company="QuantumVerse"
            dates="July 2026 to present"
          >
            <p>
              Built{' '}
              <ProjectLink href="https://wonfast.co.uk/">WonFast</ProjectLink>,
              a WooCommerce store with custom product layouts and an on-site
              cart.
            </p>
            <p>
              Built the{' '}
              <ProjectLink href="https://gmkwelfare.org/">
                GMK Welfare Organization
              </ProjectLink>{' '}
              website, with disability support requests and volunteer
              registration.
            </p>
          </Job>
          <Job
            title="Full stack web developer"
            company="Project-based"
            dates="2024 to 2026"
          >
            <p>
              Built responsive web apps with Next.js, TypeScript, Tailwind CSS
              and Express.js.
            </p>
            <p>
              Developed reusable interface components, connected APIs and
              improved performance.
            </p>
          </Job>
        </div>
      </div>
    </section>
  );
};
