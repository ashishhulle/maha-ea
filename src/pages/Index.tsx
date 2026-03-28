import { Navigate } from "react-router-dom";
import { getProfile } from "@/lib/userProfile";
import Dashboard from "./Dashboard";

const Index = () => {
  const profile = getProfile();
  if (!profile) return <Navigate to="/register" replace />;
  return <Dashboard />;
};

export default Index;
