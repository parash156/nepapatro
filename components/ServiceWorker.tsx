
"use client";

import { useEffect } from "react";

export function ServiceWorker() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    const registerWorker = async () => {
      try {
        const registration =
          await navigator.serviceWorker.register("/sw.js", {
            updateViaCache: "none",
          });

        await registration.update();
      } catch (error) {
        console.error("SAMVAT offline setup:", error);
      }
    };

    registerWorker();

    window.addEventListener("online", registerWorker);

    return () => {
      window.removeEventListener("online", registerWorker);
    };
  }, []);

  return null;
}
