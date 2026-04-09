import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App.jsx";
import "./styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-center"
        toastOptions={{
          className: "toast-ms",
          duration: 3200,
          style: {
            background: "#1a1a1a",
            color: "#fafafa",
            border: "1px solid rgba(168,85,247,0.35)",
          },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
);
