import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Import GOV.UK styles
import "govuk-frontend/govuk/all.scss";

// Simple override / local styles (optional)
import "./main.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
