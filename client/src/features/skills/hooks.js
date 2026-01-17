import { useQuery } from '@tanstack/react-query';
import { skillsApi } from './api.js';

/**
 * Hook for getting all available skills
 */
export const useSkills = () => {
  return useQuery({
    queryKey: ['skills'],
    queryFn: async () => {
      const response = await skillsApi.getSkills();
      return response.data || [];
    },
  });
};

