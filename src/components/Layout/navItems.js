import { Bookmark, Eye, Heart, House, Search } from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'discover', label: 'Home', icon: House },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'watchlist', label: 'Watchlist', icon: Bookmark, stat: 'watchlistCount' },
  { id: 'favorites', label: 'Favorites', icon: Heart, stat: 'favoritesCount' },
  { id: 'watched', label: 'Watched', icon: Eye, stat: 'watchedCount' },
];
