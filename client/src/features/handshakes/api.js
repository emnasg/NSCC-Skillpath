import apiClient from "../../api/axios.js";

/**
 * Handshakes API functions
 */

export const handshakesApi = {
  /**
   * Generate AI icebreaker message
   * @param {string} receiverId - Receiver user ID
   * @returns {Promise} API response with generated message
   */
  generateMessage: async (receiverId) => {
    const response = await apiClient.post("/handshakes/generate-message", {
      receiverId,
    });
    return response.data;
  },

  /**
   * Create a handshake request
   * @param {string} receiverId - Receiver user ID
   * @param {string} message - Message content
   * @returns {Promise} API response
   */
  createHandshake: async (receiverId, message) => {
    const response = await apiClient.post("/handshakes", {
      receiverId,
      message,
    });
    return response.data;
  },

  /**
   * Get user handshakes (both sent and received)
   * @param {string} userId - User ID
   * @param {Object} filters - Optional filters (status, direction)
   * @returns {Promise} API response
   */
  getUserHandshakes: async (userId, filters = {}) => {
    const params = new URLSearchParams();
    if (filters.status) params.append("status", filters.status);
    if (filters.direction) params.append("direction", filters.direction);

    const queryString = params.toString();
    const url = `/users/${userId}/handshakes${queryString ? `?${queryString}` : ""}`;
    const response = await apiClient.get(url);
    return response.data;
  },

  /**
   * Get handshake details by ID
   * @param {string} handshakeId - Handshake ID
   * @returns {Promise} API response
   */
  getHandshakeById: async (handshakeId) => {
    const response = await apiClient.get(`/handshakes/${handshakeId}`);
    return response.data;
  },

  /**
   * Accept a handshake request
   * @param {string} handshakeId - Handshake ID
   * @returns {Promise} API response
   */
  acceptHandshake: async (handshakeId) => {
    const response = await apiClient.patch(`/handshakes/${handshakeId}/accept`);
    return response.data;
  },

  /**
   * Decline a handshake request
   * @param {string} handshakeId - Handshake ID
   * @returns {Promise} API response
   */
  declineHandshake: async (handshakeId) => {
    const response = await apiClient.patch(`/handshakes/${handshakeId}/decline`);
    return response.data;
  },

  /**
   * Cancel a handshake request
   * @param {string} handshakeId - Handshake ID
   * @returns {Promise} API response
   */
  cancelHandshake: async (handshakeId) => {
    const response = await apiClient.patch(`/handshakes/${handshakeId}/cancel`);
    return response.data;
  },

  /**
   * Mark session as done (Helper/Receiver)
   * @param {string} handshakeId - Handshake ID
   * @returns {Promise} API response
   */
  markSessionDone: async (handshakeId) => {
    const response = await apiClient.patch(`/handshakes/${handshakeId}/mark-done`);
    return response.data;
  },

  /**
   * Confirm session happened (Learner/Sender)
   * @param {string} handshakeId - Handshake ID
   * @returns {Promise} API response
   */
  confirmSession: async (handshakeId) => {
    const response = await apiClient.patch(`/handshakes/${handshakeId}/confirm`);
    return response.data;
  },
};

