import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { LoaderProvider } from "./context/LoaderContext";
import GlobalLoader from "./components/GlobalLoader/GlobalLoader";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <LoaderProvider>
    <GlobalLoader />
    <AuthProvider>
      <App />
    </AuthProvider>
  </LoaderProvider>
);
