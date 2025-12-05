import { auth, db } from "./firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export async function registerUser(form) {
  const { email, password, ...profile } = form;
  const userCred = await createUserWithEmailAndPassword(auth, email, password);
  const uid = userCred.user.uid;

  await setDoc(doc(db, "users", uid), {
    uid,
    email,
    ...profile,
    createdAt: Date.now()
  });

  return uid;
}

export async function loginUser(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}
