import { useState, useEffect } from "react";
import { handshakesApi } from "../../handshakes/api.js";
import { profileApi } from "../api.js";
import { REQUEST_STATUSES } from "../../../components/ui/requestStatus.js";
import { useAuth } from "../../../auth/useAuth.js";
import { toast } from "../../../utils/toast.js";
import { STORAGE_KEYS } from "../../../utils/constants.js";

/**
 * Map backend status to frontend status
 * @param {string} backendStatus - Backend status (PENDING, ACCEPTED, etc.)
 * @param {string} direction - Direction (sent or received)
 * @returns {string} Frontend status
 */
const mapBackendStatusToFrontend = (backendStatus, direction) => {
  const isReceived = direction === "received";
  const isSent = direction === "sent";

  switch (backendStatus) {
    case "PENDING":
      return REQUEST_STATUSES.PENDING;
    case "ACCEPTED":
      // If received, receiver can mark as done
      // If sent, sender sees it as accepted (but should show confirm session when helper marks done)
      return isReceived
        ? REQUEST_STATUSES.ACCEPTED_MARK_AS_DONE
        : REQUEST_STATUSES.ACCEPTED_CONFIRM_SESSION;
    case "AWAITING_LEARNER_CONFIRMATION":
      // Helper marked as done, waiting for learner to confirm
      // When sent (outgoing), learner can confirm - use AWAITING_CONFIRMATION to show enabled button
      // When received (incoming), helper is waiting - use AWAITING_CONFIRMATION to show waiting text
      return REQUEST_STATUSES.ACCEPTED_AWAITING_CONFIRMATION;
    case "COMPLETED":
      return REQUEST_STATUSES.SESSION_COMPLETED;
    case "DECLINED":
      return REQUEST_STATUSES.DECLINED;
    case "CANCELLED":
      // Treat cancelled as declined for UI
      return REQUEST_STATUSES.DECLINED;
    default:
      return REQUEST_STATUSES.PENDING;
  }
};

/**
 * Transform backend handshake data to frontend request format
 * @param {Object} handshake - Backend handshake object
 * @returns {Object} Frontend request object
 */
const transformHandshakeToRequest = (handshake) => {
  const frontendStatus = mapBackendStatusToFrontend(
    handshake.status,
    handshake.direction
  );
  const delivery = handshake.direction === "sent" ? "outgoing" : "incoming";
  const type = handshake.isSkillSwap ? "skillswap" : "handshake";

  return {
    id: handshake.id,
    type,
    delivery,
    requestStatus: frontendStatus,
    requestId: handshake.id,
    otherUser: handshake.otherUser,
    message: handshake.message,
    status: frontendStatus,
    createdAt: handshake.createdAt,
    acceptedAt: handshake.acceptedAt,
    completedAt: handshake.completedAt,
  };
};

/**
 * Custom hook for managing requests data
 * Handles fetching and state management for incoming/outgoing requests
 */
