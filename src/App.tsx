import { RouterProvider } from "react-router";
import router from "./app/routes/routes";
import { useInputDetection } from "./app/inputDetection/useInputDetection";
import AuthProvider from "./app/providers/AuthProvider";
import { useAppDispatch, useAppSelector } from "./app/store/hooks";
import { selectIsInitialized } from "./app/model/appInitialization/selectors";
import { useEffect } from "react";
import GlobalLoader from "./shared/ui/GlobalLoader/GlobalLoader";
import { initializeApp } from "./app/model/initialization/initializationThunk";

function App(): React.JSX.Element {

  return (
    <AuthProvider>
      <AppInitializer />
    </AuthProvider>
  )
}

function AppInitializer(): React.JSX.Element {
  useInputDetection();

  const dispatch = useAppDispatch();
  const isInitialized = useAppSelector(selectIsInitialized);

  useEffect(() => {
    dispatch(initializeApp());
  }, [dispatch]);

  if (!isInitialized) {
    return <GlobalLoader />;
  }

  return <RouterProvider router={router} />;
}



export default App;