import { useState } from 'react';
import { Film } from 'lucide-react';
import { cn } from 'cn';
import tmdbService from '../../services/tmdbService';

const Poster = ({ movie, size = 'w342', className }) => {
  const [status, setStatus] = useState('loading');

  if (!movie.poster_path || status === 'error') {
    return (
      <div className={cn('flex size-full flex-col items-center justify-center gap-2 p-3 text-muted-foreground', className)}>
        <Film className="size-8" />
        <span className="line-clamp-3 text-center text-xs">{movie.title}</span>
      </div>
    );
  }

  return (
    <img
      src={tmdbService.getImageUrl(movie.poster_path, size)}
      alt=""
      loading="lazy"
      decoding="async"
      onLoad={() => setStatus('loaded')}
      onError={() => setStatus('error')}
      className={cn(
        'size-full object-cover transition-opacity duration-300',
        status === 'loaded' ? 'opacity-100' : 'opacity-0',
        className
      )}
    />
  );
};

export default Poster;
