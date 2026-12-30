import { Button } from '@/components/ui/button';

export const EmptyState = ({ icon: Icon, title, description, children }) => (
  <div className="mx-auto flex max-w-sm flex-col items-center gap-3 py-24 text-center">
    <div className="mb-2 flex size-16 items-center justify-center rounded-full bg-secondary">
      <Icon className="size-7 text-white/80" />
    </div>
    <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
    <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
    {children && <div className="mt-3 flex gap-2">{children}</div>}
  </div>
);

export const LoadError = ({ onRetry }) => (
  <div role="alert" className="flex flex-col items-center gap-4 px-6 py-12 text-center text-sm text-muted-foreground">
    Couldn’t load movies. Check your connection and try again.
    <Button variant="outline" className="rounded-full" onClick={onRetry}>Try again</Button>
  </div>
);
