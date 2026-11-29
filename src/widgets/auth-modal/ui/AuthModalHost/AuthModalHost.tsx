import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { selectAuthModalType } from "../../model/authModalSelector";
import { closeAuthModalAction } from "../../model/authModalSlice";
import AuthModal from "../AuthModal/AuthModal";

function AuthModalHost(): React.JSX.Element {
  const dispatch = useAppDispatch();

  const authModalType = useAppSelector(selectAuthModalType);

  const handleClose = (): void => {
    dispatch(closeAuthModalAction());
  };

  return (
    <AuthModal
      type={authModalType}
      onClose={handleClose}
    />
  );
}

export default AuthModalHost;