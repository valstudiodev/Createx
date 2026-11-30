import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { selectAuthModalRedirectTo, selectAuthModalType } from "../../model/authModalSelector";
import { closeAuthModalAction } from "../../model/authModalSlice";
import AuthModal from "../AuthModal/AuthModal";
import { useNavigate } from "react-router";

function AuthModalHost(): React.JSX.Element {
  const dispatch = useAppDispatch();

  const navigate = useNavigate()

  const authModalType = useAppSelector(selectAuthModalType);

  const redirectTo = useAppSelector(selectAuthModalRedirectTo)

  const handleClose = (): void => {
    dispatch(closeAuthModalAction());

    if (!redirectTo) return

    navigate('/', { replace: true })
  };

  const handleSuccess = (): void => {
    dispatch(closeAuthModalAction())

    if (redirectTo) {
      navigate(redirectTo, { replace: true });
    }
  }

  return (
    <AuthModal
      type={authModalType}
      onClose={handleClose}
      onSuccess={handleSuccess}
    />
  );
}

export default AuthModalHost;