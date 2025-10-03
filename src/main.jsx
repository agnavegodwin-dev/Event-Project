import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ThemeChange from "./ThemeChange.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeChange>
      <App />
    </ThemeChange>
  </StrictMode>
);
