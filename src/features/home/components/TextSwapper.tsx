'use client';

import { useEffect, useRef, useState } from 'react';

interface Props {
  words: string[];
  hold?: number;
  speed?: number;
}

export default function TextSwapper({ words, hold = 800, speed = 600 }: Props) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const measureRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const measure = measureRefs.current[activeIndex];
    if (!wrapper || !measure) return;

    let timer: ReturnType<typeof setTimeout>;

    if (isOpen) {
      wrapper.style.width = `${measure.offsetWidth}px`;
      timer = setTimeout(() => setIsOpen(false), speed + hold);
    } else {
      wrapper.style.width = '0px';
      timer = setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % words.length);
        setIsOpen(true);
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [isOpen, activeIndex, words.length, hold, speed]);

  return (
    <span className='relative inline-block align-bottom'>
      {words.map((word, i) => (
        <span
          key={word}
          ref={(el) => {
            measureRefs.current[i] = el;
          }}
          aria-hidden='true'
          className='pointer-events-none invisible absolute left-0 top-0 whitespace-nowrap'
        >
          {word}
        </span>
      ))}
      <span
        ref={wrapperRef}
        className='inline-block w-0 overflow-hidden whitespace-nowrap align-bottom transition-[width] ease-in-out bg-linear-to-r from-green-300 to-scene-bottom bg-clip-text text-transparent'
        style={{ transitionDuration: `${speed}ms` }}
      >
        {words[activeIndex]}
      </span>
    </span>
  );
}
