/**
 * ProgressBar Component - For displaying level and XP progress
 *
 * @param {number} currentXP - Current experience points
 * @param {number} maxXP - Maximum experience points for the level
 * @param {number} level - Current level
 * @param {boolean} showLabel - Show/hide the level and XP label
 */
export const ProgressBar = ({
  currentXP = 0,
  maxXP = 1000,
  level = 0,
  showLabel = true,
}) => {
  // Calculate the percentage of progress
  const progressPercentage = Math.min((currentXP / maxXP) * 100, 100);

  return (
    <div className="flex gap-3 items-center">
      {showLabel && (
        <p className="text-base font-bold leading-[1.5] text-black">
          Level {level}
        </p>
      )}

      {/* Progress Bar */}
      <div className="border border-[rgba(0,0,0,0.15)] h-4 rounded-lg overflow-hidden flex-shrink-0 w-[79px] bg-white">
        <div
          className="bg-[#06b46f] h-full transition-all duration-300 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {showLabel && (
        <p className="text-base font-bold leading-[1.5] text-black">
          <span>{currentXP} </span>
          <span className="text-[rgba(0,0,0,0.6)]">/{maxXP} XP</span>
        </p>
      )}
    </div>
  );
};
