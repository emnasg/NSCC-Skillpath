import {
  SparklesIcon,
  SwatchIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";

const getCardStyles = (status, isSkillSwap) => {
  // Skillswap has special styling
  if (status === "PENDING" && isSkillSwap) {
    return {
      bg: "bg-white",
      border: "border-[#4b24e9]",
      badgeBg: "bg-[#4b24e9]",
      icon: SparklesIcon,
      xp: 300,
    };
  }

  switch (status) {
    case "PENDING":
      return {
        bg: "bg-white",
        border: "border-[#147eea]",
        badgeBg: "bg-[#0f74dc]",
        icon: SwatchIcon,
        xp: 100,
      };
    case "ACCEPTED":
    case "AWAITING_LEARNER_CONFIRMATION":
      return {
        bg: "bg-white",
        border: "border-[#147eea]",
        badgeBg: "bg-[#0f74dc]",
        icon: SwatchIcon,
        xp: 100,
      };
    case "COMPLETED":
      return {
        bg: "bg-white",
        border: "border-[#057f46]",
        badgeBg: "bg-[#057f46]",
        icon: CheckCircleIcon,
        xp: 100,
      };
    case "DECLINED":
    case "CANCELLED":
      return {
        bg: "bg-white",
        border: "border-[#dd0841]",
        badgeBg: "bg-[#dd0841]",
        icon: XCircleIcon,
        xp: 100,
      };
    default:
      return {
        bg: "bg-white",
        border: "border-[#147eea]",
        badgeBg: "bg-[#0f74dc]",
        icon: SwatchIcon,
        xp: 100,
      };
  }
};

const ActivityCard = ({ handshake, onAccept, onDecline, onMarkDone }) => {
  const { status, isSkillSwap, direction, message, otherUser } = handshake;
  const styles = getCardStyles(status, isSkillSwap);

  // Determine title based on status and direction
  let title;
  if (status === "PENDING") {
    if (direction === "received") {
      title = `${otherUser.name} initiated a ${
        isSkillSwap ? "Skillswap" : "Handshake"
      } request`;
    } else {
      title = `Sent a ${isSkillSwap ? "Skillswap" : "Handshake"} request to ${
        otherUser.name
      }`;
    }
  } else if (status === "ACCEPTED") {
    if (direction === "received") {
      title = `Accepted ${
        isSkillSwap ? "Skillswap" : "Handshake"
      } request with ${otherUser.name}`;
    } else {
      title = `${otherUser.name} accepted your ${
        isSkillSwap ? "Skillswap" : "Handshake"
      } request`;
    }
  } else if (status === "AWAITING_LEARNER_CONFIRMATION") {
    if (direction === "sent") {
      title = `Session with ${otherUser.name} is ready to confirm`;
    } else {
      title = `Marked session as done with ${otherUser.name}`;
    }
  } else if (status === "COMPLETED") {
    title = `Completed ${
      isSkillSwap ? "Skillswap" : "Handshake"
    } session with ${otherUser.name}`;
  } else if (status === "DECLINED" || status === "CANCELLED") {
    if (direction === "received") {
      title = `Declined ${
        isSkillSwap ? "Skillswap" : "Handshake"
      } request with ${otherUser.name}`;
    } else {
      title = `${otherUser.name} rejected your ${
        isSkillSwap ? "Skillswap" : "Handshake"
      } request`;
    }
  }

  // Determine status text
  let statusText;
  if (status === "PENDING" && direction === "sent") {
    statusText = `Awaiting Confirmation from ${otherUser.name}`;
  } else if (status === "ACCEPTED" && direction === "sent") {
    statusText = `Waiting for ${otherUser.name} to mark session as done`;
  } else if (
    status === "AWAITING_LEARNER_CONFIRMATION" &&
    direction === "received"
  ) {
    statusText = `Awaiting Confirmation from ${otherUser.name}`;
  } else if (status === "COMPLETED") {
    statusText = "Session Completed";
  }

  const showActions = status === "PENDING" && direction === "received";
  const showMarkDone =
    (status === "ACCEPTED" && direction === "received") ||
    (status === "AWAITING_LEARNER_CONFIRMATION" && direction === "sent");
  const showStatus =
    (status === "PENDING" && direction === "sent") ||
    (status === "ACCEPTED" && direction === "sent") ||
    (status === "AWAITING_LEARNER_CONFIRMATION" && direction === "received") ||
    status === "COMPLETED";

  return (
    <div
      className={`${styles.bg} border ${styles.border} border-solid flex flex-col gap-2 overflow-hidden p-5 rounded-lg w-full relative`}
    >
      <div className="flex gap-2 items-center w-full">
        <styles.icon className="w-6 h-6 text-black" />
        <p className="flex-1 font-bold leading-[1.5] text-base text-black whitespace-pre-wrap">
          {title}
        </p>
      </div>

      <p className="font-medium leading-[1.5] text-base text-[rgba(0,0,0,0.6)] whitespace-pre-wrap">
        {message}
      </p>

      {showActions && (
        <div className="flex font-bold gap-6 h-6 justify-end leading-[1.5] text-base text-black w-full">
          <p className="cursor-pointer" onClick={onAccept}>
            Accept{" "}
          </p>
          <p className="cursor-pointer" onClick={onDecline}>
            Decline
          </p>
        </div>
      )}

      {showMarkDone && (
        <div className="flex h-6 justify-end w-full">
          <p
            className="font-bold leading-[1.5] text-base cursor-pointer"
            onClick={onMarkDone}
          >
            {status === "AWAITING_LEARNER_CONFIRMATION" && direction === "sent"
              ? "Confirm Session"
              : "Mark Session as Done"}
          </p>
        </div>
      )}

      {showStatus && statusText && (
        <div className="flex h-6 justify-end w-full">
          <p
            className={`font-bold leading-[1.5] text-base ${
              status === "AWAITING_LEARNER_CONFIRMATION" &&
              direction === "received"
                ? "italic text-[rgba(0,0,0,0.6)]"
                : status === "PENDING" && direction === "sent"
                ? "text-[rgba(0,0,0,0.3)]"
                : status === "ACCEPTED" && direction === "sent"
                ? "text-[rgba(0,0,0,0.3)]"
                : "text-[rgba(0,0,0,0.6)]"
            }`}
          >
            {statusText}
          </p>
        </div>
      )}

      <div
        className={`absolute ${styles.badgeBg} flex justify-end px-3 py-0 right-[-1px] rounded-bl-lg top-[-1px]`}
      >
        <p className="font-bold leading-[1.5] text-sm text-white">
          {styles.xp} XP
        </p>
      </div>
    </div>
  );
};

export const Activity = ({ handshakes, onAccept, onDecline, onMarkDone }) => {
  return (
    <div className="flex flex-col gap-4 w-full">
      {handshakes.map((handshake) => (
        <ActivityCard
          key={handshake.id}
          handshake={handshake}
          onAccept={() => onAccept(handshake.id)}
          onDecline={() => onDecline(handshake.id)}
          onMarkDone={() => onMarkDone(handshake.id)}
        />
      ))}
    </div>
  );
};
