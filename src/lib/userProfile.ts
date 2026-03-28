export interface UserProfile {
  fullName: string;
  gender: "Male" | "Female" | "Other";
  mobile: string;
  email: string;
  category: string;
  seatType: string;
  percentile?: number;
  meritNo?: number;
}

const STORAGE_KEY = "mh_eng_user_profile";

export function getProfile(): UserProfile | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveProfile(profile: UserProfile): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

export function clearProfile(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export const CATEGORIES = ["OPEN", "SC", "ST", "VJ", "NT1", "NT2", "NT3", "OBC", "SEBC", "EWS"] as const;
export const SEAT_TYPES = ["General", "Ladies", "PWD", "Defence", "TFWS", "Orphan", "None"] as const;
