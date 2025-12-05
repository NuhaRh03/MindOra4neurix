import { db } from "./firebase";
import { doc, onSnapshot } from "firebase/firestore";

export function listenToEEG(uid, callback) {
  const ref = doc(db, "eeg", uid);
  return onSnapshot(ref, (snap) => {
    callback(snap.data());
  });
}
