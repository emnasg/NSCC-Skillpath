import { useQuery } from '@tanstack/react-query';
import { matchingApi } from './api.js';

/**
 * Hook for getting user recommendations
 */
export const useRecommendations = (userId) => {
  return useQuery({
    queryKey: ['recommendations', userId],
    queryFn: async () => {
      const response = await matchingApi.getRecommendations(userId);
      return response.data || [];
    },
    enabled: !!userId,
  });
};

