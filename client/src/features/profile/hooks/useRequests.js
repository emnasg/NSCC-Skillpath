import { useState, useEffect } from "react";
import { profileApi } from "../api.js";
import { REQUEST_STATUSES } from "../../../components/ui/requestStatus.js";

/**
 * Custom hook for managing requests data
 * Handles fetching and state management for incoming/outgoing requests
 */
export const useRequests = () => {
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [outgoingRequests, setOutgoingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [completedRequestsXP, setCompletedRequestsXP] = useState(new Set());

  /**
   * Fetch both incoming and outgoing requests
   */
  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError(null);
      const [incoming, outgoing] = await Promise.all([
        profileApi.getIncomingRequests(),
        profileApi.getOutgoingRequests(),
      ]);
      setIncomingRequests(incoming);
      setOutgoingRequests(outgoing);
    } catch (err) {
      setError(err.message || "Failed to fetch requests");
      console.error("Error fetching requests:", err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update a request's status in local state
   */
  const updateRequestStatus = (id, status) => {
    const updateInList = (list) =>
      list.map((req) => (req.id === id ? { ...req, status } : req));
    setIncomingRequests(updateInList(incomingRequests));
    setOutgoingRequests(updateInList(outgoingRequests));
  };

  /**
   * Handle accept request
   */
  const handleAccept = async (requestId) => {
    try {
      await profileApi.acceptRequest(requestId);
      updateRequestStatus(requestId, REQUEST_STATUSES.ACCEPTED_MARK_AS_DONE);
    } catch (err) {
      setError(err.message || "Failed to accept request");
    }
  };

  /**
   * Handle decline request
   */
  const handleDecline = async (requestId, message) => {
    try {
      await profileApi.declineRequest(requestId, message);
      updateRequestStatus(requestId, REQUEST_STATUSES.DECLINED);
    } catch (err) {
      setError(err.message || "Failed to decline request");
    }
  };

  /**
   * Handle mark session as done
   */
  const handleMarkDone = async (requestId) => {
    try {
      await profileApi.markSessionAsDone(requestId);
      updateRequestStatus(
        requestId,
        REQUEST_STATUSES.ACCEPTED_AWAITING_CONFIRMATION
      );
    } catch (err) {
      setError(err.message || "Failed to mark session as done");
    }
  };

  /**
   * Handle confirm session
   */
  const handleConfirm = async (requestId) => {
    try {
      await profileApi.confirmSession(requestId);
      updateRequestStatus(requestId, REQUEST_STATUSES.SESSION_COMPLETED);
    } catch (err) {
      setError(err.message || "Failed to confirm session");
    }
  };

  /**
   * Track completed sessions for XP
   */
  const handleSessionCompleted = (id, xpPoints) => {
    if (!completedRequestsXP.has(id)) {
      const newSet = new Set(completedRequestsXP);
      newSet.add(id);
      setCompletedRequestsXP(newSet);
      return xpPoints;
    }
    return 0;
  };

  // Fetch requests on mount
  useEffect(() => {
    fetchRequests();
  }, []);

  return {
    incomingRequests,
    outgoingRequests,
    loading,
    error,
    completedRequestsXP,
    handleAccept,
    handleDecline,
    handleMarkDone,
    handleConfirm,
    handleSessionCompleted,
    refetch: fetchRequests,
  };
};
