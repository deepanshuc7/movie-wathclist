import { Bookmark, Eye, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '../components/Layout/Messages';
import MovieGrid from '../components/Movies/MovieGrid';
import { useAuth } from '../contexts/AuthContext';
import { useMovies } from '../contexts/MovieContext';

const LISTS = {
  watchlist: {
    title: 'Watchlist',
    icon: Bookmark,
    empty: 'Movies you add to your watchlist will appear here.',
    heading: 'Start your watchlist',
    signedOut: 'Log in to save movies you want to watch and find them on any device.',
  },
  favorites: {
    title: 'Favorites',
    icon: Heart,
    empty: 'Movies you mark as favorites will appear here.',
    heading: 'Save your favorites',
    signedOut: 'Log in to keep the movies you love in one place.',
  },
  watched: {
    title: 'Watched',
    icon: Eye,
    empty: 'Movies you’ve watched will appear here.',
    heading: 'Track what you’ve watched',
    signedOut: 'Log in to keep track of every movie you’ve seen.',
  },
};

const LibraryView = ({ listId, onSelect, onBrowse }) => {
  const { user, loading, openAuthPrompt } = useAuth();
  const library = useMovies();
  const { title, icon, empty, heading, signedOut } = LISTS[listId];
  const movies = library[listId];

  const renderContent = () => {
    if (loading || (user && !library.listsReady)) {
      return <MovieGrid movies={[]} skeletons={12} />;
    }
    if (!user) {
      return (
        <EmptyState icon={icon} title={heading} description={signedOut}>
          <Button className="rounded-full px-5 font-semibold" onClick={() => openAuthPrompt({ mode: 'signin' })}>Log in</Button>
          <Button variant="outline" className="rounded-full px-5" onClick={() => openAuthPrompt({ mode: 'signup' })}>Sign up</Button>
        </EmptyState>
      );
    }
    if (movies.length === 0) {
      return (
        <EmptyState icon={icon} title="Nothing here yet" description={empty}>
          <Button className="rounded-full px-5 font-semibold" onClick={onBrowse}>Browse movies</Button>
        </EmptyState>
      );
    }
    return <MovieGrid movies={movies} onSelect={onSelect} />;
  };

  return (
    <div className="page-x pt-24">
      <div className="mb-8 flex items-baseline gap-3">
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        {movies.length > 0 && <span className="text-muted-foreground tabular-nums">{movies.length}</span>}
      </div>
      {renderContent()}
    </div>
  );
};

export default LibraryView;
