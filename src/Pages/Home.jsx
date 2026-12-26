import { HeroSection } from '../components/UI/Hero-Section';
import { Services } from './Services';
import { Projects } from './Projects';
import { Experience } from './Experience';
import { About } from './About';
import { Contact } from './Contact';

export const Home = () => {
  return (
    <main>
      <HeroSection />
      <Services />
      <Projects />
      <Experience />
      <About />
      <Contact />
    </main>
  );
};
