/**
 * Request Status Utilities
 * Maps request states to visual styling, icons, and text
 */

export const REQUEST_TYPES = {
  SKILLSWAP: "skillswap",
  HANDSHAKE: "Handshake request",
};

export const DELIVERY_DIRECTIONS = {
  INCOMING: "incoming",
  OUTGOING: "outgoing",
};

export const REQUEST_STATUSES = {
  PENDING: "pending",
  ACCEPTED_MARK_AS_DONE: "accepted-mark as done",
  ACCEPTED_AWAITING_CONFIRMATION: "accepted-awaiting confirmation",
  ACCEPTED_CONFIRM_SESSION: "accepted-confirm session",
  SESSION_COMPLETED: "session completed",
  DECLINED: "declined",
};

/**
 * Get border and accent color based on request state
 */
export const getStatusColor = (type, delivery, status) => {
  if (status === REQUEST_STATUSES.PENDING) {
    return type === REQUEST_TYPES.SKILLSWAP ? "#4b24e9" : "#0f74dc";
  }
  if (
    status === REQUEST_STATUSES.ACCEPTED_MARK_AS_DONE ||
    status === REQUEST_STATUSES.ACCEPTED_AWAITING_CONFIRMATION ||
    status === REQUEST_STATUSES.ACCEPTED_CONFIRM_SESSION
  ) {
    return "#000000";
  }
  if (status === REQUEST_STATUSES.SESSION_COMPLETED) {
    return "#057f46";
  }
  if (status === REQUEST_STATUSES.DECLINED) {
    return "#dd0841";
  }
  return "#000000";
};

/**
 * Get XP points based on request type
 */
export const getXPPoints = (type) => {
  return type === REQUEST_TYPES.SKILLSWAP ? 300 : 100;
};

/**
 * Get header title text based on request state
 */
export const getHeaderTitle = (
  type,
  delivery,
  status,
  otherUserName = "User"
) => {
  const isSkillswap = type === REQUEST_TYPES.SKILLSWAP;
  const isIncoming = delivery === DELIVERY_DIRECTIONS.INCOMING;

  if (status === REQUEST_STATUSES.PENDING) {
    return isSkillswap
      ? `${otherUserName} initiated a Skillswap request`
      : `${otherUserName} initiated a Handshake request`;
  }

  if (status === REQUEST_STATUSES.ACCEPTED_MARK_AS_DONE) {
    return `Accepted ${
      isSkillswap ? "Skillswap" : "Handshake"
    } request with ${otherUserName}`;
  }

  if (status === REQUEST_STATUSES.ACCEPTED_AWAITING_CONFIRMATION) {
    return `Accepted ${
      isSkillswap ? "Skillswap" : "Handshake"
    } request with ${otherUserName}`;
  }

  if (status === REQUEST_STATUSES.ACCEPTED_CONFIRM_SESSION) {
    return `${otherUserName} accepted your ${
      isSkillswap ? "Skillswap" : "Handshake"
    } request`;
  }

  if (status === REQUEST_STATUSES.SESSION_COMPLETED) {
    return isIncoming
      ? `Completed ${
          isSkillswap ? "Skillswap" : "Handshake"
        } session with ${otherUserName}`
      : `Completed ${
          isSkillswap ? "Skillswap" : "Handshake"
        } session with ${otherUserName}`;
  }

  if (status === REQUEST_STATUSES.DECLINED) {
    return isIncoming
      ? `Declined ${
          isSkillswap ? "Skillswap" : "Handshake"
        } request with ${otherUserName}`
      : `${otherUserName} rejected your ${
          isSkillswap ? "Skillswap" : "Handshake"
        } request`;
  }

  return isIncoming
    ? `${otherUserName} sent a request`
    : `Sent a request to ${otherUserName}`;
};

/**
 * Get action button text based on status
 */
export const getActionButtonText = (status) => {
  switch (status) {
    case REQUEST_STATUSES.PENDING:
      return "Accept";
    case REQUEST_STATUSES.ACCEPTED_MARK_AS_DONE:
      return "Mark Session as done";
    case REQUEST_STATUSES.ACCEPTED_AWAITING_CONFIRMATION:
      return "Waiting for Confirmation";
    case REQUEST_STATUSES.ACCEPTED_CONFIRM_SESSION:
      return "Confirm Session";
    case REQUEST_STATUSES.SESSION_COMPLETED:
      return "Session Completed";
    case REQUEST_STATUSES.DECLINED:
      return "Request Declined";
    default:
      return "Pending";
  }
};

/**
 * Check if actions should be displayed
 */
export const shouldShowActions = (status) => {
  return (
    status === REQUEST_STATUSES.PENDING ||
    status === REQUEST_STATUSES.ACCEPTED_MARK_AS_DONE ||
    status === REQUEST_STATUSES.ACCEPTED_AWAITING_CONFIRMATION ||
    status === REQUEST_STATUSES.ACCEPTED_CONFIRM_SESSION ||
    status === REQUEST_STATUSES.SESSION_COMPLETED
  );
};

/**
 * Check if decline button should be shown
 */
export const shouldShowDecline = (status) => {
  return status === REQUEST_STATUSES.PENDING;
};
