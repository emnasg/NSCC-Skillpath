import { LogOut } from 'lucide-react';
import { Button } from '../ui/button.jsx';
import { useAuth } from '../../auth/useAuth.js';
import { ProgressBar } from './Progress.jsx';
import { ActivityBell } from '../ui/activity-bell.jsx';

export const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="border-b">
      <div className="container mx-auto px-6 py-2 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-primary">NSCC SkillPath</h1>
        </div>
        <div className="flex items-center gap-2">
          {user && (
            <span className="text-sm text-muted-foreground">
              Welcome, {user.firstName || user.username}
            </span>
          )}
          <ProgressBar/>
          <ActivityBell/>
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

