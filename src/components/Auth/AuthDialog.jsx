import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '../../contexts/AuthContext';
import { useMovies } from '../../contexts/MovieContext';

const AuthForm = ({ initialMode, reason }) => {
  const [isLogin, setIsLogin] = useState(initialMode !== 'signup');
  const [submitting, setSubmitting] = useState(false);
  const { signIn, signUp, signInWithGoogle } = useAuth();

  // Failures are reported by AuthContext; the dialog stays open for another try
  const run = async (action) => {
    setSubmitting(true);
    try {
      await action();
    } catch {
      // already reported
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = data.get('email').trim();
    const password = data.get('password');
    run(() => (isLogin ? signIn(email, password) : signUp(email, password, data.get('displayName').trim())));
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-2xl font-bold tracking-tight">
          {isLogin ? 'Welcome back' : 'Create your account'}
        </DialogTitle>
        <DialogDescription>
          {reason || 'Keep your watchlist, favorites and watched movies in one place.'}
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="grid gap-4">
        {!isLogin && (
          <div className="grid gap-2">
            <Label htmlFor="displayName">Name</Label>
            <Input id="displayName" name="displayName" autoComplete="name" className="h-11" />
          </div>
        )}
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required className="h-11" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete={isLogin ? 'current-password' : 'new-password'}
            required
            className="h-11"
          />
        </div>
        <Button type="submit" disabled={submitting} className="h-11 rounded-full font-semibold">
          {submitting && <Loader2 className="animate-spin" />}
          {isLogin ? 'Log in' : 'Sign up'}
        </Button>
      </form>

      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>

      <Button
        variant="secondary"
        disabled={submitting}
        onClick={() => run(signInWithGoogle)}
        className="h-11 rounded-full hover:bg-white/20"
      >
        Continue with Google
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {isLogin ? 'New here?' : 'Already have an account?'}{' '}
        <button
          type="button"
          onClick={() => setIsLogin(!isLogin)}
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          {isLogin ? 'Create an account' : 'Log in'}
        </button>
      </p>
    </>
  );
};

const AuthDialog = () => {
  const { authPrompt, closeAuthPrompt } = useAuth();
  const { cancelPendingAdd } = useMovies();

  // Only runs when the user dismisses the dialog, not when signing in closes it
  const handleOpenChange = (open) => {
    if (open) return;
    cancelPendingAdd();
    closeAuthPrompt();
  };

  return (
    <Dialog open={Boolean(authPrompt)} onOpenChange={handleOpenChange}>
      <DialogContent className="gap-5 rounded-2xl bg-popover p-7 sm:max-w-md">
        {authPrompt && <AuthForm initialMode={authPrompt.mode} reason={authPrompt.reason} />}
      </DialogContent>
    </Dialog>
  );
};

export default AuthDialog;
