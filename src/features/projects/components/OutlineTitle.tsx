import StageParallax from '@/components/motion/StageParallax';

export default function OutLineTitle() {
  return (
    <>
      <StageParallax
        x={[0, -1100]}
        className='absolute top-0 whitespace-nowrap text-[16svw] leading-none font-rubik opacity-10'
      >
        LATEST PROJECTS
      </StageParallax>
    </>
  );
}
