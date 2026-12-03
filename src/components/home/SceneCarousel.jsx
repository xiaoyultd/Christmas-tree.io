import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { APPLICATION_SCENES } from '@/components/home/applicationScenes';

const INTERVAL_MS = 6500;

function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduce(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return reduce;
}

export default function SceneCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduceMotion = usePrefersReducedMotion();
  const count = APPLICATION_SCENES.length;
  const scene = APPLICATION_SCENES[index];
  const holding = paused || hovering || focused || reduceMotion;

  useEffect(() => {
    if (holding) return undefined;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [holding, count]);

  const go = (next) => {
    setIndex((next + count) % count);
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(index - 1);
    }
  };

  return (
    <section
      className="mt-8"
      aria-roledescription="carousel"
      aria-label="Settings where buyers place Christmas trees"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={onKeyDown}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-[#efe8dc]">
        {APPLICATION_SCENES.map((item, itemIndex) => (
          <img
            key={item.id}
            src={item.src}
            alt={item.alt}
            className={`absolute inset-0 h-full w-full object-contain motion-reduce:transition-none transition-opacity duration-700 ${itemIndex === index ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden={itemIndex !== index}
          />
        ))}
      </div>
      <div className="mt-4 flex flex-col gap-1 font-inter sm:flex-row sm:items-baseline sm:justify-between">
        <p className="font-semibold text-navy">{scene.label}</p>
        <p className="text-sm leading-6 text-navy/60 sm:max-w-xl sm:text-right">{scene.note}</p>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => go(index - 1)} className="inline-flex items-center gap-1 rounded-md border border-navy/15 px-3 py-2 text-sm font-semibold text-navy hover:border-gold hover:text-gold" aria-label="Previous setting">
          <ChevronLeft className="h-4 w-4" /> Previous
        </button>
        <button type="button" onClick={() => go(index + 1)} className="inline-flex items-center gap-1 rounded-md border border-navy/15 px-3 py-2 text-sm font-semibold text-navy hover:border-gold hover:text-gold" aria-label="Next setting">
          Next <ChevronRight className="h-4 w-4" />
        </button>
        {reduceMotion ? (
          <span className="px-1 text-sm text-navy/60">Autoplay is off</span>
        ) : (
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className="inline-flex items-center gap-1 rounded-md border border-navy/15 px-3 py-2 text-sm font-semibold text-navy hover:border-gold hover:text-gold"
            aria-pressed={paused}
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            {paused ? 'Play' : 'Pause'}
          </button>
        )}
        <span className="ml-auto text-xs font-semibold tracking-wide text-navy/50">{index + 1} / {count}</span>
      </div>
      <div className="mt-2 flex flex-wrap" role="group" aria-label="Choose a setting">
        {APPLICATION_SCENES.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            onClick={() => go(itemIndex)}
            className="flex h-11 w-8 items-center justify-center"
            aria-label={`Show ${item.label}`}
            aria-current={itemIndex === index ? 'true' : undefined}
          >
            <span className={`block rounded-full ${itemIndex === index ? 'h-2.5 w-6 bg-navy' : 'h-2.5 w-2.5 bg-navy/30'}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
