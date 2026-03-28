import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveProfile, CATEGORIES, SEAT_TYPES, type UserProfile } from "@/lib/userProfile";
import { toast } from "sonner";

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxxaePukzAKCU5Il4NrfvnAGekwI3wTvrw961WQwl_5pSUUW5Qj16uu05vlRSGXfDi6yA/exec";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GraduationCap } from "lucide-react";

const Registration = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<Partial<UserProfile>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.fullName?.trim()) e.fullName = "Required";
    if (!form.gender) e.gender = "Required";
    if (!form.mobile || !/^\d{10}$/.test(form.mobile)) e.mobile = "Enter 10-digit number";
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    if (!form.category) e.category = "Required";
    if (!form.seatType) e.seatType = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(form),
      });
      saveProfile(form as UserProfile);
      toast.success("Registration successful!");
      navigate("/");
    } catch {
      toast.error("Failed to save registration. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen hero-gradient flex items-center justify-center p-4">
      <div className="w-full max-w-md glass-card rounded-2xl p-8 animate-fade-in">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl accent-gradient flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-accent-foreground" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-foreground">MH Admissions</h1>
            <p className="text-sm text-muted-foreground">Create your profile</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="fullName">Full Name</Label>
            <Input id="fullName" value={form.fullName || ""} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
            {errors.fullName && <p className="text-destructive text-xs mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <Label>Gender</Label>
            <Select value={form.gender} onValueChange={(v) => setForm({ ...form, gender: v as UserProfile["gender"] })}>
              <SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
            {errors.gender && <p className="text-destructive text-xs mt-1">{errors.gender}</p>}
          </div>

          <div>
            <Label htmlFor="mobile">Mobile Number</Label>
            <Input id="mobile" value={form.mobile || ""} onChange={(e) => setForm({ ...form, mobile: e.target.value })} maxLength={10} />
            {errors.mobile && <p className="text-destructive text-xs mt-1">{errors.mobile}</p>}
          </div>

          <div>
            <Label htmlFor="email">Email ID</Label>
            <Input id="email" type="email" value={form.email || ""} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <Label>Category</Label>
            <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
              <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
            {errors.category && <p className="text-destructive text-xs mt-1">{errors.category}</p>}
          </div>

          <div>
            <Label>Seat Type</Label>
            <Select value={form.seatType} onValueChange={(v) => setForm({ ...form, seatType: v })}>
              <SelectTrigger><SelectValue placeholder="Select seat type" /></SelectTrigger>
              <SelectContent>
                {SEAT_TYPES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
            {errors.seatType && <p className="text-destructive text-xs mt-1">{errors.seatType}</p>}
          </div>

          <Button type="submit" className="w-full mt-6" disabled={submitting}>
            {submitting ? "Saving…" : "Get Started"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Registration;