export const useRequests = () => {
  const { user, login: setAuth } = useAuth();
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [outgoingRequests, setOutgoingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetch both incoming and outgoing requests
   */
  const fetchRequests = async () => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await handshakesApi.getUserHandshakes(user.id);
      
      if (response.success && response.data) {
        const handshakes = response.data;
        
        // Transform and separate by direction
        const transformed = handshakes.map(transformHandshakeToRequest);
        
        const incoming = transformed.filter((req) => req.delivery === "incoming");
        const outgoing = transformed.filter((req) => req.delivery === "outgoing");

        setIncomingRequests(incoming);
        setOutgoingRequests(outgoing);
      } else {
        setIncomingRequests([]);
        setOutgoingRequests([]);
      }
    } catch (err) {
      setError(err.message || "Failed to fetch requests");
      console.error("Error fetching requests:", err);
      toast.error(err.response?.data?.message || "Failed to load handshakes");
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update a request's status in local state
   */
  const updateRequestStatus = (id, status) => {
    const updateInList = (list) =>
      list.map((req) => (req.id === id ? { ...req, status, requestStatus: status } : req));
    setIncomingRequests((prev) => updateInList(prev));
    setOutgoingRequests((prev) => updateInList(prev));
  };

  /**
   * Handle accept request
   */
  const handleAccept = async (requestId) => {
    try {
      const response = await handshakesApi.acceptHandshake(requestId);
      if (response.success) {
        updateRequestStatus(requestId, REQUEST_STATUSES.ACCEPTED_MARK_AS_DONE);
        toast.success("Handshake accepted successfully!");
        // Refetch to get updated data
        await fetchRequests();
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to accept request";
      setError(errorMessage);
      toast.error(errorMessage);
    }
  };

  /**
   * Handle decline request
   */
  const handleDecline = async (requestId, message) => {
    try {
      const response = await handshakesApi.declineHandshake(requestId);
      if (response.success) {
        updateRequestStatus(requestId, REQUEST_STATUSES.DECLINED);
        toast.success("Handshake declined");
        // Refetch to get updated data
        await fetchRequests();
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to decline request";
      setError(errorMessage);
      toast.error(errorMessage);
    }
  };

  /**
   * Handle cancel request (for outgoing pending requests)
   */
  const handleCancel = async (requestId) => {
    try {
      const response = await handshakesApi.cancelHandshake(requestId);
      if (response.success) {
        updateRequestStatus(requestId, REQUEST_STATUSES.DECLINED);
        toast.success("Handshake cancelled");
        // Refetch to get updated data
        await fetchRequests();
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to cancel request";
      setError(errorMessage);
      toast.error(errorMessage);
    }
  };

  /**
   * Handle mark session as done
   */
  const handleMarkDone = async (requestId) => {
    try {
      const response = await handshakesApi.markSessionDone(requestId);
      if (response.success) {
        updateRequestStatus(
          requestId,
          REQUEST_STATUSES.ACCEPTED_AWAITING_CONFIRMATION
        );
        toast.success("Session marked as done!");
        // Refetch to get updated data
        await fetchRequests();
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to mark session as done";
      setError(errorMessage);
      toast.error(errorMessage);
    }
  };

  /**
   * Handle confirm session
   */
  const handleConfirm = async (requestId) => {
    try {
      const response = await handshakesApi.confirmSession(requestId);
      if (response.success) {
        updateRequestStatus(requestId, REQUEST_STATUSES.SESSION_COMPLETED);
        
        // Get XP awarded info from response
        const xpAwarded = response.data?.xpAwarded;
        
        // Refresh user profile to get updated XP and handshakesCompleted
        if (user?.id) {
          try {
            const profileResponse = await profileApi.getUserProfile(user.id);
            if (profileResponse.success && profileResponse.data) {
              const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
              const updatedUser = { ...user, ...profileResponse.data };
              setAuth(updatedUser, token);
            }
          } catch (profileError) {
            console.error("Error fetching updated profile:", profileError);
          }
        }
        
        // Show success message with XP info if available
        if (xpAwarded) {
          const senderXp = xpAwarded.sender?.xp || 0;
          const receiverXp = xpAwarded.receiver?.xp || 0;
          // Since user is the sender (learner) who confirmed, show their XP
          if (senderXp > 0) {
            toast.success(`Session confirmed! You earned ${senderXp} XP.`);
          } else {
            toast.success("Session confirmed! XP awarded.");
          }
        } else {
          toast.success("Session confirmed! XP awarded.");
        }
        
        // Refetch to get updated data
        await fetchRequests();
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to confirm session";
      setError(errorMessage);
      toast.error(errorMessage);
    }
  };

  /**
   * Track completed sessions for XP
   */
  const handleSessionCompleted = (id, xpPoints) => {
    return xpPoints;
  };

  // Fetch requests on mount and when user changes
  useEffect(() => {
    fetchRequests();
  }, [user?.id]);

  return {
    incomingRequests,
    outgoingRequests,
    loading,
    error,
    handleAccept,
    handleDecline,
    handleCancel,
    handleMarkDone,
    handleConfirm,
    handleSessionCompleted,
    refetch: fetchRequests,
  };
};
