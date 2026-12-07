import CountUp from '@/components/motion/CountUp';
import { aboutIntro, stats } from '../data';

export default function AboutSection() {
  return (
    <section className='bg-linear-to-b from-[#084e7b] to-[#02588d] text-white'>
      <div className='mx-auto max-w-6xl px-6 py-20 md:py-28'>
        <div className='grid gap-8 md:grid-cols-[1fr_2fr] md:gap-12'>
          <h2 className='text-5xl font-rubik md:text-8xl bg-linear-to-b from-accent to-[#ffffff] bg-clip-text text-transparent'>
            About <span className='md:block'>Me</span>
          </h2>

          <div>
            <p className='text-xl font-mono font-extrabold leading-relaxed text-white/80 md:text-3xl'>
              {aboutIntro}
            </p>

            <dl className='mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3'>
              {stats.map((stat) => (
                <div key={stat.id}>
                  <dd className='bg-linear-to-b from-accent to-[#ffffff] bg-clip-text text-6xl font-rubik text-transparent'>
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  </dd>
                  <dt className='mt-1 text-white/70 font-mono'>{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
