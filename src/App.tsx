import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { LanguageProvider } from "@/contexts/LanguageContext";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import UserDashboard from "./pages/UserDashboard";
import UserComplaints from "./pages/UserComplaints";
import ChatbotPage from "./pages/ChatbotPage";
import PoliceDashboard from "./pages/PoliceDashboard";
import OfficialDashboard from "./pages/OfficialDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles: string[] }) {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  if (user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login/:role" element={<Login />} />
      
      {/* Citizen Routes */}
      <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['citizen']}><UserDashboard /></ProtectedRoute>} />
      <Route path="/dashboard/complaints" element={<ProtectedRoute allowedRoles={['citizen']}><UserComplaints /></ProtectedRoute>} />
      <Route path="/dashboard/chatbot" element={<ProtectedRoute allowedRoles={['citizen']}><ChatbotPage /></ProtectedRoute>} />
      
      {/* Police Routes */}
      <Route path="/police" element={<ProtectedRoute allowedRoles={['police']}><PoliceDashboard /></ProtectedRoute>} />
      <Route path="/police/complaints" element={<ProtectedRoute allowedRoles={['police']}><PoliceDashboard /></ProtectedRoute>} />
      
      {/* Official Routes */}
      <Route path="/official" element={<ProtectedRoute allowedRoles={['official']}><OfficialDashboard /></ProtectedRoute>} />
      <Route path="/official/complaints" element={<ProtectedRoute allowedRoles={['official']}><OfficialDashboard /></ProtectedRoute>} />
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
