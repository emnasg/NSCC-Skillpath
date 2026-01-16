import { Button } from "./button.jsx";
import { SwatchIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { useMemo } from "react";

export function ProfileCard({
  username = "username",
  bio = "bio",
  canTeach = "teach skills",
  wantsToLearn = "learn skills",
  type = "handshake",
  // userId = "user-123",
  onHandshake = () => {},
  onSkillSwap = () => {},
}) {
  const isHandshake = type === "handshake";
  const isSkillswap = type === "skillswap";

  // Generate a random seed once per component instance
  const randomSeed = useMemo(
    () => Math.random().toString(36).substring(2, 15),
    []
  );

  const avatarUrl = `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=${randomSeed}`;

  return (
    <div
      className={`flex flex-col gap-[24px] items-start p-[12px] rounded-[12px] ${
        isHandshake
          ? "bg-[#e2f5fe]"
          : isSkillswap
          ? "bg-[#f4f1ff] shadow-[0px_0px_0px_2px_rgba(109,74,249,0.45),0px_1px_2px_0px_rgba(0,0,0,0.1),0px_0px_0px_0.5px_rgba(0,0,0,0.15)]"
          : ""
      }`}
    >
      {/* Header with Avatar and Username */}
      <div className="flex gap-[12px] items-center w-full">
        <img
          src={avatarUrl}
          alt={username}
          className="w-[48px] h-[48px] rounded-[8px] border border-[rgba(0,0,0,0.1)] flex-shrink-0"
        />
        <h3 className="text-[20px] font-extrabold leading-[1.5] text-black flex-1">
          {username}
        </h3>
      </div>

      {/* Bio */}
      <p className="text-[16px] font-medium leading-[1.5] text-[rgba(0,0,0,0.6)] w-full">
        {bio}
      </p>

      {/* Skills Section */}
      <div className="flex flex-col gap-[12px] w-full">
        <div className="bg-[rgba(0,0,0,0.15)] h-px w-full" />

        <div className="flex flex-col">
          <p className="text-[16px] font-bold leading-[1.5] text-black">
            Can teach
          </p>
          <p className="text-[16px] font-medium leading-[1.5] text-[rgba(0,0,0,0.6)]">
            {canTeach}
          </p>
        </div>

        <div className="bg-[rgba(0,0,0,0.15)] h-px w-full" />

        <div className="flex flex-col">
          <p className="text-[16px] font-bold leading-[1.5] text-black">
            Wants to learn
          </p>
          <p className="text-[16px] font-medium leading-[1.5] text-[rgba(0,0,0,0.6)]">
            {wantsToLearn}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full">
        {isHandshake && (
          <Button
            variant="secondary"
            className="flex gap-[8px]"
            onClick={onHandshake}
          >
            <SwatchIcon className="w-[24px] h-[24px]" />
            Initiate Handshake
          </Button>
        )}

        {isSkillswap && (
          <button
            onClick={onSkillSwap}
            className="flex gap-[8px] items-center justify-center px-[12px] py-[8px] rounded-[8px] bg-white text-black font-bold text-[16px] leading-[1.5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(102,177,255,0.69)] hover:bg-[#f9f9f9]"
            style={{
              background: 'linear-gradient(white, white) padding-box, linear-gradient(90deg, #004780 0%, #6D4AF9 100%) border-box',
              border: '1px solid transparent'
            }}
          >
            <SparklesIcon className="w-[24px] h-[24px]" />
            Skill Swap
          </button>
        )}
      </div>
    </div>
  );
}
