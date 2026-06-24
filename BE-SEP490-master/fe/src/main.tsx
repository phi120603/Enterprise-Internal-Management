import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./app/App.tsx";
import { registerServiceWorker } from "./lib/service-worker";

import "./styles/reset.css";
import "./styles/variables.css";
import "./styles/layouts.css";
import "./styles/theme.css";
import "./styles/globals.css";

// Register service worker for caching
registerServiceWorker();

const appLoading = document.getElementById("app-loading");
if (appLoading) appLoading.style.display = "none";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
