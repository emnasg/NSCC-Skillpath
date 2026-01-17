import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authApi } from './api.js';
import { useAuth } from '../../auth/useAuth.js';
import { toast } from '../../utils/toast.js';
import { ROUTES } from '../../utils/constants.js';

/**
 * Hook for login mutation
 */
export const useLogin = () => {
  const navigate = useNavigate();
  const { login: setAuth } = useAuth();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (response) => {
      if (response.success && response.data) {
        const { user, token } = response.data;
        setAuth(user, token);
        toast.success('Login successful!');
        
        // Check if user is onboarded
        if (!user.username || !user.bio) {
          navigate(ROUTES.ONBOARDING_BIO);
        } else if (!user.isOnboarded) {
          navigate(ROUTES.ONBOARDING_SKILLS);
        } else {
          navigate(ROUTES.DASHBOARD);
        }
      } else {
        toast.error(response.message || 'Login failed');
      }
    },
    onError: (error) => {
      const errorMessage =
        error.response?.data?.message || error.message || 'Login failed. Please try again.';
      toast.error(errorMessage);
    },
  });
};

