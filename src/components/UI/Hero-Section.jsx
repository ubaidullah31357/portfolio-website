import { container, outlineButton, primaryButton } from './classNames';

export const HeroSection = () => {
  return (
    <section
      className={`${container} grid gap-8 pt-7 pb-14 md:grid-cols-[minmax(0,1fr)_280px] md:items-center md:gap-10 md:pt-14 md:pb-24 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14`}
    >
      <div className="flex flex-col gap-5 md:gap-6">
        <h1 className="text-[39px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance md:text-[clamp(38px,5vw,62px)] md:leading-[1.08]">
          Clean, fast websites and mobile apps for small businesses
        </h1>
        <p className="text-[18px] text-muted md:max-w-[520px] md:text-[20px] md:leading-[1.55]">
          I'm Ubaid, a full stack and WordPress developer in Swat, Pakistan. I
          build online stores, business websites and Android apps.
        </p>
        <div className="grid grid-cols-2 gap-3 md:mt-2 md:flex md:flex-wrap md:gap-3.5">
          <a href="#contact" className={primaryButton}>
            Hire me
          </a>
          <a
            href="#work"
            className={`${outlineButton} md:px-[26px] md:py-[13.5px]`}
          >
            See my work
          </a>
        </div>
      </div>
      <img
        src="/Images/portrait.jpg"
        alt="Ubaid Ullah in a charcoal suit, arms crossed"
        width="776"
        height="970"
        fetchPriority="high"
        className="aspect-square w-full max-w-[480px] rounded-[18px] object-cover object-[50%_14%] md:aspect-[4/5] md:rounded-[20px] md:object-center"
      />
    </section>
  );
};
