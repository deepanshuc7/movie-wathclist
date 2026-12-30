import { Star } from 'lucide-react';
import { cn } from 'cn';

const MovieMeta = ({ movie, className }) => {
  const rating = movie.vote_average ? Number(movie.vote_average).toFixed(1) : null;
  const year = movie.release_date?.slice(0, 4);

  return (
    <div className={cn('flex items-center font-medium text-white/60 tabular-nums', className)}>
      {rating && (
        <span className="flex items-center gap-1 text-white/80">
          <Star className="size-[1em] fill-current" aria-label="Rating" />
          {rating}
        </span>
      )}
      {rating && year && <span className="mx-1.5 text-white/30">·</span>}
      {year}
    </div>
  );
};

export default MovieMeta;
