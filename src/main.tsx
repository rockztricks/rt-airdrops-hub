import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";
import { initOneSignal } from "./hooks/useOneSignal";

initOneSignal();

// Load AdSense script in production only
if (import.meta.env.PROD && import.meta.env.VITE_ADSENSE_CLIENT_ID) {
  const adsScript = document.createElement("script");
  adsScript.async = true;
  adsScript.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${import.meta.env.VITE_ADSENSE_CLIENT_ID}`;
  adsScript.crossOrigin = "anonymous";
  document.head.appendChild(adsScript);
}

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
