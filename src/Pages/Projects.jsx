import projectsData from '../api/projectsData.json';
import {
  container,
  primaryButton,
  sectionHeading,
  textLink,
} from '../components/UI/classNames';

const getProjects = (...ids) =>
  ids.map((id) => projectsData.find((project) => project.projectID === id));

const clientSites = getProjects(3, 4);
const [famTrack] = getProjects(8);
const moreProjects = getProjects(6, 5, 1);

const ClientSite = ({ project }) => (
  <article className="flex flex-col gap-2 md:gap-3">
    <img
      src={project.projectThumbnail}
      alt={project.thumbnailAlt}
      width="1372"
      height="857"
      loading="lazy"
      className="mb-2 aspect-[8/5] w-full rounded-[12px] object-cover md:mb-2.5 md:rounded-[14px]"
    />
    <h3 className="text-[22px] leading-[1.3] font-bold lg:text-[25px]">
      {project.shortName}
    </h3>
    <p className="text-muted">{project.shortDescription}</p>
    <a
      href={project.liveDemoURL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${textLink} self-start py-2.5 text-accent md:py-[8.5px]`}
    >
      Visit {new URL(project.liveDemoURL).hostname}
    </a>
  </article>
);

// On small screens the text wrapper is `display: contents`, so the phone
// screenshot can sit between the intro and the feature list.
const FamTrack = () => (
  <article
    id="famtrack"
    className="flex flex-col gap-5 bg-panel px-5 py-[60px] md:mx-6 md:mt-[68px] md:flex-row md:items-center md:gap-10 md:rounded-[20px] md:p-[clamp(24px,4vw,48px)]"
  >
    <div className="contents md:flex md:min-w-0 md:flex-[1_1_400px] md:flex-col md:gap-3.5">
      <h2 className="text-[30px] leading-[1.18] font-extrabold tracking-[-0.02em] text-balance md:text-[clamp(26px,2.8vw,34px)] md:leading-[1.2] md:tracking-[-0.01em]">
        {famTrack.shortName}
      </h2>
      <p className="text-[18px] text-muted lg:text-[19px]">
        {famTrack.shortDescription}
      </p>
      <ul className="order-2 flex list-disc flex-col gap-2 pl-5 text-muted md:my-1">
        {famTrack.features.map((feature) => (
          <li key={feature.label}>
            <strong className="text-ink">{feature.label}:</strong>{' '}
            {feature.text}
          </li>
        ))}
      </ul>
      <p className="order-2 text-muted">{famTrack.role}</p>
      <p className="order-2 text-[15px] font-semibold">
        {famTrack.techUsed.coreTech}, {famTrack.techUsed.otherTech}
      </p>
      <div className="order-2 flex flex-col gap-2.5 md:mt-2.5 md:items-start md:gap-3.5">
        <a
          href={famTrack.downloadURL}
          target="_blank"
          rel="noopener noreferrer"
          className={primaryButton}
        >
          Get the Android app
        </a>
        <p className="text-center text-[15px] text-muted md:text-left">
          <span className="md:hidden">{famTrack.downloadNoteShort}</span>
          <span className="hidden md:inline">{famTrack.downloadNote}</span>
        </p>
      </div>
    </div>
    <div className="order-1 flex justify-center md:min-w-0 md:flex-[1_1_300px]">
      <img
        src={famTrack.projectThumbnail}
        alt={famTrack.thumbnailAlt}
        width="738"
        height="1600"
        loading="lazy"
        className="h-auto w-[250px] rounded-[30px] border-6 border-[#06121f] md:w-full md:max-w-[290px] md:rounded-[32px]"
      />
    </div>
  </article>
);

const MoreProjects = () => (
  <section
    className={`${container} grid gap-5 py-[60px] md:gap-8 md:pt-0 md:pb-24 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16`}
  >
    <h2 className="text-[30px] leading-[1.18] font-extrabold tracking-[-0.02em] md:text-[28px] md:leading-[1.2] md:tracking-[-0.01em]">
      More projects
    </h2>
    <ul className="border-b border-line">
      {moreProjects.map((project) => (
        <li
          key={project.projectID}
          className="flex flex-col items-start border-t border-line pt-4 pb-2 md:flex-row md:items-center md:justify-between md:gap-6 md:py-5"
        >
          <div>
            <h3 className="text-[18px] font-bold md:text-[19px]">
              {project.shortName}
            </h3>
            <p className="text-muted">{project.shortDescription}</p>
          </div>
          <a
            href={project.liveDemoURL || project.sourceCodeURL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.liveDemoURL ? 'View live site' : 'View code'}: ${project.shortName}`}
            className={`${textLink} shrink-0 py-2.5 md:py-[8.5px]`}
          >
            {project.liveDemoURL ? 'View live site' : 'View code'}
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export const Projects = () => {
  return (
    <>
      <section id="work" className="mx-auto max-w-[1208px] md:py-24">
        <div className="flex flex-col gap-7 px-5 py-[60px] md:gap-11 md:px-6 md:py-0">
          <h2 className={sectionHeading}>Client websites, live now</h2>
          <div className="grid gap-7 md:grid-cols-2 md:gap-8">
            {clientSites.map((project) => (
              <ClientSite key={project.projectID} project={project} />
            ))}
          </div>
        </div>
        <FamTrack />
      </section>
      <MoreProjects />
    </>
  );
};
