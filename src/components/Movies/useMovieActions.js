import { Bookmark, Eye, Heart } from 'lucide-react';
import { useMovies } from '../../contexts/MovieContext';

/** The three list toggles for a movie. Adding while signed out opens the auth dialog. */
export const useMovieActions = (movie) => {
  const movies = useMovies();

  const toggle = (active, add, remove) => async () => {
    if (movies.loading) return;
    try {
      await (active ? remove(movie.id) : add(movie));
    } catch {
      // already reported by MovieContext
    }
  };

  const inWatchlist = movies.isInWatchlist(movie.id);
  const inFavorites = movies.isInFavorites(movie.id);
  const watched = movies.isWatched(movie.id);

  return [
    {
      id: 'watchlist',
      icon: Bookmark,
      active: inWatchlist,
      label: inWatchlist ? 'Remove from watchlist' : 'Add to watchlist',
      onClick: toggle(inWatchlist, movies.addToWatchlist, movies.removeFromWatchlist),
    },
    {
      id: 'favorites',
      icon: Heart,
      active: inFavorites,
      label: inFavorites ? 'Remove from favorites' : 'Add to favorites',
      onClick: toggle(inFavorites, movies.addToFavorites, movies.removeFromFavorites),
    },
    {
      id: 'watched',
      icon: Eye,
      active: watched,
      label: watched ? 'Mark as not watched' : 'Mark as watched',
      onClick: toggle(watched, movies.addToWatched, movies.removeFromWatched),
    },
  ];
};
