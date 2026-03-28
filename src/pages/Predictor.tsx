import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { fetchCutoffs, getUniqueColleges, getUniqueBranches, type CutoffEntry } from "@/lib/sheets";
import { getProfile } from "@/lib/userProfile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Target, Loader2, CheckCircle2, XCircle } from "lucide-react";

const Predictor = () => {
  const navigate = useNavigate();
  const profile = getProfile();
  const [meritNo, setMeritNo] = useState(profile?.meritNo?.toString() || "");
  const [percentile, setPercentile] = useState(profile?.percentile?.toString() || "");
  const [branchFilter, setBranchFilter] = useState("");
  const [predicted, setPredicted] = useState(false);

  const { data: cutoffs, isLoading } = useQuery({
    queryKey: ["cutoffs"],
    queryFn: fetchCutoffs,
    staleTime: 10 * 60 * 1000,
  });

  const branches = cutoffs ? getUniqueBranches(cutoffs).filter((b) => b.code.trim() !== "") : [];

  const predictions = predicted && cutoffs
    ? cutoffs.filter((e) => {
        // Match user category
        if (profile?.category && e.category !== profile.category) return false;
        // Gender logic
        if (profile?.gender === "Male" && e.gender !== "All") return false;
        if (profile?.gender === "Female" && e.gender !== "All" && e.gender !== "Female") return false;
        // Branch filter
        if (branchFilter && branchFilter !== "all" && e.branchCode !== branchFilter) return false;
        // Merit/percentile check
        const userMerit = parseInt(meritNo);
        const userPercentile = parseFloat(percentile);
        if (userMerit && e.meritNo > 0) return userMerit <= e.meritNo;
        if (userPercentile && e.percentile > 0) return userPercentile >= e.percentile;
        return false;
      })
      .reduce((acc: CutoffEntry[], curr) => {
        // Deduplicate by college+branch, keep best round
        const key = `${curr.collegeCode}-${curr.branchCode}`;
        if (!acc.find((a) => `${a.collegeCode}-${a.branchCode}` === key)) {
          acc.push(curr);
        }
        return acc;
      }, [])
      .sort((a, b) => b.percentile - a.percentile)
      .slice(0, 50)
    : [];

  return (
    <div className="min-h-screen bg-background">
      <div className="hero-gradient text-primary-foreground px-4 pt-4 pb-6 rounded-b-2xl">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => navigate("/")} className="w-8 h-8 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="font-display font-bold text-lg">Admission Predictor</h1>
        </div>
        <p className="text-primary-foreground/80 text-sm">Find colleges matching your score</p>
      </div>

      <div className="px-4 py-4 space-y-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary mb-3" />
            <p className="text-muted-foreground text-sm">Loading data...</p>
          </div>
        ) : (
          <>
            <div className="glass-card rounded-xl p-4 space-y-3">
              {profile && (
                <div className="flex gap-2 flex-wrap mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">{profile.category}</span>
                  <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">{profile.gender}</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs">Merit No</Label>
                  <Input type="number" value={meritNo} onChange={(e) => setMeritNo(e.target.value)} placeholder="e.g. 15000" className="h-9 text-sm" />
                </div>
                <div>
                  <Label className="text-xs">Percentile</Label>
                  <Input type="number" value={percentile} onChange={(e) => setPercentile(e.target.value)} placeholder="e.g. 92.5" className="h-9 text-sm" step="0.01" />
                </div>
              </div>

              <div>
                <Label className="text-xs">Preferred Branch (optional)</Label>
                <Select value={branchFilter} onValueChange={setBranchFilter}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue placeholder="All branches" /></SelectTrigger>
                  <SelectContent className="max-h-60">
                    <SelectItem value="all">All Branches</SelectItem>
                    {branches.map((b) => <SelectItem key={b.code} value={b.code} className="text-xs">{b.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={() => setPredicted(true)} className="w-full" disabled={!meritNo && !percentile}>
                <Target className="w-4 h-4 mr-2" /> Predict Admission
              </Button>
            </div>

            {predicted && (
              <div>
                <p className="text-sm font-medium text-foreground mb-3">
                  {predictions.length > 0 ? `${predictions.length} possible colleges found` : "No matches found"}
                </p>
                <div className="space-y-2">
                  {predictions.map((p, i) => (
                    <div key={i} className="glass-card rounded-xl p-4 animate-fade-in">
                      <div className="flex items-start gap-2 mb-2">
                        <CheckCircle2 className="w-4 h-4 text-success mt-0.5 shrink-0" />
                        <div>
                          <h3 className="font-display font-semibold text-sm text-foreground">{p.collegeName}</h3>
                          <p className="text-xs text-primary font-medium">{p.branchName}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs ml-6">
                        <div>
                          <span className="text-muted-foreground">Cutoff Merit</span>
                          <p className="font-medium text-foreground">{p.meritNo.toLocaleString()}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Cutoff %ile</span>
                          <p className="font-medium text-foreground">{p.percentile.toFixed(2)}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Intake</span>
                          <p className="font-medium text-foreground">{p.intake}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  {predictions.length === 0 && (
                    <div className="flex flex-col items-center py-10">
                      <XCircle className="w-10 h-10 text-muted-foreground mb-3" />
                      <p className="text-muted-foreground text-sm text-center">No colleges match your criteria. Try adjusting your merit number or percentile.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Predictor;
