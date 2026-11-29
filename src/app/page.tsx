import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Businesses } from '@/components/sections/Businesses';
import { Collaborations } from '@/components/sections/Collaborations';
import { GitHub } from '@/components/sections/GitHub';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { SiteNav } from '@/components/navigation/SiteNav';
import { CustomCursor } from '@/components/interactions/CustomCursor';
import { LinkClickSound } from '@/components/interactions/LinkClickSound';
import { ScrollExperience } from '@/components/interactions/ScrollExperience';
import { WorkspaceLayer } from '@/components/scene/WorkspaceLayer';

// WebGL is client-only and code-split. Text content is server-rendered and
// readable before the scene bundle arrives.

export default function Home() {
  return (
    <>
      <WorkspaceLayer />
      <ScrollExperience />
      <CustomCursor />
      <LinkClickSound />
      <SiteNav />
      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Businesses />
        <Collaborations />
        <GitHub />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
