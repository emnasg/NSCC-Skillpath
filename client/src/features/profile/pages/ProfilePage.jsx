import { useParams } from "react-router-dom";
import { Header } from "../../../components/layout/Header.jsx";
import { ProfileHeader } from "../components/ProfileHeader.jsx";
import { StatsCard } from "../components/StatsCard.jsx";
import { SkillsSection } from "../components/SkillsSection.jsx";
import { useAuth } from "../../../auth/useAuth.js";
import {
  TrophyIcon,
  HandRaisedIcon,
  AcademicCapIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";

// Dummy data matching backend getUserProfile response structure
const dummyUsers = {
  user123: {
    id: "user123",
    email: "alice.johnson@nscc.ca",
    username: "alicej",
    firstName: "Alice",
    lastName: "Johnson",
    xp: 1250,
    handshakesCompleted: 8,
    createdAt: "2025-09-15T14:30:00.000Z",
    strengths: [
      { id: "us1", skillId: "skill1", skillName: "JavaScript" },
      { id: "us2", skillId: "skill2", skillName: "React" },
      { id: "us3", skillId: "skill3", skillName: "Git" },
      { id: "us4", skillId: "skill4", skillName: "HTML/CSS" },
      { id: "us5", skillId: "skill5", skillName: "Tailwind CSS" },
    ],
    learningNeeds: [
      { id: "us6", skillId: "skill6", skillName: "SQL" },
      { id: "us7", skillId: "skill7", skillName: "Python" },
      { id: "us8", skillId: "skill8", skillName: "Node.js" },
      { id: "us9", skillId: "skill9", skillName: "PostgreSQL" },
    ],
  },
  user456: {
    id: "user456",
    email: "bob.smith@nscc.ca",
    username: "bobsmith",
    firstName: "Bob",
    lastName: "Smith",
    xp: 2400,
    handshakesCompleted: 15,
    createdAt: "2025-08-20T10:15:00.000Z",
    strengths: [
      { id: "us10", skillId: "skill10", skillName: "Python" },
      { id: "us11", skillId: "skill11", skillName: "Django" },
      { id: "us12", skillId: "skill12", skillName: "PostgreSQL" },
      { id: "us13", skillId: "skill13", skillName: "Docker" },
    ],
    learningNeeds: [
      { id: "us14", skillId: "skill14", skillName: "React" },
      { id: "us15", skillId: "skill15", skillName: "TypeScript" },
      { id: "us16", skillId: "skill16", skillName: "AWS" },
    ],
  },
  user789: {
    id: "user789",
    email: "frank.chen@nscc.ca",
    username: "frankc",
    firstName: "Frank",
    lastName: "Chen",
    xp: 3800,
    handshakesCompleted: 22,
    createdAt: "2025-07-10T16:45:00.000Z",
    strengths: [
      { id: "us17", skillId: "skill17", skillName: "Java" },
      { id: "us18", skillId: "skill18", skillName: "Spring Boot" },
      { id: "us19", skillId: "skill19", skillName: "Kubernetes" },
      { id: "us20", skillId: "skill20", skillName: "AWS" },
      { id: "us21", skillId: "skill21", skillName: "Microservices" },
    ],
    learningNeeds: [
      { id: "us22", skillId: "skill22", skillName: "GraphQL" },
      { id: "us23", skillId: "skill23", skillName: "React Native" },
    ],
  },
  user101: {
    id: "user101",
    email: "sarah.williams@nscc.ca",
    username: "sarahw",
    firstName: "Sarah",
    lastName: "Williams",
    xp: 950,
    handshakesCompleted: 4,
    createdAt: "2025-10-05T09:30:00.000Z",
    strengths: [
      { id: "us24", skillId: "skill24", skillName: "UI/UX Design" },
      { id: "us25", skillId: "skill25", skillName: "Figma" },
      { id: "us26", skillId: "skill26", skillName: "HTML/CSS" },
    ],
    learningNeeds: [
      { id: "us27", skillId: "skill27", skillName: "JavaScript" },
      { id: "us28", skillId: "skill28", skillName: "React" },
      { id: "us29", skillId: "skill29", skillName: "Vue.js" },
      { id: "us30", skillId: "skill30", skillName: "Tailwind CSS" },
    ],
  },
};

export const ProfilePage = () => {
  const { userId } = useParams();
  const { user: loggedInUser } = useAuth();

  // Use userId from params, or fall back to logged-in user's ID
  const profileUserId = userId || loggedInUser?.id;

  // Determine if viewing own profile
  const isOwnProfile = loggedInUser?.id === profileUserId;

  // TODO: Fetch user profile from API based on profileUserId
  // For now, select from dummy data based on profileUserId
  const dummyUserProfile = dummyUsers[profileUserId] || dummyUsers["user123"];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="container mx-auto px-8 py-8 max-w-[1200px]">
        <div className="bg-[#edf1f4] rounded-xl p-6 flex flex-col gap-6">
          {/* Profile Header */}
          <ProfileHeader user={dummyUserProfile} showEmail={isOwnProfile} />

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatsCard
              icon={TrophyIcon}
              label="Total XP"
              value={dummyUserProfile.xp}
              color="#fbbf24"
            />
            <StatsCard
              icon={HandRaisedIcon}
              label="Handshakes Completed"
              value={dummyUserProfile.handshakesCompleted}
              color="#0f74dc"
            />
            <StatsCard
              icon={AcademicCapIcon}
              label="Level"
              value={Math.floor(dummyUserProfile.xp / 1000)}
              color="#4b24e9"
            />
          </div>

          {/* Skills Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <SkillsSection
              title="Strengths"
              skills={dummyUserProfile.strengths}
              emptyMessage="No strengths added yet"
            />
            <SkillsSection
              title="Learning Goals"
              skills={dummyUserProfile.learningNeeds}
              emptyMessage="No learning goals added yet"
            />
          </div>

          {/* Send Request Button (only for other users) */}
          {!isOwnProfile && (
            <div className="flex justify-center">
              <button className="flex items-center gap-2 px-6 py-3 bg-[#004780] text-white font-bold rounded-lg hover:bg-[#003560] transition-colors">
                <PaperAirplaneIcon className="h-5 w-5" />
                Send Handshake Request
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
