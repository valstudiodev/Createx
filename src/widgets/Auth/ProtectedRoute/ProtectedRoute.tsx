import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { UserRole } from "@/entities/user/model/user.types";
import { selectAuthInitialized, selectAuthUser } from "@/features/auth/model/authSelector";
import { openAuthModal } from "@/widgets/auth-modal/model/authModalSlice";
import { useEffect } from "react";
import { useLocation } from "react-router";

interface ProtectedRouteProps {
  children: React.JSX.Element;
  requiresAuth: boolean;
  allowedRoles?: UserRole[];
  authModalType?: 'login' | 'signup';
}

function ProtectedRoute({
  children,
  requiresAuth = true,
  allowedRoles,
  authModalType = 'signup',
}: ProtectedRouteProps) {

  const dispatch = useAppDispatch()

  const location = useLocation()

  const isInitialized = useAppSelector(selectAuthInitialized)
  const user = useAppSelector(selectAuthUser)

  const requiresLogin = requiresAuth && !user;

  useEffect(() => {
    if (!isInitialized || !requiresLogin) return;

    dispatch(
      openAuthModal({
        type: authModalType,
        redirectTo: `${location.pathname}${location.search}`,
      })
    )
  }, [
    isInitialized,
    user,
    requiresLogin,
    requiresAuth,
    location.pathname,
    location.search,
    dispatch]);

  if (!isInitialized) {
    return (
      <div>LOADING....</div>
    )
  }

  if (requiresLogin) {
    return null;
  }

  if (allowedRoles && (!user || !allowedRoles.includes(user.role))) {
    return <div className="text-center text-4xl">Access denied</div>
  }

  return children
}

export default ProtectedRoute;