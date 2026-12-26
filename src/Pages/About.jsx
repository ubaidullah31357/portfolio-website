import {
  container,
  outlineButton,
  sectionHeading,
} from '../components/UI/classNames';

export const About = () => {
  return (
    <section
      id="about"
      className={`${container} flex flex-col gap-4 py-[60px] md:gap-10 md:py-24 lg:flex-row lg:gap-[72px]`}
    >
      {/* `contents` lets the resume button drop below the facts on small screens. */}
      <div className="contents md:flex md:min-w-0 md:flex-col md:gap-[18px] lg:flex-[1_1_480px]">
        <h2 className={sectionHeading}>About me</h2>
        <p className="text-[18px] text-muted md:text-[19px]">
          I'm a final-year Computer Science student with a 3.98 out of 4 CGPA,
          and I've been building web projects since 2024.
        </p>
        <p className="text-[18px] text-muted md:text-[19px]">
          I care about clear layouts, code that is easy to maintain, and keeping
          you informed while I work.
        </p>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={`${outlineButton} order-1 mt-2 md:mt-0 md:min-h-0 md:self-start md:rounded-none md:border-0 md:py-[8.5px] md:underline md:underline-offset-[5px]`}
        >
          Download my resume (PDF)
        </a>
      </div>
      <dl className="mt-2 flex flex-col gap-4 md:mt-0 md:min-w-0 md:gap-5 lg:flex-[1_1_320px]">
        <div>
          <dt className="font-bold">Education</dt>
          <dd className="mt-0.5 text-muted">
            Bachelor of Computer Science, Govt. Degree College Saidu Sharif,
            2023 to 2027
          </dd>
        </div>
        <div>
          <dt className="font-bold">Certificates</dt>
          <dd className="mt-0.5 text-muted">
            WordPress Developer, USAID Digital Skills, 2024
            <br />
            Certificate of Participation, JMC Level Exhibition 2026
          </dd>
        </div>
        <div>
          <dt className="font-bold">Languages</dt>
          <dd className="mt-0.5 text-muted">Urdu and English</dd>
        </div>
      </dl>
    </section>
  );
};
