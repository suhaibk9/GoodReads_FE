import "./index.css";

import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import store from "Redux/store.js";

import App from "./App.jsx";
import { MotionProvider } from "./Components/Motion/Motion.jsx";
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <BrowserRouter>
      <MotionProvider>
        <App />
      </MotionProvider>
      <Toaster
        toastOptions={{
          style: { borderRadius: 4, background: "#10292d", color: "#fff" },
        }}
      />
    </BrowserRouter>
  </Provider>
);
