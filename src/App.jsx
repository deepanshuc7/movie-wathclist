import { useState } from 'react';
import AuthDialog from './components/Auth/AuthDialog';
import MobileNav from './components/Layout/MobileNav';
import Sidebar from './components/Layout/Sidebar';
import TopBar from './components/Layout/TopBar';
import MovieDetailsDialog from './components/Movies/MovieDetailsDialog';
import { useMovieList } from './hooks/useMovieList';
import { CATEGORIES } from './views/categories';
import CategoryView from './views/CategoryView';
import DiscoverView from './views/DiscoverView';
import LibraryView from './views/LibraryView';
import SearchView from './views/SearchView';

const App = () => {
  const [view, setView] = useState({ id: 'discover' });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Loaded here so the home page doesn't refetch every time it is revisited
  const lists = {
    popular: useMovieList(CATEGORIES.popular.fetchPage),
    top_rated: useMovieList(CATEGORIES.top_rated.fetchPage),
    upcoming: useMovieList(CATEGORIES.upcoming.fetchPage),
  };

  const navigate = (id, params) => {
    setView({ id, ...params });
    window.scrollTo(0, 0);
  };

  const renderView = () => {
    switch (view.id) {
      case 'search':
        return (
          <SearchView
            term={searchTerm}
            onTermChange={setSearchTerm}
            suggestions={lists.popular.movies}
            onSelect={setSelectedMovie}
          />
        );
      case 'category':
        return (
          <CategoryView category={view.category} onSelect={setSelectedMovie} onBack={() => navigate('discover')} />
        );
      case 'watchlist':
      case 'favorites':
      case 'watched':
        return <LibraryView listId={view.id} onSelect={setSelectedMovie} onBrowse={() => navigate('discover')} />;
      default:
        return (
          <DiscoverView
            lists={lists}
            onSelect={setSelectedMovie}
            onOpenCategory={(category) => navigate('category', { category })}
          />
        );
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Sidebar currentView={view.id} onNavigate={navigate} />
      <TopBar onNavigate={navigate} />
      <main className="pb-28 md:pb-16">{renderView()}</main>
      <MobileNav currentView={view.id} onNavigate={navigate} />
      <MovieDetailsDialog movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      <AuthDialog />
    </div>
  );
};

export default App;
