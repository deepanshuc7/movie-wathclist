import { cn } from 'cn';
import { useMovies } from '../../contexts/MovieContext';
import Logo from './Logo';
import { NAV_ITEMS } from './navItems';

const labelReveal =
  'opacity-0 -translate-x-3 transition-[opacity,translate] duration-200 group-hover/sidebar:opacity-100 group-hover/sidebar:translate-x-0 group-has-[:focus-visible]/sidebar:opacity-100 group-has-[:focus-visible]/sidebar:translate-x-0';

/**
 * Desktop icon rail that expands to show labels on hover or keyboard focus.
 * Only the nav and logo take pointer events, so the page underneath stays clickable.
 */
const Sidebar = ({ currentView, onNavigate }) => {
  const stats = useMovies().getMovieStats();

  return (
    <aside className="group/sidebar pointer-events-none fixed inset-y-0 left-0 z-40 hidden w-20 flex-col justify-center overflow-hidden transition-[width] duration-300 hover:w-60 has-[:focus-visible]:w-60 md:flex">
      <div className="absolute inset-y-0 left-0 -z-10 w-60 bg-gradient-to-r from-black via-black/90 via-70% to-transparent opacity-0 transition-opacity duration-300 group-hover/sidebar:opacity-100 group-has-[:focus-visible]/sidebar:opacity-100" />
      <div className="pointer-events-auto absolute top-7 left-[18px]">
        <Logo onClick={() => onNavigate('discover')} />
      </div>

      <nav aria-label="Main" className="pointer-events-auto flex flex-col gap-1">
        {NAV_ITEMS.map(({ id, label, icon: Icon, stat }) => {
          const active = currentView === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'relative mx-3 flex items-center rounded-xl px-[17px] py-3.5 text-[15px] transition-colors focus-visible:ring-1 focus-visible:ring-ring',
                active ? 'font-semibold text-white' : 'font-medium text-muted-foreground hover:text-white'
              )}
            >
              {active && <span className="absolute top-1/2 -left-3 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-white" />}
              <Icon className={cn('size-[22px] shrink-0', active && 'scale-115')} />
              <span className={cn('ml-6 whitespace-nowrap', labelReveal)}>{label}</span>
              {stats[stat] > 0 && (
                <span className={cn('ml-auto text-xs text-muted-foreground tabular-nums', labelReveal)}>
                  {stats[stat]}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
