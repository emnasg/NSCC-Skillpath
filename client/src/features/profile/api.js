import apiClient from "../../api/axios.js";

/**
 * Profile API functions
 */

export const profileApi = {
  /**
   * Fetch incoming requests (requests received from others)
   */
  getIncomingRequests: async () => {
    try {
      const response = await apiClient.get("/requests/incoming");
      return response.data;
    } catch (error) {
      console.error("Error fetching incoming requests:", error);
      throw error;
    }
  },

  /**
   * Fetch outgoing requests (requests sent to others)
   */
  getOutgoingRequests: async () => {
    try {
      const response = await apiClient.get("/requests/outgoing");
      return response.data;
    } catch (error) {
      console.error("Error fetching outgoing requests:", error);
      throw error;
    }
  },

  /**
   * Accept a request
   */
  acceptRequest: async (requestId) => {
    try {
      const response = await apiClient.put(`/requests/${requestId}/accept`);
      return response.data;
    } catch (error) {
      console.error("Error accepting request:", error);
      throw error;
    }
  },

  /**
   * Decline a request with message
   */
  declineRequest: async (requestId, message) => {
    try {
      const response = await apiClient.put(`/requests/${requestId}/decline`, {
        message,
      });
      return response.data;
    } catch (error) {
      console.error("Error declining request:", error);
      throw error;
    }
  },

  /**
   * Mark session as done
   */
  markSessionAsDone: async (requestId) => {
    try {
      const response = await apiClient.put(
        `/requests/${requestId}/mark-as-done`
      );
      return response.data;
    } catch (error) {
      console.error("Error marking session as done:", error);
      throw error;
    }
  },

  /**
   * Confirm session completion
   */
  confirmSession: async (requestId) => {
    try {
      const response = await apiClient.put(
        `/requests/${requestId}/confirm-session`
      );
      return response.data;
    } catch (error) {
      console.error("Error confirming session:", error);
      throw error;
    }
  },
};
