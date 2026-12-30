import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Loads a paginated TMDB list. `fetchPage(page)` must be referentially stable;
 * passing a new function resets the list.
 */
export const useMovieList = (fetchPage) => {
  const [state, setState] = useState({ movies: [], page: 0, totalPages: 0, status: 'loading' });
  // Identifies the latest request so slower, older responses are ignored
  const requestRef = useRef(0);

  const load = useCallback(async (page) => {
    const request = ++requestRef.current;
    setState((prev) => (page === 1
      ? { movies: [], page: 0, totalPages: 0, status: 'loading' }
      : { ...prev, status: 'loading' }));

    try {
      const data = await fetchPage(page);
      if (request !== requestRef.current) return;
      setState((prev) => {
        // TMDB can repeat a movie across pages when rankings shift
        const seen = new Set(prev.movies.map((movie) => movie.id));
        const added = (data.results || []).filter((movie) => !seen.has(movie.id));
        return {
          movies: [...prev.movies, ...added],
          page,
          totalPages: data.total_pages || page,
          status: 'success',
        };
      });
    } catch {
      if (request !== requestRef.current) return;
      setState((prev) => ({ ...prev, status: 'error' })); // logged by tmdbService
    }
  }, [fetchPage]);

  useEffect(() => {
    load(1);
  }, [load]);

  const loadNext = () => load(state.page + 1);

  return { ...state, hasMore: state.page < state.totalPages, loadNext };
};
