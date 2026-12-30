import { useCallback, useEffect, useState } from 'react';
import { Search, SearchX, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { EmptyState } from '../components/Layout/Messages';
import MovieGrid from '../components/Movies/MovieGrid';
import { useMovieList } from '../hooks/useMovieList';
import tmdbService from '../services/tmdbService';
import PagedGrid from './PagedGrid';

const DEBOUNCE_MS = 350;

const SearchResults = ({ query, onSelect }) => {
  const fetchPage = useCallback((page) => tmdbService.searchMovies(query, page), [query]);
  const list = useMovieList(fetchPage);

  if (list.status === 'success' && list.movies.length === 0) {
    return <EmptyState icon={SearchX} title="No movies found" description={`Nothing matched “${query}”. Try a different title.`} />;
  }
  return <PagedGrid list={list} onSelect={onSelect} />;
};

const SearchView = ({ term, onTermChange, suggestions, onSelect }) => {
  const [query, setQuery] = useState(term.trim());

  useEffect(() => {
    const timer = setTimeout(() => setQuery(term.trim()), DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [term]);

  return (
    <div className="page-x pt-24">
      <form
        role="search"
        className="relative mb-10 max-w-3xl"
        onSubmit={(e) => {
          e.preventDefault();
          setQuery(term.trim());
        }}
      >
        <Search className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          autoFocus
          value={term}
          onChange={(e) => onTermChange(e.target.value)}
          placeholder="Search for a movie"
          aria-label="Search for a movie"
          className="h-14 rounded-full bg-white/[0.06] px-14 text-base md:text-lg"
        />
        {term && (
          <Button
            type="button"
            size="icon"
            variant="ghost"
            aria-label="Clear search"
            onClick={() => onTermChange('')}
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full"
          >
            <X />
          </Button>
        )}
      </form>

      {query ? (
        <SearchResults query={query} onSelect={onSelect} />
      ) : (
        suggestions.length > 0 && (
          <>
            <h2 className="mb-5 text-xl font-semibold tracking-tight">Popular right now</h2>
            <MovieGrid movies={suggestions} onSelect={onSelect} />
          </>
        )
      )}
    </div>
  );
};

export default SearchView;
