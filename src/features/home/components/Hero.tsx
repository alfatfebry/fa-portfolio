import Link from 'next/link';
import Stars from './Stars';
import Cloud from './CLoud';
import Planets from './Planets';
import TextSwapper from './TextSwapper';
import Parallax from '@/components/motion/Parallax';
import Button from '@/components/ui/Button';
import HeroMarquee from './HeroMarquee';

export default function Hero() {
  return (
    <section className='hero-section h-lvh z-10 relative overflow-hidden bg-linear-to-b from-scene-top to-scene-bottom'>
      {/* Stars Component */}
      <Stars />
      {/* Planet Component */}
      <Planets />

      <Parallax>
        <div className='relative mx-auto max-w-6xl px-6 py-24 md:py-40 font-extrabold'>
          <h2 className='flex flex-col gap-4 leading-tight text-white tracking-tight'>
            <span className='block text-5xl md:text-2xl'>Hello there</span>
            <span className='block text-5xl md:text-5xl'>i am Febry</span>
            <span className='md:text-8xl font-rubik font-normal'>
              i <TextSwapper words={['front-end', 'webside', 'UI', 'UX']} /> dev
            </span>
          </h2>
          <div className='mt-6 text-white text-3xl'>
            The combination of my passion for web design
          </div>
          <Button variant='primary' href='/contact'>
            Get in touch
          </Button>
        </div>
      </Parallax>
      <HeroMarquee />
    </section>
  );
}
