import { useAppDispatch } from "@/app/store/hooks";
import { LogOut } from "lucide-react";
import { logout } from "../model/useLogout";
import { logoutThunk } from "../model/logoutThunk";

interface LogoutButtonProps {
  className?: string;
}

function LogoutButton({
  className = ''
}: LogoutButtonProps): React.JSX.Element {
  const logoutButton = 'logout-button'

  const dispatch = useAppDispatch()

  const handleLogout = async (): Promise<void> => {
    try {
      await dispatch(logoutThunk()).unwrap()
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  return (
    <button
      className={`${logoutButton} ${className}`}
      type="button"
      aria-label="Log out button"
      onClick={handleLogout}
    >
      <span
        aria-hidden='true'
      >
        <LogOut size={22} />
      </span>
    </button>
  );
}

export default LogoutButton;