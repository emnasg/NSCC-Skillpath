import { BellIcon } from "@heroicons/react/24/outline";
import { Button } from "./button.jsx";

/**
 * ActivityBell Component - Notification bell with unread indicator
 *
 * @param {boolean} hasUnread - Whether there are unread notifications
 * @param {function} onClick - Callback when bell is clicked
 */
export const ActivityBell = ({ hasUnread = false, onClick }) => {
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onClick}
      className="relative"
      aria-label="View activity"
    >
      <BellIcon className="w-6 h-6" />

      {/* Red dot indicator for unread state */}
      {hasUnread && (
        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
      )}
    </Button>
  );
};
