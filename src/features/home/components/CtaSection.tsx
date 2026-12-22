import Button from '@/components/ui/Button';

export default function CtaSection() {
  return (
    <section className='CtaSection relative overflow-hidden bg-scene-top text-white'>
      <div
        aria-hidden='true'
        className='pointer-events-none absolute bottom-0 left-1/2 h-[55%] w-[min(90%,52rem)] -translate-x-1/2 rounded-t-full bg-accent/15'
      />
      <div className='relative mx-auto max-w-6xl px-6 py-20 md:py-28'>
        <h2 className='max-w-xl text-4xl font-semibold leading-tight md:text-6xl'>
          Let&apos;s talk about
          <br />
          the next big thing
        </h2>

        <div className='mt-12 grid gap-4 sm:grid-cols-2 md:mt-16'>
          <Button
            href='/contact'
            variant='primary'
            className='rounded-full py-8 text-lg uppercase text-center'
          >
            Write a message
          </Button>
          <Button
            href='/contact'
            variant='secondary'
            className='rounded-full py-8 text-lg uppercase text-centers'
          >
            Discuss project
          </Button>
        </div>
      </div>
    </section>
  );
}
