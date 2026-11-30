import AuthModalHost from "@/widgets/auth-modal/ui/AuthModalHost/AuthModalHost";
import { Outlet } from "react-router";


function RootLayout(): React.JSX.Element {
  return (
    <>
      <Outlet />
      <AuthModalHost />
    </>
  );
}

export default RootLayout;