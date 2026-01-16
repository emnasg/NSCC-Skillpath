import apiClient from '../../api/axios.js';

/**
 * Skills API functions
 */

export const skillsApi = {
  /**
   * Get all available skills
   * @returns {Promise} API response
   */
  getSkills: async () => {
    const response = await apiClient.get('/skills');
    return response.data;
  },
};

