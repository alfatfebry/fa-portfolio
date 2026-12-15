import ScrollStage from '@/components/motion/ScrollStage';
import ProjectsStage from './ProjectsStage';
import Landscape from './Landscape';

export default function ProjectsSection() {
  return (
    <section className='project-section bg-linear-to-b from-[#02578c] to-[#60735A] text-white'>
      <ScrollStage height='400vh' className='mx-auto'>
        <Landscape />
        <ProjectsStage />
      </ScrollStage>
    </section>
  );
}
