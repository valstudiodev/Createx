import { useEffect } from "react";
import { useAppDispatch } from "../store/hooks";
import { onAuthStateChanged } from "firebase/auth";
import db, { auth } from "@/shared/config/firebase/firebase-config";
import { setInitialized, setUser } from "@/features/auth/model/authSlice";
import { AuthUser } from "@/entities/user/model/user.types";
import { doc, getDoc } from "firebase/firestore";


interface AuthProviderProps {
  children: React.ReactNode
}

function AuthProvider({
  children
}: AuthProviderProps) {

  const dispatch = useAppDispatch()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async firebaseUser => {
      try {
        if (!firebaseUser) {
          dispatch(setUser(null))
          return
        }

        // const userRef = doc(db, 'users', firebaseUser.uid);
        // const userSnapshot = await getDoc(userRef);

        // const isAdmin = userSnapshot.exists() && userSnapshot.data().isAdmin === true

        const userRef = doc(db, 'users', firebaseUser.uid);
        const userSnapshot = await getDoc(userRef);

        const userData = userSnapshot.data();

        console.log('AUTH DEBUG:', {
          firebaseUid: firebaseUser.uid,
          documentExists: userSnapshot.exists(),
          documentId: userSnapshot.id,
          isAdmin: userData?.isAdmin,
          isAdminType: typeof userData?.isAdmin
        });

        const isAdmin =
          userSnapshot.exists() &&
          userData?.isAdmin === true;

        const authUser: AuthUser = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          role: isAdmin ? 'admin' : 'user'
        }

        dispatch(setUser(authUser))

      } catch (error) {
        console.error('Failed to initialize authentication:', error)
        dispatch(setUser(null))
      } finally {
        dispatch(setInitialized(true))
      }
    })

    return unsubscribe
  }, [dispatch])

  return (
    <>{children}</>
  )

}

export default AuthProvider;