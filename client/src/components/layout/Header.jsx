import { LogOut } from 'lucide-react';
import { Button } from '../ui/button.jsx';
import { ThemeToggle } from './ThemeToggle.jsx';
import { useAuth } from '../../auth/useAuth.js';

export const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-primary">NSCC SkillPath</h1>
        </div>
        <div className="flex items-center gap-2">
          {user && (
            <span className="text-sm text-muted-foreground">
              Welcome, {user.firstName || user.username}
            </span>
          )}
          <ThemeToggle />
          {user && (
            <Button variant="ghost" size="icon" onClick={logout} aria-label="Logout">
              <LogOut className="h-5 w-5" />
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

