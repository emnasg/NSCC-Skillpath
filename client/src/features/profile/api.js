import apiClient from '../../api/axios.js';

/**
 * Profile API functions
 */

export const profileApi = {
  /**
   * Update user profile
   * @param {string} userId - User ID
   * @param {Object} data - Update data (username, bio, etc.)
   * @returns {Promise} API response
   */
  updateUser: async (userId, data) => {
    const response = await apiClient.put(`/users/${userId}`, data);
    return response.data;
  },

  /**
   * Get user profile
   * @param {string} userId - User ID
   * @returns {Promise} API response
   */
  getUserProfile: async (userId) => {
    const response = await apiClient.get(`/users/${userId}/profile`);
    return response.data;
  },

  /**
   * Save user skills (strengths and learning needs)
   * @param {string} userId - User ID
   * @param {Object} skillsData - Skills data (strengths, learningNeeds)
   * @returns {Promise} API response
   */
  saveUserSkills: async (userId, skillsData) => {
    const response = await apiClient.post(`/users/${userId}/skills`, skillsData);
    return response.data;
  },
};

