import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { Language } from '../types';
import { LAYOUT_COPY } from '../i18n/layout';
import type { Poster } from '../i18n/layout';

// Slow enough to read a poster twice.
const SECONDS_PER_POSTER = 7;

// Which part of the photo to keep when it is cropped to a wide strip.
const FOCUS: Record<Poster['id'], string> = {
  rescue: '50% 35%',
  police: '50% 35%',
  family: '50% 30%',
  apk: '50% 20%',
  invest: '50% 45%',
};

/** Posters that move on by themselves. They stop for good once the person touches them. */
export function PosterCarousel({ language, onOpenAlerts, onOpenEmergency }: {
  language: Language;
  onOpenAlerts: () => void;
  onOpenEmergency: () => void;
}) {
  const l = LAYOUT_COPY[language];
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const count = l.posters.length;

  const goTo = (next: number) => {
    const track = trackRef.current;
    if (!track) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: ((next + count) % count) * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => goTo(index + 1), SECONDS_PER_POSTER * 1000);
    return () => window.clearTimeout(timer);
  }, [playing, index]);

  const step = (by: number) => {
    setPlaying(false);
    goTo(index + by);
  };

  const control =
    'h-[50px] min-w-[50px] rounded-full bg-[#FFFFFF] border-2 border-[#18181B] flex items-center justify-center text-[#18181B] cursor-pointer active:scale-[0.97] transition-transform';

  return (
    <section aria-label={l.alertsTitle}>
      <div
        ref={trackRef}
        onPointerDown={() => setPlaying(false)}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="poster-track flex overflow-x-auto snap-x snap-mandatory rounded-[26px] border-2 border-[#18181B]"
      >
        {l.posters.map(({ id, title, text }) => (
          <button
            key={id}
            type="button"
            onClick={id === 'rescue' ? onOpenEmergency : onOpenAlerts}
            onFocus={(e) => e.currentTarget.matches(':focus-visible') && setPlaying(false)}
            className="w-full shrink-0 snap-start flex flex-col bg-[#18181B] text-left cursor-pointer"
          >
            <img
              src={`/posters/${id}.webp`}
              alt=""
              width={1000}
              height={750}
              style={{ objectPosition: FOCUS[id] }}
              className="w-full grow h-[210px] sm:h-[340px] object-cover"
            />
            <span className="block px-4 pt-3 pb-4">
              <span className="block text-[25px] font-extrabold leading-[31px] text-[#FFFFFF] text-balance">{title}</span>
              <span className="block mt-1 text-[20px] font-bold leading-[27px] text-[#F6C344]">{text}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2">
        <button type="button" onClick={() => step(-1)} aria-label={l.posterPrevious} className={control}>
          <ChevronLeft aria-hidden="true" className="w-7 h-7" strokeWidth={2.6} />
        </button>
        <div aria-hidden="true" className="flex items-center gap-1.5">
          {l.posters.map(({ id }, i) => (
            <span key={id} className={`h-3 rounded-full border-2 border-[#18181B] ${i === index ? 'w-7 bg-[#8257E5]' : 'w-3 bg-[#FFFFFF]'}`} />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          className={`${control} px-3 gap-1.5 text-[18px] font-bold`}
        >
          {playing ? <Pause aria-hidden="true" className="w-6 h-6 shrink-0" strokeWidth={2.5} /> : <Play aria-hidden="true" className="w-6 h-6 shrink-0" strokeWidth={2.5} />}
          {playing ? l.posterPause : l.posterPlay}
        </button>
        <button type="button" onClick={() => step(1)} aria-label={l.posterNext} className={control}>
          <ChevronRight aria-hidden="true" className="w-7 h-7" strokeWidth={2.6} />
        </button>
      </div>
    </section>
  );
}
