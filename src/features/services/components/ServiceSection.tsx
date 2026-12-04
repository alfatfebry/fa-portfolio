import ServiceAccordion from './ServiceAccordion';
import Image from 'next/image';
import MountHeight from '@/assets/images/mount/mountain-height.png';
import MountWide from '@/assets/images/mount/mountain-wide.png';
import Marquee from '@/features/home/components/Marquee';
import Parallax from '@/components/motion/Parallax';
import ScrollStage from '@/components/motion/ScrollStage';
import Cloud from '@/features/home/components/CLoud';

export default function ServiceSection() {
  return (
    <ScrollStage height='300vh'>
      <section className='relative service-section z-0 bg-[#084e7b] text-white'>
        {/* Cloud Component */}
        <Cloud top='50%' size={1} duration={100} delay={-20} opacity={0.9} />
        <Cloud top='55%' size={1.4} duration={120} delay={-70} opacity={0.8} />
        <Cloud top='78%' size={0.8} duration={65} delay={-40} opacity={0.7} />

        <div className='mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:py-28'>
          <div>
            <h2 className='text-4xl font-semibold md:text-5xl'>
              Solution
              <br />
              we provide.
            </h2>
            <p className='mt-4 max-w-sm text-white/70'>
              The combination of my passion for design, code &amp; interaction
              web design world.
            </p>
          </div>

          <ServiceAccordion />
        </div>

        <div className='absolute w-full bottom-0 left-0 opacity-30'>
          <Parallax scale={[1, 0.6]}>
            <Image
              src={MountHeight}
              width={600}
              height={468}
              alt=''
              className='absolute bottom-0 left-0'
            />
          </Parallax>
          <Parallax scale={[1, 0.8]}>
            <Image
              src={MountWide}
              width={713}
              height={341}
              alt=''
              className='absolute right-0 bottom-0'
            />
          </Parallax>
        </div>

        <Parallax y={[320, -0]} range={[0, 0.4]}>
          <Marquee />
        </Parallax>
      </section>
    </ScrollStage>
  );
}
