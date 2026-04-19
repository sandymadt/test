import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter } from "react-router-dom";
import "./styles.css";
import App from "./App.jsx";
import { InventoryProvider } from "./context/InventoryContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <InventoryProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </InventoryProvider>
  </React.StrictMode>
);

