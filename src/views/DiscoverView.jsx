import Hero from '../components/Movies/Hero';
import MovieRow from '../components/Movies/MovieRow';
import { CATEGORIES } from './categories';

const DiscoverView = ({ lists, onSelect, onOpenCategory }) => (
  <>
    <Hero
      movies={lists.popular.movies}
      loading={lists.popular.status === 'loading' && lists.popular.movies.length === 0}
      onSelect={onSelect}
    />
    {Object.entries(CATEGORIES).map(([id, { title }]) => (
      <MovieRow
        key={id}
        title={title}
        list={lists[id]}
        ranked={id === 'popular'}
        onSelect={onSelect}
        onViewAll={() => onOpenCategory(id)}
      />
    ))}
  </>
);

export default DiscoverView;
