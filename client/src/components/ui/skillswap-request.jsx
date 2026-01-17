import { useState, useEffect, useRef } from "react";
import { RequestHeader } from "./request-header.jsx";
import { ActionSection } from "./action-section.jsx";
import { Modal, ModalTitle, ModalActions } from "./modal.jsx";
import { Button } from "./button.jsx";
import {
  getStatusColor,
  getXPPoints,
  getHeaderTitle,
  REQUEST_STATUSES,
} from "./requestStatus.js";

/**
 * SkillswapRequest Component
 * Main container for displaying skill-swap or handshake requests
 */
export const SkillswapRequest = ({
  type = "skillswap",
  delivery = "incoming",
  requestStatus = REQUEST_STATUSES.PENDING,
  requestId,
  otherUser = { name: "User" },
  message = "Request Message",
  onAccept,
  onDecline,
  onCancel,
  onMarkDone,
  onConfirm,
  onSessionCompleted,
}) => {
  const [isDeclineModalOpen, setIsDeclineModalOpen] = useState(false);
  const [declineMessage, setDeclineMessage] = useState("");
  const completionCallbackRef = useRef(false);

  const statusColor = getStatusColor(type, delivery, requestStatus);
  const xpPoints = getXPPoints(type);
  const headerTitle = getHeaderTitle(
    type,
    delivery,
    requestStatus,
    otherUser.name
  );

  // Trigger callback only once when session is completed
  useEffect(() => {
    if (
      requestStatus === REQUEST_STATUSES.SESSION_COMPLETED &&
      onSessionCompleted &&
      !completionCallbackRef.current
    ) {
      completionCallbackRef.current = true;
      onSessionCompleted(requestId, xpPoints);
    }
  }, [requestStatus, onSessionCompleted, requestId, xpPoints]);

  const borderStyle = {
    borderColor: statusColor,
  };

  const badgeStyle = {
    backgroundColor: statusColor,
  };

  // Show message label and content only for non-declined requests
  const isDeclined = requestStatus === REQUEST_STATUSES.DECLINED;
  const shouldShowMessage = !isDeclined;

  return (
    <div
      className="bg-white border border-solid rounded-[8px] p-[20px] flex flex-col gap-[8px] w-full relative"
      style={borderStyle}
    >
      {/* Header with title and icons */}
      <div className="flex gap-[8px] items-center w-full">
        <RequestHeader
          title={headerTitle}
          type={type}
          iconColor={statusColor}
        />
      </div>

      {/* Message Label and Content - Only show if not declined */}
      {shouldShowMessage && (
        <>
          <p className="font-medium text-[16px] text-[rgba(0,0,0,0.6)] leading-[1.5]">
            {message}
          </p>
        </>
      )}

      {/* Declined Status - Shows decline message */}
      {isDeclined && (
        <p className="font-medium text-[16px] text-[rgba(0,0,0,0.6)] leading-[1.5]">
          {message}
        </p>
      )}

      {/* Action section - only show for active statuses */}
      {requestStatus !== REQUEST_STATUSES.DECLINED &&
        requestStatus !== REQUEST_STATUSES.SESSION_COMPLETED && (
          <ActionSection
            status={requestStatus}
            delivery={delivery}
            requestId={requestId}
            otherUserName={otherUser.name}
            onAccept={onAccept}
            onDecline={() => setIsDeclineModalOpen(true)}
            onCancel={onCancel}
            onMarkDone={onMarkDone}
            onConfirm={onConfirm}
          />
        )}

      {/* Status display for completed or declined */}
      {requestStatus === REQUEST_STATUSES.SESSION_COMPLETED && (
        <ActionSection
          status={requestStatus}
          delivery={delivery}
          requestId={requestId}
          otherUserName={otherUser.name}
        />
      )}

      {/* XP Badge - positioned absolutely in top-right */}
      <div
        className="absolute px-[12px] right-[-1px] rounded-bl-[8px] top-[-1px] flex items-center justify-end"
        style={badgeStyle}
      >
        <p className="font-bold text-[14px] text-white leading-[1.5]">
          {xpPoints} XP
        </p>
      </div>

      {/* Decline Modal */}
      <Modal
        isOpen={isDeclineModalOpen}
        onClose={() => setIsDeclineModalOpen(false)}
      >
        <ModalTitle>
          Decline {type === "skillswap" ? "Skillswap" : "Handshake"} with{" "}
          {otherUser.name}
        </ModalTitle>
        <textarea
          value={declineMessage}
          onChange={(e) => setDeclineMessage(e.target.value)}
          placeholder="type message"
          className="w-full px-[12px] py-[8px] bg-[#edf1f4] rounded-[8px] text-[14px] font-medium text-black placeholder-[#00000066] focus:outline-none focus:ring-2 focus:ring-[#004780]"
          rows="4"
        />
        <ModalActions>
          <Button
            onClick={() => {
              if (onDecline) onDecline(requestId, declineMessage);
              setIsDeclineModalOpen(false);
              setDeclineMessage("");
            }}
            className="bg-[#004780] hover:bg-[#003580] text-white"
          >
            Send Message
          </Button>
          <Button
            variant="outline"
            onClick={() => setIsDeclineModalOpen(false)}
          >
            Cancel
          </Button>
        </ModalActions>
      </Modal>
    </div>
  );
};
