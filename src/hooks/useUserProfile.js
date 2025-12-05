import { useEffect, useState } from "react";
import { getUserProfile } from "../services/user";
import { auth } from "../services/firebase";

export function useUserProfile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!auth.currentUser) return;
    getUserProfile(auth.currentUser.uid).then(setProfile);
  }, []);

  return profile;
}
