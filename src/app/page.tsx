import AboutSection from '@/features/about/components/AboutSection';
import CtaSection from '@/features/home/components/CtaSection';
import Hero from '@/features/home/components/Hero';
import ProjectsSection from '@/features/projects/components/ProjectsSection';
import ServiceSection from '@/features/services/components/ServiceSection';
import SkillsSection from '@/features/skills/components/SkillsSection';

export default function Home() {
  return (
    <main>
      <Hero />
      <ServiceSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <CtaSection />
    </main>
  );
}
