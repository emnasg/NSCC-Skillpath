import { Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./ProtectedRoute.jsx";
import { LoginPage } from "../features/auth/pages/LoginPage.jsx";
import { DashboardPage } from "../features/profile/pages/DashboardPage.jsx";
import { ProfilePage } from "../features/profile/pages/ProfilePage.jsx";
import { ActivityPage } from "../features/profile/pages/ActivityPage.jsx";
import { BioPage } from "../features/onboarding/pages/BioPage.jsx";
import { SkillsPage } from "../features/onboarding/pages/SkillsPage.jsx";
import { HomePage } from "../pages/Home.jsx";
import { NotFoundPage } from "../pages/NotFound.jsx";
import { ROUTES } from "../utils/constants.js";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<HomePage />} />
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      <Route
        path={ROUTES.ONBOARDING_BIO}
        element={
          <ProtectedRoute>
            <BioPage />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.ONBOARDING_SKILLS}
        element={
          <ProtectedRoute>
            <SkillsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.DASHBOARD}
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.PROFILE}
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.ACTIVITY}
        element={
          <ProtectedRoute>
            <ActivityPage />
          </ProtectedRoute>
        }
      />
      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to={ROUTES.NOT_FOUND} replace />} />
    </Routes>
  );
};
