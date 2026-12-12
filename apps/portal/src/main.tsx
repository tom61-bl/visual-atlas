import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@visual-atlas/design-system/tokens.css";
import "./portal.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
