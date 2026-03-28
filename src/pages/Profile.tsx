import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile, saveProfile, CATEGORIES, SEAT_TYPES, type UserProfile } from "@/lib/userProfile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Save, Info, Share2 } from "lucide-react";
import { toast } from "sonner";

const Profile = () => {
  const navigate = useNavigate();
  const existing = getProfile();
  const [form, setForm] = useState<Partial<UserProfile>>(existing || {});

  const handleSave = () => {
    if (!form.fullName || !form.gender || !form.category) {
      toast.error("Please fill all required fields");
      return;
    }
    saveProfile(form as UserProfile);
    toast.success("Profile updated!");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "MH Engineering Admissions Guide",
        text: "Check out this app for Maharashtra Engineering Admissions!",
        url: window.location.origin,
      });
    } else {
      navigator.clipboard.writeText(window.location.origin);
      toast.success("Link copied to clipboard!");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="hero-gradient text-primary-foreground px-4 pt-4 pb-6 rounded-b-2xl">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => navigate("/")} className="w-8 h-8 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="font-display font-bold text-lg">Profile</h1>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        <div className="glass-card rounded-xl p-4 space-y-3">
          <div>
            <Label className="text-xs">Full Name</Label>
            <Input value={form.fullName || ""} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="h-9 text-sm" />
          </div>
          <div>
            <Label className="text-xs">Gender</Label>
            <Select value={form.gender} onValueChange={(v) => setForm({ ...form, gender: v as UserProfile["gender"] })}>
              <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs">Mobile</Label>
            <Input value={form.mobile || ""} onChange={(e) => setForm({ ...form, mobile: e.target.value })} className="h-9 text-sm" />
          </div>
          <div>
            <Label className="text-xs">Email</Label>
            <Input type="email" value={form.email || ""} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-9 text-sm" />
          </div>
          <div>
            <Label className="text-xs">Category</Label>
            <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
              <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs">Seat Type</Label>
            <Select value={form.seatType} onValueChange={(v) => setForm({ ...form, seatType: v })}>
              <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
              <SelectContent>
                {SEAT_TYPES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs">Merit No</Label>
              <Input type="number" value={form.meritNo || ""} onChange={(e) => setForm({ ...form, meritNo: parseInt(e.target.value) || undefined })} className="h-9 text-sm" />
            </div>
            <div>
              <Label className="text-xs">Percentile</Label>
              <Input type="number" step="0.01" value={form.percentile || ""} onChange={(e) => setForm({ ...form, percentile: parseFloat(e.target.value) || undefined })} className="h-9 text-sm" />
            </div>
          </div>
          <Button onClick={handleSave} className="w-full">
            <Save className="w-4 h-4 mr-2" /> Save Profile
          </Button>
        </div>

        <div className="glass-card rounded-xl p-4">
          <Button variant="outline" onClick={handleShare} className="w-full">
            <Share2 className="w-4 h-4 mr-2" /> Share App
          </Button>
        </div>

        <div className="glass-card rounded-xl p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-semibold text-sm text-foreground">About</h3>
              <p className="text-xs text-muted-foreground mt-1">Maharashtra Engineering Admissions Guide — Your comprehensive companion for the CAP admission process. Data sourced from official MHT CET cutoffs.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
