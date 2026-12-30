import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from 'cn';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { LoadError } from '../Layout/Messages';
import MovieCard from './MovieCard';

const cardWidth = 'w-[130px] shrink-0 md:w-[160px] lg:w-[185px]';

const ScrollButton = ({ icon: Icon, label, onClick, className }) => (
  <Button
    size="icon"
    variant="secondary"
    aria-label={label}
    onClick={onClick}
    className={cn(
      'absolute top-[40%] z-10 hidden rounded-full border bg-black/70 opacity-0 backdrop-blur-md transition-opacity group-hover/row:opacity-100 hover:bg-black focus-visible:opacity-100 md:inline-flex',
      className
    )}
  >
    <Icon />
  </Button>
);

/** Horizontally scrolling shelf. `ranked` shows large position numerals. */
const MovieRow = ({ title, list, onSelect, onViewAll, ranked = false }) => {
  const scrollerRef = useRef(null);
  const { status, loadNext } = list;
  const movies = ranked ? list.movies.slice(0, 10) : list.movies;

  const scroll = (direction) => {
    const el = scrollerRef.current;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <section aria-label={title} className="pt-8">
      <div className="page-x flex items-center justify-between gap-4">
        <h2 className="truncate text-lg font-semibold tracking-tight text-white/90 lg:text-xl">{title}</h2>
        <button
          type="button"
          onClick={onViewAll}
          aria-label={`View all: ${title}`}
          className="flex shrink-0 items-center gap-1 text-[13px] font-medium text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline"
        >
          View all <ChevronRight className="size-3.5" />
        </button>
      </div>

      {status === 'error' && movies.length === 0 ? (
        <LoadError onRetry={loadNext} />
      ) : (
        <div className="group/row relative">
          <div ref={scrollerRef} className="no-scrollbar page-x flex gap-3 overflow-x-auto overscroll-x-contain pt-5 pb-2">
            {movies.length === 0
              ? Array.from({ length: 10 }, (_, i) => <Skeleton key={i} className={cn(cardWidth, 'aspect-[2/3] rounded-lg')} />)
              : movies.map((movie, index) => (
                <div key={movie.id} className="flex shrink-0">
                  {ranked && (
                    <span
                      aria-hidden="true"
                      className="-mr-3 self-center bg-gradient-to-r from-white from-40% to-white/10 bg-clip-text pr-2 text-[100px] leading-none font-black tracking-[-0.08em] text-transparent select-none md:text-[130px] lg:text-[150px]"
                    >
                      {index + 1}
                    </span>
                  )}
                  <MovieCard movie={movie} onSelect={onSelect} className={cardWidth} />
                </div>
              ))}
          </div>
          <ScrollButton icon={ChevronLeft} label={`Scroll ${title} left`} onClick={() => scroll(-1)} className="left-[90px]" />
          <ScrollButton icon={ChevronRight} label={`Scroll ${title} right`} onClick={() => scroll(1)} className="right-3" />
        </div>
      )}
    </section>
  );
};

export default MovieRow;
