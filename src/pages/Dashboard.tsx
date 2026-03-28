import { Link } from "react-router-dom";
import { getProfile } from "@/lib/userProfile";
import {
  GraduationCap,
  Search,
  Target,
  FileText,
  Calendar,
  Download,
  Link2,
  User,
  ChevronRight,
} from "lucide-react";

const modules = [
  { title: "Cutoff Explorer", desc: "Search college & branch cutoffs", icon: Search, path: "/cutoffs", color: "from-[hsl(217,91%,50%)] to-[hsl(217,91%,40%)]" },
  { title: "Predictor", desc: "Predict your admission chances", icon: Target, path: "/predictor", color: "from-[hsl(142,71%,45%)] to-[hsl(142,71%,35%)]" },
  { title: "Documents", desc: "Required document checklist", icon: FileText, path: "/documents", color: "from-[hsl(25,95%,53%)] to-[hsl(25,95%,43%)]" },
  { title: "Important Dates", desc: "Deadlines & schedule", icon: Calendar, path: "/dates", color: "from-[hsl(280,70%,50%)] to-[hsl(280,70%,40%)]" },
  { title: "Downloads", desc: "Forms & brochures", icon: Download, path: "/downloads", color: "from-[hsl(190,80%,45%)] to-[hsl(190,80%,35%)]" },
  { title: "Important Links", desc: "Official portals & websites", icon: Link2, path: "/links", color: "from-[hsl(340,70%,50%)] to-[hsl(340,70%,40%)]" },
];

const Dashboard = () => {
  const profile = getProfile();
  const firstName = profile?.fullName?.split(" ")[0] || "Student";

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="hero-gradient text-primary-foreground px-4 pt-6 pb-10 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl accent-gradient flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="font-display font-bold text-lg">MH Admissions</span>
          </div>
          <Link to="/profile" className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <User className="w-5 h-5" />
          </Link>
        </div>

        <h1 className="font-display text-2xl font-bold mb-1">Welcome, {firstName}! 👋</h1>
        <p className="text-primary-foreground/80 text-sm">Your Maharashtra Engineering Admission Guide</p>

        {profile?.category && (
          <div className="mt-4 flex gap-2 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-primary-foreground/20 text-xs font-medium">{profile.category}</span>
            {profile.seatType && profile.seatType !== "None" && (
              <span className="px-3 py-1 rounded-full bg-primary-foreground/20 text-xs font-medium">{profile.seatType}</span>
            )}
            <span className="px-3 py-1 rounded-full bg-primary-foreground/20 text-xs font-medium">{profile.gender}</span>
          </div>
        )}
      </div>

      {/* Modules Grid */}
      <div className="px-4 -mt-6">
        <div className="grid grid-cols-2 gap-3">
          {modules.map((m) => (
            <Link
              key={m.path}
              to={m.path}
              className="glass-card rounded-xl p-4 hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 animate-fade-in group"
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${m.color} flex items-center justify-center mb-3`}>
                <m.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-sm text-foreground">{m.title}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">{m.desc}</p>
              <ChevronRight className="w-4 h-4 text-muted-foreground mt-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-4 mt-6 pb-8">
        <h2 className="font-display font-bold text-lg mb-3 text-foreground">Quick Info</h2>
        <div className="glass-card rounded-xl p-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Data Source</span>
            <span className="text-sm font-medium text-foreground">CAP 2025 Cutoffs</span>
          </div>
          <div className="h-px bg-border" />
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Total Records</span>
            <span className="text-sm font-medium text-foreground">85,000+</span>
          </div>
          <div className="h-px bg-border" />
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Process</span>
            <span className="text-sm font-medium text-foreground">MHT CET CAP</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
