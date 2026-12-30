import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '../../contexts/AuthContext';
import Logo from './Logo';

const AccountControls = () => {
  const { user, loading, logout, openAuthPrompt } = useAuth();

  // Avoid flashing "Log in" at people who already have a session
  if (loading) return null;

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          className="rounded-full px-4 hover:bg-white/10"
          onClick={() => openAuthPrompt({ mode: 'signin' })}
        >
          Log in
        </Button>
        <Button className="rounded-full px-4 font-semibold" onClick={() => openAuthPrompt({ mode: 'signup' })}>
          Sign up
        </Button>
      </div>
    );
  }

  const name = user.displayName || user.email?.split('@')[0] || 'Account';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          size="icon-lg"
          variant="secondary"
          aria-label="Account menu"
          className="rounded-full border font-semibold uppercase backdrop-blur-md hover:bg-white/20"
        >
          {name[0]}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          <div className="truncate">{name}</div>
          <div className="truncate text-xs font-normal text-muted-foreground">{user.email}</div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => logout().catch(() => {})}>
          <LogOut /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const TopBar = ({ onNavigate }) => (
  <header className="absolute inset-x-0 top-0 z-30 flex h-20 items-center justify-between bg-gradient-to-b from-black/70 to-transparent px-6 md:justify-end md:px-10">
    <div className="md:hidden">
      <Logo onClick={() => onNavigate('discover')} />
    </div>
    <AccountControls />
  </header>
);

export default TopBar;
