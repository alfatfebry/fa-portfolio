import CountUp from '@/components/motion/CountUp';
import AboutSection from '@/features/about/components/AboutSection';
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
    </main>
  );
}
