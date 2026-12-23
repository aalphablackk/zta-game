"use client";
import { useEffect, useState } from "react";

interface InstallEvent extends Event {
  prompt(): Promise<{ outcome: "accepted" | "dismissed" }>;
}

let pendingInstall: InstallEvent | null = null;
const installChange = "zta-install-change";
function captureInstall(event: Event) {
  event.preventDefault();
  pendingInstall = event as InstallEvent;
  window.dispatchEvent(new Event(installChange));
}
function clearInstall() {
  pendingInstall = null;
  window.dispatchEvent(new Event(installChange));
}

/** Service workers are registered only for the production static export. */
export function RegisterOfflineApp() {
  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      // Offline support is optional; registration failure must not block play.
      void navigator.serviceWorker.register("/sw.js").catch(() => undefined);
      window.addEventListener("beforeinstallprompt", captureInstall);
      window.addEventListener("appinstalled", clearInstall);
      return () => {
        window.removeEventListener("beforeinstallprompt", captureInstall);
        window.removeEventListener("appinstalled", clearInstall);
      };
    }
  }, []);
  return null;
}

export function InstallAppPanel() {
  const [install, setInstall] = useState<InstallEvent | null>(() => pendingInstall);
  const [status, setStatus] = useState("Offline support is prepared after your first online visit in a supported browser.");
  useEffect(() => {
    function refresh() { setInstall(pendingInstall); }
    function installed() { setStatus("App installed."); }
    window.addEventListener(installChange, refresh);
    window.addEventListener("appinstalled", installed);
    return () => {
      window.removeEventListener(installChange, refresh);
      window.removeEventListener("appinstalled", installed);
    };
  }, []);
  return <section className="zg-panel zg-section">
    <h2>Install ZTA</h2>
    <p role="status">{status}</p>
    {install ? <button className="zg-secondary zg-wide" onClick={async () => {
      try {
        const result = await install.prompt();
        setStatus(result.outcome === "accepted" ? "Install requested." : "Installation dismissed; continue playing here.");
      } catch { setStatus("Installation is unavailable. Continue in your browser."); }
      finally { clearInstall(); }
    }}>Install app</button> : <p>Use your browser’s Install or Add to Home Screen option when available.</p>}
  </section>;
}
