import { Play } from 'lucide-react';

const Logo = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="MovieList home"
    className="flex size-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring"
  >
    <Play className="size-5 translate-x-px fill-current" />
  </button>
);

export default Logo;
