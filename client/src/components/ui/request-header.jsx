import { SparklesIcon, SwatchIcon } from "@heroicons/react/24/outline";
import { REQUEST_TYPES } from "./requestStatus.js";

/**
 * RequestHeader Component
 * Displays the header with status icon and request title
 */
export const RequestHeader = ({
  title,
  type = REQUEST_TYPES.SKILLSWAP,
  iconColor,
}) => {
  const iconClass = "w-[24px] h-[24px]";

  const getTypeIcon = () => {
    const iconStyle = iconColor ? { color: iconColor } : {};
    return type === REQUEST_TYPES.SKILLSWAP ? (
      <SparklesIcon className={iconClass} style={iconStyle} />
    ) : (
      <SwatchIcon className={iconClass} style={iconStyle} />
    );
  };

  return (
    <div className="flex gap-[8px] items-center w-full flex-1">
      {getTypeIcon()}
      <p className="flex-1 font-bold text-[16px] leading-[1.5] text-black">
        {title}
      </p>
    </div>
  );
};
