import { useState } from "react";
import { ProfileCard } from "../../components/ui/profile.jsx";
import { RequestModal } from "../../components/ui/request-modal.jsx";

const matchingData = [
  {
    id: 1,
    username: "Alex Chen",
    bio: "Full-stack developer passionate about learning design",
    canTeach: "JavaScript, React, Node.js",
    wantsToLearn: "UI/UX Design, Figma",
    type: "handshake",
  },
  {
    id: 2,
    username: "Jordan Smith",
    bio: "Designer looking to expand technical skills",
    canTeach: "Graphic Design, Branding, Figma",
    wantsToLearn: "Frontend Development, CSS",
    type: "skillswap",
  },
  {
    id: 3,
    username: "Casey Williams",
    bio: "Backend specialist interested in web design",
    canTeach: "Python, PostgreSQL, APIs",
    wantsToLearn: "Web Design, HTML/CSS",
    type: "handshake",
  },
  {
    id: 4,
    username: "Morgan Davis",
    bio: "Creative coder exploring new tech stacks",
    canTeach: "TypeScript, Testing, DevOps",
    wantsToLearn: "Three.js, WebGL",
    type: "handshake",
  },
];

export const MatchingList = () => {
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: "initiate",
    requestType: "handshake",
    userName: "",
    userId: null,
  });

  const handleOpenModal = (user, requestType, actionType) => {
    setModalState({
      isOpen: true,
      type: actionType,
      requestType: requestType,
      userName: user.username,
      userId: user.id,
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

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {matchingData.map((user) => (
          <ProfileCard
            key={user.id}
            username={user.username}
            bio={user.bio}
            canTeach={user.canTeach}
            wantsToLearn={user.wantsToLearn}
            type={user.type}
            onHandshake={() => handleOpenModal(user, "handshake", "initiate")}
            onSkillSwap={() => handleOpenModal(user, "skillswap", "initiate")}
          />
        ))}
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
          learningSkills: ["React", "Design"],
          offeringSkills: ["Python", "Backend"],
        }}
      />
    </>
  );
};
