import AboutSection from '@/features/about/components/AboutSection';
import CtaSection from '@/features/home/components/CtaSection';
import Hero from '@/features/home/components/Hero';
import ProjectsSection from '@/features/projects/components/ProjectsSection';
import ServiceSection from '@/features/services/components/ServiceSection';
import SkillsSection from '@/features/skills/components/SkillsSection';
import { getProjects } from '@/features/projects/queries';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const projects = await getProjects('en');

  return (
    <main>
      <Hero />
      <ServiceSection />
      <AboutSection />
      <ProjectsSection projects={projects} />
      <SkillsSection />
      <CtaSection />
    </main>
  );
}
