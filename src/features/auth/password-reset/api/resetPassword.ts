import { auth } from "@/shared/config/firebase/firebase-config";
import { sendPasswordResetEmail } from "firebase/auth";


export async function resetPassword(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email)
}