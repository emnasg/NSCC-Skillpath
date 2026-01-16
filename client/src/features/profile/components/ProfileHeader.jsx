import { useMemo } from "react";

export const ProfileHeader = ({ user, showEmail = true }) => {
  // Generate consistent avatar based on username
  const avatarUrl = useMemo(() => {
    const seed = user?.username || "default";
    return `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=${seed}`;
  }, [user?.username]);

  const displayName =
    user?.firstName && user?.lastName
      ? `${user.firstName} ${user.lastName}`
      : user?.username || "User";

  return (
    <div className="flex gap-6 items-start w-full">
      {/* Avatar */}
      <img
        src={avatarUrl}
        alt={displayName}
        className="w-24 h-24 rounded-2xl border-2 border-[rgba(0,0,0,0.1)] flex-shrink-0"
      />

      {/* User Info */}
      <div className="flex flex-col gap-2 flex-1">
        <h1 className="text-[32px] font-black text-black tracking-tight leading-[1.2]">
          {displayName}
        </h1>
        {user?.username && (
          <p className="text-lg font-medium text-[rgba(0,0,0,0.6)]">
            @{user.username}
          </p>
        )}
        {user?.bio && (
          <p className="text-base font-medium text-[rgba(0,0,0,0.7)] mt-2 leading-[1.5]">
            {user.bio}
          </p>
        )}
        {showEmail && user?.email && (
          <p className="text-sm font-medium text-[rgba(0,0,0,0.5)] mt-1">
            {user.email}
          </p>
        )}
      </div>
    </div>
  );
};
