
import "./asset/main.scss";
import GlobalLoading from "./uicontrols/Loading/LoadingOverlay";
import AppRoutes from "./routes/AppRoutes";

const App = () => {
  return (
    <>
      <GlobalLoading />
      <AppRoutes />
    </>
  );
};

export default App;