import { RouterProvider } from "react-router";
import router from "./app/routes/routes";
import { useInputDetection } from "./app/inputDetection/useInputDetection";
import AuthProvider from "./app/providers/AuthProvider";
import AuthModalHost from "./widgets/auth-modal/ui/AuthModalHost/AuthModalHost";


function App(): React.JSX.Element {

  useInputDetection()

  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <AuthModalHost />
    </AuthProvider>
  )
}

export default App;