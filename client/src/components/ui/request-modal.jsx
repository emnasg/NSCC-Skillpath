import { useState, useEffect } from "react";
import { Modal, ModalTitle, ModalActions } from "./modal.jsx";
import { MessageBox, generateRequestMessage } from "./message-box.jsx";
import { Button } from "./button.jsx";
import { handshakesApi } from "../../features/handshakes/api.js";
import { SparklesIcon } from "@heroicons/react/24/outline";
import { toast } from "../../utils/toast.js";

/**
 * RequestModal Component - For initiating or declining handshakes/skillswaps
 *
 * @param {boolean} isOpen - Controls modal visibility
 * @param {function} onClose - Callback when modal closes
 * @param {function} onSubmit - Callback when form is submitted with message
 * @param {"initiate" | "decline"} type - Type of request
 * @param {"handshake" | "skillswap"} requestType - Handshake or skillswap
 * @param {string} userName - Name of the user being interacted with
 * @param {string} receiverId - Receiver user ID (for Magic Write)
 * @param {object} matchData - Optional data for generating default message
 */
export const RequestModal = ({
  isOpen,
  onClose,
  onSubmit,
  type = "initiate",
  requestType = "handshake",
  userName = "User",
  receiverId = null,
  matchData = null,
}) => {
  const [message, setMessage] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const isInitiate = type === "initiate";
  const actionLabel = requestType === "skillswap" ? "Skill Swap" : "Handshake";

  const title = isInitiate
    ? `Initiate ${actionLabel} with ${userName}`
    : `Decline ${actionLabel} with ${userName}`;

  // Reset message when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setMessage("");
    } else if (isInitiate && matchData && !message) {
      // Only set default message if no message exists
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
  }, [isOpen, isInitiate, matchData, userName]);

  /**
   * Handle Magic Write - Generate AI icebreaker message
   */
  const handleMagicWrite = async () => {
    if (!receiverId) {
      toast.error("Receiver ID is required for Magic Write");
      return;
    }

    try {
      setIsGenerating(true);
      const response = await handshakesApi.generateMessage(receiverId);
      
      if (response.success && response.data?.message) {
        setMessage(response.data.message);
        toast.success("Message generated successfully!");
      } else {
        toast.error("Failed to generate message");
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Failed to generate message";
      toast.error(errorMessage);
      console.error("Error generating message:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = () => {
    if (!message.trim()) {
      toast.error("Please enter a message");
      return;
    }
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

      <div className="flex flex-col gap-2 w-full">
        <MessageBox
          value={message}
          onChange={setMessage}
          placeholder="type message"
          readOnly={false}
        />
        
        {/* Magic Write button - only show for initiate type */}
        {isInitiate && receiverId && (
          <div className="flex justify-end">
            <Button
              variant="secondary"
              onClick={handleMagicWrite}
              disabled={isGenerating}
              className="flex items-center gap-2"
            >
              <SparklesIcon className="w-4 h-4" />
              {isGenerating ? "Generating..." : "Magic Write"}
            </Button>
          </div>
        )}
      </div>

      <ModalActions>
        <Button variant="default" onClick={handleSubmit}>
          Send
        </Button>
        <Button variant="secondary" onClick={handleCancel}>
          Cancel
        </Button>
      </ModalActions>
    </Modal>
  );
};
