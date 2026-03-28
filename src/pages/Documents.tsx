import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { fetchDocuments } from "@/lib/sheets";
import { getProfile } from "@/lib/userProfile";
import { ArrowLeft, FileText, Loader2 } from "lucide-react";

const Documents = () => {
  const navigate = useNavigate();
  const profile = getProfile();
  const { data: docs, isLoading } = useQuery({ queryKey: ["documents"], queryFn: fetchDocuments });

  const relevantDocs = docs?.filter((d) => {
    if (!profile?.category) return true;
    if (!d.category || d.category === "All" || d.category === "") return true;
    return d.category.split(",").map((c) => c.trim()).includes(profile.category);
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="hero-gradient text-primary-foreground px-4 pt-4 pb-6 rounded-b-2xl">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => navigate("/")} className="w-8 h-8 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="font-display font-bold text-lg">Required Documents</h1>
        </div>
        <p className="text-primary-foreground/80 text-sm">Checklist based on your category: {profile?.category || "All"}</p>
      </div>

      <div className="px-4 py-4">
        {isLoading ? (
          <div className="flex flex-col items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary mb-3" />
            <p className="text-muted-foreground text-sm">Loading...</p>
          </div>
        ) : relevantDocs && relevantDocs.length > 0 ? (
          <div className="space-y-2">
            {relevantDocs.map((d, i) => (
              <div key={i} className="glass-card rounded-xl p-4 flex items-start gap-3 animate-fade-in">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{d.document}</p>
                  {d.category && <p className="text-xs text-muted-foreground mt-0.5">Category: {d.category}</p>}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No documents data available yet.</p>
            <p className="text-xs text-muted-foreground mt-1">Documents will appear once added to the sheet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Documents;
