import { useState } from "react";
import { ProfileCard } from "./profile.jsx";
import { RequestModal } from "./request-modal.jsx";
import { useRecommendations } from "../../features/matching/hooks.js";
import { useAuth } from "../../auth/useAuth.js";
import { Loader2 } from "lucide-react";

export const MatchingList = ({ searchQuery = "" }) => {
  const { user } = useAuth();
  const {
    data: recommendations = [],
    isLoading,
    error,
  } = useRecommendations(user?.id);

  const [modalState, setModalState] = useState({
    isOpen: false,
    type: "initiate",
    requestType: "handshake",
    userName: "",
    userId: null,
    skillOffered: null,
    skillIcanTeach: null,
  });

  const handleOpenModal = (recommendation, requestType, actionType) => {
    setModalState({
      isOpen: true,
      type: actionType,
      requestType: requestType,
      userName: recommendation.name,
      userId: recommendation.userId,
      skillOffered: recommendation.skillOffered,
      skillIcanTeach: recommendation.skillSwapDetails?.skillIcanTeach || null,
    });
  };

  const handleCloseModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const handleSubmitModal = (message) => {
    console.log(
      `[${modalState.type}] ${modalState.requestType} with ${modalState.userName}:`,
      message
    );
    handleCloseModal();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-[#004780]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-red-500">
          Failed to load recommendations. Please try again.
        </p>
      </div>
    );
  }

  // Filter recommendations based on search query
  const filteredRecommendations = recommendations.filter((recommendation) => {
    if (!searchQuery.trim()) {
      return true;
    }

    const query = searchQuery.toLowerCase().trim();

    // Search in user name
    const nameMatch = recommendation.name?.toLowerCase().includes(query);

    // Search in bio
    const bioMatch = recommendation.bio?.toLowerCase().includes(query);

    // Search in all skills (can teach)
    const skillsMatch = recommendation.allSkills?.some((skill) =>
      skill.name?.toLowerCase().includes(query)
    );

    // Search in all learning needs (wants to learn)
    const learningNeedsMatch = recommendation.allLearningNeeds?.some((skill) =>
      skill.name?.toLowerCase().includes(query)
    );

    return nameMatch || bioMatch || skillsMatch || learningNeedsMatch;
  });

  if (recommendations.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-500">
          No recommendations available at the moment.
        </p>
      </div>
    );
  }

  if (filteredRecommendations.length === 0 && searchQuery.trim()) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-500">
          No results found for &quot;{searchQuery}&quot;.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {filteredRecommendations.map((recommendation) => {
          const type = recommendation.isSkillSwap ? "skillswap" : "handshake";
          const wantsToLearn = recommendation.isSkillSwap
            ? recommendation.skillSwapDetails?.skillIcanTeach?.name || "N/A"
            : "N/A";

          return (
            <ProfileCard
              key={recommendation.userId}
              userId={recommendation.userId}
              username={recommendation.name}
              bio={recommendation.bio || "No bio available"}
              canTeach={recommendation.skillOffered.name}
              allSkills={recommendation.allSkills || null}
              allLearningNeeds={recommendation.allLearningNeeds || null}
              wantsToLearn={wantsToLearn}
              type={type}
              onHandshake={() =>
                handleOpenModal(recommendation, "handshake", "initiate")
              }
              onSkillSwap={() =>
                handleOpenModal(recommendation, "skillswap", "initiate")
              }
            />
          );
        })}
      </div>

      <RequestModal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitModal}
        type={modalState.type}
        requestType={modalState.requestType}
        userName={modalState.userName}
        matchData={{
          senderName: "You",
          learningSkills: modalState.skillOffered
            ? [modalState.skillOffered.name]
            : [],
          offeringSkills: modalState.skillIcanTeach
            ? [modalState.skillIcanTeach.name]
            : [],
        }}
      />
    </>
  );
};
