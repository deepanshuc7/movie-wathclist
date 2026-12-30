import { Skeleton } from '@/components/ui/skeleton';
import MovieCard from './MovieCard';

const MovieGrid = ({ movies, onSelect, skeletons = 0 }) => (
  <div className="grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-x-3 gap-y-7 md:grid-cols-[repeat(auto-fill,minmax(170px,1fr))] md:gap-x-4">
    {movies.map((movie) => (
      <MovieCard key={movie.id} movie={movie} onSelect={onSelect} />
    ))}
    {Array.from({ length: skeletons }, (_, i) => (
      <Skeleton key={`skeleton-${i}`} className="aspect-[2/3] rounded-lg" />
    ))}
  </div>
);

export default MovieGrid;
