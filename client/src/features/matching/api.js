import apiClient from '../../api/axios.js';

/**
 * Matching API functions
 */

export const matchingApi = {
  /**
   * Get recommendations for a user
   * @param {string} userId - User ID
   * @returns {Promise} API response
   */
  getRecommendations: async (userId) => {
    const response = await apiClient.get(`/users/${userId}/recommendations`);
    return response.data;
  },
};

