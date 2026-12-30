import { useEffect, useState } from 'react';
import { Info } from 'lucide-react';
import { cn } from 'cn';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import tmdbService from '../../services/tmdbService';
import { MovieActionBar } from './MovieActions';
import MovieMeta from './MovieMeta';

const ROTATE_MS = 8000;
const frame = 'relative h-[75vh] max-h-[85vh] min-h-[520px] w-full overflow-hidden';

const Hero = ({ movies, loading, onSelect }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = movies.filter((movie) => movie.backdrop_path).slice(0, 6);
  const count = slides.length;

  useEffect(() => {
    if (paused || count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), ROTATE_MS);
    return () => clearTimeout(timer);
  }, [index, paused, count]);

  if (loading) return <Skeleton className={cn(frame, 'rounded-none bg-white/[0.04]')} />;
  if (count === 0) return <div className="h-20" />;

  const movie = slides[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className={frame}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((slide, i) => (
        <picture
          key={slide.id}
          className={cn('absolute inset-0 transition-opacity duration-1000', i === index ? 'opacity-100' : 'opacity-0')}
        >
          <source media="(min-width: 768px)" srcSet={tmdbService.getBackdropUrl(slide.backdrop_path)} />
          <img
            src={tmdbService.getImageUrl(slide.poster_path || slide.backdrop_path, 'w780')}
            alt=""
            className="size-full object-cover object-top"
          />
        </picture>
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent md:via-black/10" />

      <div className="page-x absolute inset-x-0 bottom-0 flex flex-col gap-8 pb-10 lg:flex-row lg:items-end lg:justify-between lg:pb-16">
        <div key={movie.id} className="max-w-2xl animate-in duration-700 fade-in slide-in-from-bottom-3">
          <h1 className="line-clamp-3 pb-2 text-4xl leading-[1.1] font-extrabold tracking-tight text-balance drop-shadow-2xl md:text-6xl md:leading-[1.1]">
            {movie.title}
          </h1>
          <MovieMeta movie={movie} className="mt-2 text-sm font-semibold text-white/80" />
          <p className="mt-3 mb-6 line-clamp-3 max-w-xl text-sm leading-relaxed text-white/75 md:text-[15px]">
            {movie.overview}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <MovieActionBar movie={movie} />
            <Button
              variant="outline"
              onClick={() => onSelect(movie)}
              className="h-12 rounded-full bg-popover/60 px-6 text-[15px] has-[>svg]:px-6 font-semibold backdrop-blur-md"
            >
              <Info /> See more
            </Button>
          </div>
        </div>

        <div className="flex shrink-0 gap-1">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${slide.title}`}
              aria-current={i === index}
              className="group/dot flex h-6 items-center px-0.5"
            >
              <span
                className={cn(
                  'h-1 rounded-full transition-all duration-300',
                  i === index ? 'w-8 bg-white' : 'w-4 bg-white/30 group-hover/dot:bg-white/60'
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
