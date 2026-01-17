import { useParams } from "react-router-dom";
import { Header } from "../../../components/layout/Header.jsx";
import { ProfileHeader } from "../components/ProfileHeader.jsx";
import { StatsCard } from "../components/StatsCard.jsx";
import { SkillsSection } from "../components/SkillsSection.jsx";
import { useAuth } from "../../../auth/useAuth.js";
import { useUserProfile } from "../hooks.js";
import {
  TrophyIcon,
  HandRaisedIcon,
  AcademicCapIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";
import { Loader2 } from "lucide-react";

export const ProfilePage = () => {
  const { userId } = useParams();
  const { user: loggedInUser } = useAuth();

  // Use userId from params, or fall back to logged-in user's ID
  const profileUserId = userId || loggedInUser?.id;

  // Determine if viewing own profile
  const isOwnProfile = loggedInUser?.id === profileUserId;

  // Fetch user profile from API
  const {
    data: profileResponse,
    isLoading,
    error,
  } = useUserProfile(profileUserId);

  const userProfile = profileResponse?.success
    ? profileResponse.data
    : null;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="container mx-auto px-8 py-8 max-w-[1200px]">
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-[#004780]" />
          </div>
        </main>
      </div>
    );
  }

  if (error || !userProfile) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="container mx-auto px-8 py-8 max-w-[1200px]">
          <div className="flex items-center justify-center py-12">
            <p className="text-red-500">
              {error?.message || "Failed to load profile"}
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="container mx-auto px-8 py-8 max-w-[1200px]">
        <div className="bg-[#edf1f4] rounded-xl p-6 flex flex-col gap-6">
          {/* Profile Header */}
          <ProfileHeader user={userProfile} showEmail={isOwnProfile} />

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatsCard
              icon={TrophyIcon}
              label="Total XP"
              value={userProfile.xp || 0}
              color="#fbbf24"
            />
            <StatsCard
              icon={HandRaisedIcon}
              label="Handshakes Completed"
              value={userProfile.handshakesCompleted || 0}
              color="#0f74dc"
            />
            <StatsCard
              icon={AcademicCapIcon}
              label="Level"
              value={Math.floor((userProfile.xp || 0) / 1000)}
              color="#4b24e9"
            />
          </div>

          {/* Skills Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <SkillsSection
              title="Strengths"
              skills={userProfile.strengths || []}
              emptyMessage="No strengths added yet"
            />
            <SkillsSection
              title="Learning Goals"
              skills={userProfile.learningNeeds || []}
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
