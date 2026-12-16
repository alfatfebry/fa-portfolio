import ScrollStage from '@/components/motion/ScrollStage';
import ProjectsStage from './ProjectsStage';
import Landscape from './Landscape';
import OutLineTitle from './OutlineTitle';

export default function ProjectsSection() {
  return (
    <section className='project-section bg-linear-to-b from-[#02578c] to-[#60735A] text-white'>
      <ScrollStage height='1400vh' className='mx-auto'>
        <OutLineTitle />
        <Landscape />
        <ProjectsStage />
      </ScrollStage>
    </section>
  );
}
