import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { fetchCutoffs, getUniqueColleges, getUniqueBranches, getUniqueYears, getUniqueRounds, type CutoffEntry } from "@/lib/sheets";
import { getProfile } from "@/lib/userProfile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Search, ExternalLink, Loader2 } from "lucide-react";

const CutoffExplorer = () => {
  const navigate = useNavigate();
  const profile = getProfile();
  const [collegeFilter, setCollegeFilter] = useState("");
  const [branchFilter, setBranchFilter] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [roundFilter, setRoundFilter] = useState("");
  const [collegeSearch, setCollegeSearch] = useState("");
  const [branchSearch, setBranchSearch] = useState("");
  const [searched, setSearched] = useState(false);

  const { data: cutoffs, isLoading } = useQuery({
    queryKey: ["cutoffs"],
    queryFn: fetchCutoffs,
    staleTime: 10 * 60 * 1000,
  });

  const colleges = cutoffs ? getUniqueColleges(cutoffs) : [];
  const branches = cutoffs ? getUniqueBranches(cutoffs) : [];
  const years = cutoffs ? getUniqueYears(cutoffs) : [];
  const rounds = cutoffs ? getUniqueRounds(cutoffs) : [];

  const filteredColleges = colleges.filter((c) => c.name.toLowerCase().includes(collegeSearch.toLowerCase()));
  const filteredBranches = branches.filter((b) => b.name.toLowerCase().includes(branchSearch.toLowerCase()));

  const applyGenderLogic = (entry: CutoffEntry) => {
    if (!profile) return true;
    if (profile.gender === "Male") return entry.gender === "All";
    if (profile.gender === "Female") return entry.gender === "All" || entry.gender === "Female";
    return true;
  };

  const results = searched && cutoffs
    ? cutoffs.filter((e) => {
        if (collegeFilter && collegeFilter !== "all" && e.collegeCode !== collegeFilter) return false;
        if (branchFilter && branchFilter !== "all" && e.branchCode !== branchFilter) return false;
        if (yearFilter && yearFilter !== "all" && e.year !== yearFilter) return false;
        if (roundFilter && roundFilter !== "all" && e.round !== roundFilter) return false;
        if (!applyGenderLogic(e)) return false;
        return true;
      }).slice(0, 200)
    : [];

  return (
    <div className="min-h-screen bg-background">
      <div className="hero-gradient text-primary-foreground px-4 pt-4 pb-6 rounded-b-2xl">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => navigate("/")} className="w-8 h-8 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="font-display font-bold text-lg">Cutoff Explorer</h1>
        </div>
        <p className="text-primary-foreground/80 text-sm">Search college & branch cutoffs with filters</p>
      </div>

      <div className="px-4 py-4 space-y-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary mb-3" />
            <p className="text-muted-foreground text-sm">Loading 85,000+ cutoff records...</p>
          </div>
        ) : (
          <>
            {/* Filters */}
            <div className="glass-card rounded-xl p-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs">Year</Label>
                  <Select value={yearFilter} onValueChange={setYearFilter}>
                    <SelectTrigger className="h-9 text-sm"><SelectValue placeholder="All years" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Years</SelectItem>
                      {years.map((y) => <SelectItem key={y} value={y}>{y}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs">Round</Label>
                  <Select value={roundFilter} onValueChange={setRoundFilter}>
                    <SelectTrigger className="h-9 text-sm"><SelectValue placeholder="All rounds" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Rounds</SelectItem>
                      {rounds.map((r) => <SelectItem key={r} value={r}>Round {r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label className="text-xs">College</Label>
                <Input placeholder="Search college..." value={collegeSearch} onChange={(e) => setCollegeSearch(e.target.value)} className="h-9 text-sm mb-1" />
                <Select value={collegeFilter} onValueChange={setCollegeFilter}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue placeholder="Select college" /></SelectTrigger>
                  <SelectContent className="max-h-60">
                    <SelectItem value="all">All Colleges</SelectItem>
                    {filteredColleges.slice(0, 50).filter((c) => c.code).map((c) => (
                      <SelectItem key={c.code} value={c.code} className="text-xs">{c.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs">Branch</Label>
                <Input placeholder="Search branch..." value={branchSearch} onChange={(e) => setBranchSearch(e.target.value)} className="h-9 text-sm mb-1" />
                <Select value={branchFilter} onValueChange={setBranchFilter}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue placeholder="Select branch" /></SelectTrigger>
                  <SelectContent className="max-h-60">
                    <SelectItem value="all">All Branches</SelectItem>
                    {filteredBranches.slice(0, 50).filter((b) => b.code).map((b) => (
                      <SelectItem key={b.code} value={b.code} className="text-xs">{b.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={() => setSearched(true)} className="w-full">
                <Search className="w-4 h-4 mr-2" /> Search Cutoffs
              </Button>
            </div>

            {/* Results */}
            {searched && (
              <div>
                <p className="text-sm text-muted-foreground mb-3">{results.length} results {results.length === 200 ? "(showing first 200)" : ""}</p>
                <div className="space-y-2">
                  {results.map((r, i) => (
                    <div key={i} className="glass-card rounded-xl p-4 animate-fade-in">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-display font-semibold text-sm text-foreground leading-tight flex-1">{r.collegeName}</h3>
                        {r.website && (
                          <a href={r.website} target="_blank" rel="noreferrer" className="ml-2 text-primary">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      <p className="text-xs text-primary font-medium mb-2">{r.branchName}</p>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <span className="text-muted-foreground">Category</span>
                          <p className="font-medium text-foreground">{r.category}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Merit No</span>
                          <p className="font-medium text-foreground">{r.meritNo.toLocaleString()}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Percentile</span>
                          <p className="font-medium text-foreground">{r.percentile.toFixed(2)}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Seat Type</span>
                          <p className="font-medium text-foreground">{r.seatType}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Year/Round</span>
                          <p className="font-medium text-foreground">{r.year} / R{r.round}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Intake</span>
                          <p className="font-medium text-foreground">{r.intake}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  {results.length === 0 && (
                    <div className="text-center py-10">
                      <p className="text-muted-foreground">No results found. Try adjusting your filters.</p>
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

export default CutoffExplorer;
