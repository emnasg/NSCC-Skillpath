const ACTIVITY_TYPES = {
  SKILLSWAP_PENDING: "skillswap_pending",
  HANDSHAKE_PENDING: "handshake_pending",
  HANDSHAKE_ACCEPTED: "handshake_accepted",
  HANDSHAKE_AWAITING: "handshake_awaiting",
  HANDSHAKE_COMPLETED: "handshake_completed",
  HANDSHAKE_DECLINED: "handshake_declined",
};

const getCardStyles = (type) => {
  switch (type) {
    case ACTIVITY_TYPES.SKILLSWAP_PENDING:
      return {
        bg: "bg-[#f4f1ff]",
        border: "border-[#4b24e9]",
        badgeBg: "bg-[#4b24e9]",
        icon: "https://www.figma.com/api/mcp/asset/9e9e75af-8065-459e-833e-8c1ebd8f096c",
        xp: 300,
      };
    case ACTIVITY_TYPES.HANDSHAKE_PENDING:
      return {
        bg: "bg-[#f1f8ff]",
        border: "border-[#147eea]",
        badgeBg: "bg-[#0f74dc]",
        icon: "https://www.figma.com/api/mcp/asset/39831afd-9703-4766-8cca-2f32c39c482f",
        xp: 100,
      };
    case ACTIVITY_TYPES.HANDSHAKE_ACCEPTED:
    case ACTIVITY_TYPES.HANDSHAKE_AWAITING:
      return {
        bg: "bg-[#f1f8ff]",
        border: "border-[#147eea]",
        badgeBg: "bg-[#0f74dc]",
        icon: "https://www.figma.com/api/mcp/asset/39831afd-9703-4766-8cca-2f32c39c482f",
        xp: 100,
      };
    case ACTIVITY_TYPES.HANDSHAKE_COMPLETED:
      return {
        bg: "bg-[#f1fff8]",
        border: "border-[#057f46]",
        badgeBg: "bg-[#057f46]",
        icon: "https://www.figma.com/api/mcp/asset/4611aba3-44bf-48f4-835e-42bc16d7aa7b",
        xp: 100,
      };
    case ACTIVITY_TYPES.HANDSHAKE_DECLINED:
      return {
        bg: "bg-[#fff1f1]",
        border: "border-[#dd0841]",
        badgeBg: "bg-[#dd0841]",
        icon: "https://www.figma.com/api/mcp/asset/bca868fe-1183-4234-8e23-de9b30512b5f",
        xp: 100,
      };
    default:
      return {
        bg: "bg-[#f1f8ff]",
        border: "border-[#147eea]",
        badgeBg: "bg-[#0f74dc]",
        icon: "https://www.figma.com/api/mcp/asset/39831afd-9703-4766-8cca-2f32c39c482f",
        xp: 100,
      };
  }
};

const ActivityCard = ({
  type,
  title,
  message,
  onAccept,
  onDecline,
  onMarkDone,
  statusText,
}) => {
  const styles = getCardStyles(type);

  const showActions =
    type === ACTIVITY_TYPES.SKILLSWAP_PENDING ||
    type === ACTIVITY_TYPES.HANDSHAKE_PENDING;
  const showMarkDone = type === ACTIVITY_TYPES.HANDSHAKE_ACCEPTED;
  const showStatus =
    type === ACTIVITY_TYPES.HANDSHAKE_AWAITING ||
    type === ACTIVITY_TYPES.HANDSHAKE_COMPLETED;

  return (
    <div
      className={`${styles.bg} border ${styles.border} border-solid flex flex-col gap-2 overflow-hidden p-5 rounded-lg w-full relative`}
    >
      <div className="flex gap-2 items-center w-full">
        <div className="w-6 h-6">
          <img
            alt="Activity icon"
            className="block max-w-none w-full h-full"
            src={styles.icon}
          />
        </div>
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
            className="font-bold leading-[1.5] text-base text-black cursor-pointer"
            onClick={onMarkDone}
          >
            Mark Session as Done
          </p>
        </div>
      )}

      {showStatus && statusText && (
        <div className="flex h-6 justify-end w-full">
          <p
            className={`font-bold leading-[1.5] text-base ${
              type === ACTIVITY_TYPES.HANDSHAKE_AWAITING
                ? "italic text-[rgba(0,0,0,0.6)]"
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

export const Activity = ({ activities, onAccept, onDecline, onMarkDone }) => {
  return (
    <div className="bg-[#e4f5fe] flex flex-col gap-6 p-6 rounded-xl">
      {/* Header Section */}
      <div className="flex items-start justify-between w-full">
        <h1 className="text-[28px] font-extrabold tracking-[-0.7px] leading-[1.8] text-black">
          Activity
        </h1>
        <div className="bg-[#b5e5fd] flex gap-2 h-12 items-center justify-center overflow-hidden px-3 py-3 rounded-xl">
          <div className="w-6 h-6">
            <img
              alt="Filter"
              className="block max-w-none w-full h-full"
              src="https://www.figma.com/api/mcp/asset/a9d33520-e116-48cb-a16f-691cbc6ebab7"
            />
          </div>
          <p className="font-medium leading-[1.5] text-base text-black">
            Pending
          </p>
        </div>
      </div>

      {/* Activity List */}
      <div className="flex flex-col gap-4 w-full">
        {activities.map((activity) => (
          <ActivityCard
            key={activity.id}
            type={activity.type}
            title={activity.title}
            message={activity.message}
            statusText={activity.statusText}
            onAccept={() => onAccept(activity.id)}
            onDecline={() => onDecline(activity.id)}
            onMarkDone={() => onMarkDone(activity.id)}
          />
        ))}
      </div>
    </div>
  );
};

export { ACTIVITY_TYPES };
