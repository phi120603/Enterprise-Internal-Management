/**
 * Service Worker Registration & Management
 * Handles registration and updates for offline caching
 */

export function registerServiceWorker() {
  // Only register in production or if explicitly enabled
  const isDev = import.meta.env.DEV;
  const swEnabled = import.meta.env.VITE_SW_ENABLED === "true";

  if (isDev && !swEnabled) {
    console.log("[App] Service Worker disabled in development");
    return;
  }

  if (!("serviceWorker" in navigator)) {
    console.log("[App] Service Worker not supported");
    return;
  }

  window.addEventListener("load", async () => {
    try {
      console.log("[App] Registering Service Worker...");
      const registration = await navigator.serviceWorker.register("/sw.js", {
        scope: "/",
      });

      console.log("[App] Service Worker registered:", registration);

      // Listen for updates
      registration.addEventListener("updatefound", () => {
        const newWorker = registration.installing;
        if (!newWorker) return;

        newWorker.addEventListener("statechange", () => {
          if (
            newWorker.state === "installed" &&
            navigator.serviceWorker.controller
          ) {
            // New service worker is ready, notify user
            console.log("[App] Service Worker update available");
            // You can dispatch a custom event or use a state management solution here
            window.dispatchEvent(
              new CustomEvent("sw-update-available", {
                detail: { registration },
              }),
            );
          }
        });
      });

      // Check for updates periodically (every hour)
      setInterval(
        () => {
          registration.update().catch((error) => {
            console.error("[App] Service Worker update check failed:", error);
          });
        },
        60 * 60 * 1000,
      );
    } catch (error) {
      console.error("[App] Service Worker registration failed:", error);
    }
  });
}

/**
 * Trigger immediate update to new service worker
 */
export function updateServiceWorker() {
  if (!navigator.serviceWorker.controller) return;

  navigator.serviceWorker.controller.postMessage({
    type: "SKIP_WAITING",
  });

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    window.location.reload();
  });
}

/**
 * Unregister service worker (useful for cleanup)
 */
export async function unregisterServiceWorker() {
  const registrations = await navigator.serviceWorker.getRegistrations();
  for (const registration of registrations) {
    await registration.unregister();
  }
}
