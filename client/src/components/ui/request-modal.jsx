import { useState, useEffect } from "react";
import { Modal, ModalTitle, ModalActions } from "./modal.jsx";
import { MessageBox, generateRequestMessage } from "./message-box.jsx";
import { Button } from "./button.jsx";

/**
 * RequestModal Component - For initiating or declining handshakes/skillswaps
 *
 * @param {boolean} isOpen - Controls modal visibility
 * @param {function} onClose - Callback when modal closes
 * @param {function} onSubmit - Callback when form is submitted with message
 * @param {"initiate" | "decline"} type - Type of request
 * @param {"handshake" | "skillswap"} requestType - Handshake or skillswap
 * @param {string} userName - Name of the user being interacted with
 * @param {object} matchData - Optional data for generating default message
 */
export const RequestModal = ({
  isOpen,
  onClose,
  onSubmit,
  type = "initiate",
  requestType = "handshake",
  userName = "User",
  matchData = null,
}) => {
  const [message, setMessage] = useState("");

  const isInitiate = type === "initiate";
  const actionLabel = requestType === "skillswap" ? "Skill Swap" : "Handshake";

  const title = isInitiate
    ? `Initiate ${actionLabel} with ${userName}`
    : `Decline ${actionLabel} with ${userName}`;

  // Generate default message for initiate type
  useEffect(() => {
    if (isInitiate && matchData) {
      const defaultMsg = generateRequestMessage({
        senderName: matchData.senderName,
        receiverName: userName,
        learningSkills: matchData.learningSkills,
        offeringSkills: matchData.offeringSkills,
      });
      setMessage(defaultMsg);
    } else if (!isInitiate) {
      setMessage("");
    }
  }, [isInitiate, matchData, userName]);

  const handleSubmit = () => {
    onSubmit?.(message);
    setMessage("");
    onClose?.();
  };

  const handleCancel = () => {
    setMessage("");
    onClose?.();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalTitle>{title}</ModalTitle>

      <MessageBox
        value={message}
        onChange={setMessage}
        placeholder="type message"
        readOnly={false}
      />

      <ModalActions>
        <Button variant="default" onClick={handleSubmit}>
          Send Message
        </Button>
        <Button variant="secondary" onClick={handleCancel}>
          Cancel
        </Button>
      </ModalActions>
    </Modal>
  );
};
