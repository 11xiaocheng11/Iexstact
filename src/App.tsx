import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import AppShell from "@/components/AppShell";
import ProtectedRoute from "@/components/ProtectedRoute";
import AuthPage from "@/pages/AuthPage";
import CommunityPage from "@/pages/CommunityPage";
import NewPostPage from "@/pages/NewPostPage";
import Home from "@/pages/Home";
import CommandsPage from "@/pages/CommandsPage";
import CommandDetailPage from "@/pages/CommandDetailPage";
import { useAuthStore } from "@/store/useAuthStore";

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname, location.search]);

  return null;
}

export default function App() {
  const initialize = useAuthStore((state) => state.initialize);

  useEffect(() => {
    void initialize();
  }, [initialize]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route element={<AppShell />}>
          <Route path="/" element={<Home />} />
          <Route path="/commands" element={<CommandsPage />} />
          <Route path="/commands/:slug" element={<CommandDetailPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route
            path="/community/new"
            element={
              <ProtectedRoute>
                <NewPostPage />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
