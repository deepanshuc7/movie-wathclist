import { cn } from 'cn';
import { Button } from '@/components/ui/button';
import { useMovieActions } from './useMovieActions';

const iconFill = ({ id, active }) => (active && id !== 'watched' ? 'fill-current' : undefined);

/** Large pill + round buttons, used in the hero and the details dialog. */
export const MovieActionBar = ({ movie }) => {
  const [watchlist, ...others] = useMovieActions(movie);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        onClick={watchlist.onClick}
        aria-pressed={watchlist.active}
        variant={watchlist.active ? 'secondary' : 'default'}
        className={cn('h-12 rounded-full px-6 text-[15px] has-[>svg]:px-6 font-semibold', watchlist.active && 'hover:bg-white/20')}
      >
        <watchlist.icon className={iconFill(watchlist)} />
        {watchlist.active ? 'In watchlist' : 'Add to watchlist'}
      </Button>
      {others.map((action) => (
        <Button
          key={action.id}
          size="icon"
          variant={action.active ? 'default' : 'outline'}
          onClick={action.onClick}
          aria-label={action.label}
          title={action.label}
          className={cn('size-12 rounded-full', !action.active && 'bg-popover/60 backdrop-blur-md')}
        >
          <action.icon className={cn('size-5', iconFill(action))} />
        </Button>
      ))}
    </div>
  );
};

/** Compact icon buttons shown on top of a poster. */
export const MovieQuickActions = ({ movie, className }) => (
  <div className={cn('flex justify-center gap-1.5', className)}>
    {useMovieActions(movie).map((action) => (
      <Button
        key={action.id}
        size="icon-sm"
        variant={action.active ? 'default' : 'secondary'}
        onClick={action.onClick}
        aria-label={`${action.label}: ${movie.title}`}
        title={action.label}
        className={cn('rounded-full', !action.active && 'bg-black/60 backdrop-blur-md hover:bg-black/80')}
      >
        <action.icon className={iconFill(action)} />
      </Button>
    ))}
  </div>
);
