import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import tmdbService from '../../services/tmdbService';
import { MovieActionBar } from './MovieActions';
import MovieMeta from './MovieMeta';

const MovieDetailsDialog = ({ movie, onClose }) => {
  // Keep showing the last movie while the closing animation plays
  const [shown, setShown] = useState(movie);
  if (movie && movie !== shown) setShown(movie);

  // Movies saved to a list don't include a backdrop
  const image = shown && (shown.backdrop_path || shown.poster_path);

  return (
    <Dialog open={Boolean(movie)} onOpenChange={(open) => !open && onClose()}>
      {shown && (
        <DialogContent className="max-h-[90vh] gap-0 overflow-y-auto rounded-2xl bg-popover p-0 sm:max-w-2xl">
          {image && (
            <div className="relative aspect-video overflow-hidden rounded-t-2xl bg-card">
              <img src={tmdbService.getBackdropUrl(image)} alt="" className="size-full object-cover object-[50%_25%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-popover to-transparent" />
            </div>
          )}
          <div className="grid gap-4 p-6 pt-4 md:p-8 md:pt-4">
            <DialogTitle className="pr-6 text-2xl font-bold tracking-tight md:text-3xl">{shown.title}</DialogTitle>
            <MovieMeta movie={shown} className="text-sm" />
            <DialogDescription className="leading-relaxed">
              {shown.overview || 'No description available.'}
            </DialogDescription>
            <MovieActionBar movie={shown} />
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
};

export default MovieDetailsDialog;
