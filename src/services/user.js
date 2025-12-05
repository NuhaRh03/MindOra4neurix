import { db } from "./firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.data();
}

export async function updateUser(uid, data) {
  return updateDoc(doc(db, "users", uid), data);
}
