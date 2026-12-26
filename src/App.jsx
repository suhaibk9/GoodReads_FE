import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import MainRoutes from "./Routes/MainRoutes";

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return <MainRoutes />;
}

export default App;
