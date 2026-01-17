import { useMutation, useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { profileApi } from './api.js';
import { useAuth } from '../../auth/useAuth.js';
import { toast } from '../../utils/toast.js';
import { ROUTES, STORAGE_KEYS } from '../../utils/constants.js';

/**
 * Hook for updating user profile
 */
export const useUpdateUser = () => {
  const navigate = useNavigate();
  const { user, login: setAuth } = useAuth();

  return useMutation({
    mutationFn: ({ userId, data }) => profileApi.updateUser(userId, data),
    onSuccess: (response) => {
      if (response.success && response.data) {
        // Update user in auth context
        const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
        const updatedUser = { ...user, ...response.data };
        setAuth(updatedUser, token);
        toast.success('Profile updated successfully!');
        navigate(ROUTES.ONBOARDING_SKILLS);
      } else {
        toast.error(response.message || 'Failed to update profile');
      }
    },
    onError: (error) => {
      const errorMessage =
        error.response?.data?.message || error.message || 'Failed to update profile. Please try again.';
      toast.error(errorMessage);
    },
  });
};

/**
 * Hook for saving user skills
 */
export const useSaveUserSkills = () => {
  const navigate = useNavigate();
  const { user, login: setAuth } = useAuth();

  return useMutation({
    mutationFn: ({ userId, skillsData }) => profileApi.saveUserSkills(userId, skillsData),
    onSuccess: async (response, variables) => {
      if (response.success) {
        const { userId } = variables;
        // Fetch updated user profile to get the new isOnboarded status
        try {
          const profileResponse = await profileApi.getUserProfile(userId);
          if (profileResponse.success && profileResponse.data) {
            const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
            const updatedUser = {
              ...user,
              ...profileResponse.data,
              isOnboarded: true, // Skills saved means onboarding is complete
            };
            setAuth(updatedUser, token);
          }
        } catch (error) {
          console.error('Error fetching updated profile:', error);
          const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
          const updatedUser = { ...user, isOnboarded: true };
          setAuth(updatedUser, token);
        }
        
        toast.success('Skills saved successfully!');
        navigate(ROUTES.DASHBOARD);
      } else {
        toast.error(response.message || 'Failed to save skills');
      }
    },
    onError: (error) => {
      const errorMessage =
        error.response?.data?.message || error.message || 'Failed to save skills. Please try again.';
      toast.error(errorMessage);
    },
  });
};

/**
 * Hook for getting user profile
 */
export const useUserProfile = (userId) => {
  return useQuery({
    queryKey: ['userProfile', userId],
    queryFn: () => profileApi.getUserProfile(userId),
    enabled: !!userId,
  });
};

