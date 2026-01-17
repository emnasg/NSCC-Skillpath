/**
 * MessageBox Component - Reusable text area for messages
 * Used in request modals and onboarding flows
 */
export const MessageBox = ({
  label = "Message",
  value = "",
  onChange,
  placeholder = "type message",
  defaultMessage = "",
  readOnly = false,
  rows = 6,
}) => {
  const displayValue = value || defaultMessage;

  return (
    <div className="flex flex-col gap-[8px] w-full">
      {label && (
        <label className="text-[16px] font-medium leading-[1.5] text-black h-[24px]">
          {label}
        </label>
      )}
      <textarea
        value={displayValue}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        readOnly={readOnly}
        rows={rows}
        className="bg-[#edf1f4] p-[12px] rounded-[8px] text-[16px] font-semibold leading-[1.5] text-[rgba(0,0,0,0.8)] placeholder:text-[rgba(0,0,0,0.4)] w-full resize-none focus:outline-none focus:ring-2 focus:ring-[#004780]"
      />
    </div>
  );
};

/**
 * Generate default message for handshake/skillswap requests
 */
export const generateRequestMessage = ({
  senderName = "[personA]",
  receiverName = "[personB]",
  learningSkills = ["[matching skill1]", "[matching skill 2]"],
  offeringSkills = ["[offer match 1]", "[offer match 2]"],
}) => {
  const learning = learningSkills.join(", and ");
  const offering = offeringSkills.join(", and ");

  return `Hello ${receiverName}! I'm ${senderName}, and I believe we have complementary skills. I'm learning ${learning}, and could use your help, while I can offer you my ${offering} expertise. Want to make this work?`;
};
