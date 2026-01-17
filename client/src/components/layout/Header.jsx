import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button.jsx";
import { useAuth } from "../../auth/useAuth.js";
import { ProgressBar } from "./Progress.jsx";
import { ActivityBell } from "../ui/activity-bell.jsx";
import logo from "../../assets/logo.svg";
import { ROUTES } from "../../utils/constants.js";

export const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const maxXP = 1000;
  const userXP = user?.xp || 0;
  const userLevel = Math.floor(userXP / maxXP) || 0;
  const currentLevelXP = userXP % maxXP;

  return (
    <header>
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => navigate(ROUTES.DASHBOARD)}
        >
          <img src={logo} alt="NSCC SkillPath" className="h-8 w-auto" />
        </div>
        <div className="flex items-center gap-2">
          {user && (
            <span className="text-md text-muted-foreground font-bold">
              {user.firstName || user.lastname}
            </span>
          )}
          <ProgressBar
            currentXP={currentLevelXP}
            maxXP={maxXP}
            level={userLevel}
            showLabel={true}
          />
          <ActivityBell onClick={() => navigate(ROUTES.ACTIVITY)} />
          {user && (
            <Button
              variant="ghost"
              size="icon"
              onClick={logout}
              aria-label="Logout"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};
