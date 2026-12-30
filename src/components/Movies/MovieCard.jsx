import { cn } from 'cn';
import { MovieQuickActions } from './MovieActions';
import MovieMeta from './MovieMeta';
import Poster from './Poster';

const MovieCard = ({ movie, onSelect, className }) => (
  <article className={cn('group/card relative', className)}>
    <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-card ring-1 ring-white/5 transition-all duration-300 group-hover/card:-translate-y-2 group-hover/card:ring-white/20">
      <button
        type="button"
        onClick={() => onSelect(movie)}
        aria-label={`Details for ${movie.title}`}
        className="absolute inset-0 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <Poster movie={movie} />
      </button>
      {/* Revealed on hover or focus; always visible on touch screens */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent pt-12 pb-2.5 transition-opacity duration-200 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within/card:opacity-100 [@media(hover:hover)]:group-hover/card:opacity-100">
        <MovieQuickActions movie={movie} className="*:pointer-events-auto" />
      </div>
    </div>
    <h3 className="mt-2 truncate text-sm font-semibold tracking-tight text-white/90" title={movie.title}>
      {movie.title}
    </h3>
    <MovieMeta movie={movie} className="mt-1 text-xs" />
  </article>
);

export default MovieCard;
