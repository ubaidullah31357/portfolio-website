// Class strings shared by several sections.
// 1208px = 1160px of content plus 24px of padding on each side.
export const container = 'mx-auto max-w-[1208px] px-5 md:px-6';

export const sectionHeading =
  'text-[30px] leading-[1.18] font-extrabold tracking-[-0.02em] md:text-[clamp(30px,3.4vw,42px)] md:leading-[1.15]';

const button =
  'flex min-h-[52px] items-center justify-center rounded-[10px] font-bold';

export const primaryButton = `${button} bg-accent text-on-accent hover:text-on-accent md:px-7 md:py-[15px]`;

export const outlineButton = `${button} border-[1.5px] border-[#4c6786]`;

export const textLink = 'font-bold underline underline-offset-[5px]';
