import { Button } from "./button.jsx";
import { SwatchIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { useMemo } from "react";

export function ProfileCard({
  username = "username",
  bio = "bio",
  canTeach = "teach skills",
  wantsToLearn = "learn skills",
  allSkills = null,
  allLearningNeeds = null, 
  type = "handshake",
  userId = null,
  onHandshake = () => {},
  onSkillSwap = () => {},
}) {
  const isHandshake = type === "handshake";
  const isSkillswap = type === "skillswap";

  // Generate a consistent seed based on userId or random
  const randomSeed = useMemo(
    () => userId || Math.random().toString(36).substring(2, 15),
    [userId]
  );

  const avatarUrl = `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=${randomSeed}`;

  // Use allSkills if provided
  const skillsToDisplay = allSkills && Array.isArray(allSkills) 
    ? allSkills 
    : [{ name: canTeach, isMatched: false }];

  // Use allLearningNeeds if provided
  const learningNeedsToDisplay = allLearningNeeds && Array.isArray(allLearningNeeds) && allLearningNeeds.length > 0
    ? allLearningNeeds
    : wantsToLearn !== "N/A" && wantsToLearn
    ? [{ name: wantsToLearn, isMatched: false }]
    : [];

  return (
    <div
      className={`flex flex-col gap-[24px] items-start p-[12px] rounded-[12px] h-full ${
        isHandshake
          ? "bg-[#edf1f4]"
          : isSkillswap
          ? "bg-white"
          : ""
      }`}
      style={
        isSkillswap
          ? {
              background:
                'linear-gradient(white, white) padding-box, linear-gradient(180deg, rgba(249,116,116,1) 0%, rgba(107,164,250,1) 50%, rgba(237,197,38,1) 100%) border-box',
              border: '2px solid transparent',
            }
          : {}
      }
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
      <div className="flex flex-col gap-[12px] w-full flex-1">
        <div className="bg-[rgba(0,0,0,0.15)] h-px w-full" />

        <div className="flex flex-col gap-2">
          <p className="text-[16px] font-bold leading-[1.5] text-black">
            Can teach
          </p>
          <div className="flex flex-wrap gap-2">
            {skillsToDisplay.map((skill, index) => (
              <span
                key={skill.id || index}
                className={`text-[16px] font-medium leading-[1.5] px-2 py-1 rounded ${
                  skill.isMatched
                    ? "bg-[#004780] text-white font-bold"
                    : "bg-[rgba(0,0,0,0.1)] text-[rgba(0,0,0,0.6)]"
                }`}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-[rgba(0,0,0,0.15)] h-px w-full" />

        <div className="flex flex-col gap-2">
          <p className="text-[16px] font-bold leading-[1.5] text-black">
            Wants to learn
          </p>
          {learningNeedsToDisplay.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {learningNeedsToDisplay.map((skill, index) => (
                <span
                  key={skill.id || index}
                  className={`text-[16px] font-medium leading-[1.5] px-2 py-1 rounded ${
                    skill.isMatched
                      ? "bg-[#004780] text-white font-bold"
                      : "bg-[rgba(0,0,0,0.1)] text-[rgba(0,0,0,0.6)]"
                  }`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-[16px] font-medium leading-[1.5] text-[rgba(0,0,0,0.6)]">
              N/A
            </p>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full mt-auto">
        {isHandshake && (
          <Button
            className="flex gap-[8px] justify-center"
            onClick={onHandshake}
          >
            <SwatchIcon className="w-[24px] h-[24px]" />
            Initiate Handshake
          </Button>
        )}

        {isSkillswap && (
          <button
            onClick={onSkillSwap}
            className="flex gap-[8px] items-center justify-center px-[12px] py-[8px] rounded-[8px] bg-white text-black font-bold text-[16px] leading-[1.5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004780] hover:bg-[#f9f9f9]"
            style={{
              background: 'linear-gradient(white, white) padding-box, linear-gradient(180deg, rgba(0,71,128, 1) 0%, rgba(249,99,228, 1) 50%, rgba(126,99,249,1) 100%) border-box',
              border: '2px solid transparent'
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
