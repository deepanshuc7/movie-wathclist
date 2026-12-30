import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LoadError } from '../components/Layout/Messages';
import MovieGrid from '../components/Movies/MovieGrid';

const PagedGrid = ({ list, onSelect }) => {
  const { movies, status, hasMore, loadNext } = list;
  const loading = status === 'loading';

  return (
    <>
      <MovieGrid movies={movies} onSelect={onSelect} skeletons={loading && movies.length === 0 ? 20 : 0} />
      {status === 'error' && <LoadError onRetry={loadNext} />}
      {status !== 'error' && hasMore && (
        <div className="flex justify-center pt-10">
          <Button variant="outline" disabled={loading} onClick={loadNext} className="h-11 rounded-full px-6">
            {loading && <Loader2 className="animate-spin" />}
            Load more
          </Button>
        </div>
      )}
    </>
  );
};

export default PagedGrid;
