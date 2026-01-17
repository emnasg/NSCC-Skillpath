import { REQUEST_STATUSES } from "./requestStatus.js";

/**
 * ActionSection Component
 * Displays action buttons and status indicators
 */
export const ActionSection = ({
  status,
  delivery,
  onAccept,
  onDecline,
  onCancel,
  onMarkDone,
  onConfirm,
  requestId,
  otherUserName = "the other user",
}) => {
  const isIncoming = delivery === "incoming";
  const isOutgoing = delivery === "outgoing";

  const handleAccept = () => {
    if (onAccept) onAccept(requestId);
  };

  const handleDecline = () => {
    if (onDecline) onDecline(requestId);
  };

  const handleCancel = () => {
    if (onCancel) onCancel(requestId);
  };

  const handleMarkDone = () => {
    if (onMarkDone) onMarkDone(requestId);
  };

  const handleConfirm = () => {
    if (onConfirm) onConfirm(requestId);
  };

  const renderAcceptAction = () => {
    return (
      <span className="font-bold text-[16px] text-black leading-[1.5]">
        Accept
      </span>
    );
  };

  const renderDeclineAction = () => {
    return (
      <span className="font-bold text-[16px] text-black leading-[1.5]">
        Decline
      </span>
    );
  };

  const renderCancelAction = () => {
    return (
      <span className="font-bold text-[16px] text-black leading-[1.5]">
        Cancel
      </span>
    );
  };

  const renderMarkDoneAction = () => {
    return (
      <span className="font-bold text-[16px] text-black leading-[1.5]">
        Mark Session as done
      </span>
    );
  };

  const renderConfirmAction = (isActive = false) => {
    const textColor = isActive ? "text-black" : "text-[rgba(0,0,0,0.35)]";
    return (
      <span className={`font-bold text-[16px] ${textColor} leading-[1.5]`}>
        Confirm Session
      </span>
    );
  };

  const renderWaitingStatus = () => {
    return (
      <span className="font-bold text-[16px] text-[rgba(0,0,0,0.35)] leading-[1.5]">
        Waiting for Confirmation
      </span>
    );
  };

  const renderSessionCompletedStatus = () => {
    return (
      <span className="font-bold text-[16px] text-[#057f46] leading-[1.5]">
        Session Completed
      </span>
    );
  };

  return (
    <div className="flex items-start justify-end gap-[24px] w-full h-[24px]">
      {status === REQUEST_STATUSES.PENDING && isIncoming && (
        <>
          <button
            onClick={handleAccept}
            className="flex gap-[8px] items-center justify-center hover:opacity-80 transition-opacity"
          >
            {renderAcceptAction()}
          </button>
          <button
            onClick={handleDecline}
            className="flex gap-[8px] items-center justify-center hover:opacity-80 transition-opacity"
          >
            {renderDeclineAction()}
          </button>
        </>
      )}

      {/* Temporarily commented out for demo - Cancel handshake button */}
      {/* {status === REQUEST_STATUSES.PENDING && isOutgoing && (
        <button
          onClick={handleCancel}
          className="flex gap-[8px] items-center justify-center hover:opacity-80 transition-opacity"
        >
          {renderCancelAction()}
        </button>
      )} */}

      {status === REQUEST_STATUSES.ACCEPTED_MARK_AS_DONE && isIncoming && (
        <button
          onClick={handleMarkDone}
          className="flex gap-[8px] items-center hover:opacity-80 transition-opacity"
        >
          {renderMarkDoneAction()}
        </button>
      )}

      {status === REQUEST_STATUSES.ACCEPTED_AWAITING_CONFIRMATION &&
        isIncoming &&
        renderWaitingStatus()}

      {status === REQUEST_STATUSES.ACCEPTED_CONFIRM_SESSION && isOutgoing && (
        <button
          disabled
          className="flex gap-[8px] items-center cursor-not-allowed opacity-50"
        >
          {renderConfirmAction(false)}
        </button>
      )}

      {status === REQUEST_STATUSES.ACCEPTED_AWAITING_CONFIRMATION &&
        isOutgoing && (
          <button
            onClick={handleConfirm}
            className="flex gap-[8px] items-center hover:opacity-80 transition-opacity"
          >
            {renderConfirmAction(true)}
          </button>
        )}

      {status === REQUEST_STATUSES.SESSION_COMPLETED &&
        renderSessionCompletedStatus()}
    </div>
  );
};
