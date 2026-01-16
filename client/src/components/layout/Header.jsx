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
          <ProgressBar />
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
