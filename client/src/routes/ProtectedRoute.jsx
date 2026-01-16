import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/useAuth.js';
import { ROUTES } from '../utils/constants.js';

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  // If accessing dashboard or other protected routes, check onboarding status
  // But allow access to onboarding pages
  const isOnboardingPage = location.pathname === ROUTES.ONBOARDING_BIO || 
                           location.pathname === ROUTES.ONBOARDING_SKILLS;
  
  if (!isOnboardingPage && user) {
    // Redirect to onboarding if not completed
    if (!user.username || !user.bio) {
      return <Navigate to={ROUTES.ONBOARDING_BIO} replace />;
    }
    if (!user.isOnboarded) {
      // Check if we're already on skills page, otherwise redirect
      if (location.pathname !== ROUTES.ONBOARDING_SKILLS) {
        return <Navigate to={ROUTES.ONBOARDING_SKILLS} replace />;
      }
    }
  }

  return children;
};

