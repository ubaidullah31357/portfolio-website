import { container, sectionHeading } from '../components/UI/classNames';

const services = [
  {
    title: 'WordPress sites and stores',
    description:
      'Business websites and WooCommerce shops with custom layouts that you can update yourself.',
    tech: 'WordPress, WooCommerce, Elementor',
  },
  {
    title: 'Custom web apps',
    description:
      'Dashboards, content systems and user accounts, built around how your business works.',
    tech: 'Next.js, TypeScript, Express.js, MySQL',
  },
  {
    title: 'Mobile apps',
    description:
      'Cross-platform apps with simple screens that people can use from the first try.',
    tech: 'React Native, Expo, Flutter',
  },
];

export const Services = () => {
  return (
    <section id="services" className="bg-panel">
      <div
        className={`${container} flex flex-col gap-7 py-[60px] md:gap-11 md:py-[88px]`}
      >
        <h2 className={sectionHeading}>What I can build for you</h2>
        <div className="grid gap-7 md:grid-cols-3 lg:gap-10">
          {services.map((service) => (
            <div
              key={service.title}
              className="flex flex-col gap-1.5 border-t-2 border-accent pt-[18px] md:gap-2.5 md:pt-[22px]"
            >
              <h3 className="text-[21px] leading-[1.3] font-bold lg:text-[23px]">
                {service.title}
              </h3>
              <p className="text-muted">{service.description}</p>
              <p className="mt-1 text-[15px] font-semibold md:mt-1.5">
                {service.tech}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
