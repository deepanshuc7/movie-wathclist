import tmdbService from '../services/tmdbService';

export const CATEGORIES = {
  popular: { title: 'Popular Right Now', fetchPage: tmdbService.getPopularMovies },
  top_rated: { title: 'Top Rated', fetchPage: tmdbService.getTopRatedMovies },
  upcoming: { title: 'Upcoming', fetchPage: tmdbService.getUpcomingMovies },
};
