import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useMovieList } from '../hooks/useMovieList';
import { CATEGORIES } from './categories';
import PagedGrid from './PagedGrid';

const CategoryView = ({ category, onSelect, onBack }) => {
  const { title, fetchPage } = CATEGORIES[category];
  const list = useMovieList(fetchPage);

  return (
    <div className="page-x pt-24">
      <div className="mb-8 flex items-center gap-3">
        <Button size="icon" variant="ghost" aria-label="Back to home" onClick={onBack} className="-ml-2 rounded-full">
          <ArrowLeft className="size-5" />
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      </div>
      <PagedGrid list={list} onSelect={onSelect} />
    </div>
  );
};

export default CategoryView;
