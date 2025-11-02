import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./asset/main.scss";
import "./asset/mobile.scss";
import { Provider } from "react-redux";
import { store } from "./state/store/configureStore";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
