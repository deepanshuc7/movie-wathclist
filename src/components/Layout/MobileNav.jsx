import { cn } from 'cn';
import { NAV_ITEMS } from './navItems';

const MobileNav = ({ currentView, onNavigate }) => (
  <nav
    aria-label="Main"
    className="fixed inset-x-0 bottom-0 z-40 flex border-t bg-black/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
  >
    {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
      const active = currentView === id;
      return (
        <button
          key={id}
          type="button"
          onClick={() => onNavigate(id)}
          aria-current={active ? 'page' : undefined}
          className={cn(
            'flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors',
            active ? 'text-white' : 'text-muted-foreground'
          )}
        >
          <Icon className="size-5" />
          {label}
        </button>
      );
    })}
  </nav>
);

export default MobileNav;
