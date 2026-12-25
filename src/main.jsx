import "@fontsource-variable/outfit";
import "@fontsource-variable/space-grotesk";
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

async function start() {
  const initial = import.meta.env.DEV
    ? await fetch("/src/portfolio.json", {
        cache: "no-store",
        headers: { Accept: "application/json" },
      }).then((r) => r.json())
    : (await import("./portfolio.json")).default;
  createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <App initial={initial} />
    </React.StrictMode>,
  );
}
start().catch((error) => {
  console.error(error);
  document.getElementById("root").textContent = "Could not load the portfolio. Please refresh the page.";
});
