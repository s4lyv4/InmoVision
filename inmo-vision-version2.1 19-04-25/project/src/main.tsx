import React from "react";
import { createRoot } from "react-dom/client";
import { AuthProvider } from "../context/AuthContext";
import App from "./App.tsx";
import "./index.css";

const rootElement = document.getElementById("root")!;
const root = createRoot(rootElement);

root.render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
