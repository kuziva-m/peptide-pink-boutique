import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // This will now be our ONLY CSS file

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
