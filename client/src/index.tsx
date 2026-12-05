import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

// @ts-ignore - CSS handling is provided by the bundler.
import "./App.css";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);