"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getSnapshot() {
  return !navigator.onLine;
}

function getServerSnapshot() {
  return false;
}

export default function OfflineBanner() {
  const offline = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (!offline) return null;

  return (
    <div className="bg-accent-alt/15 px-4 py-1.5 text-center text-xs font-medium text-accent-alt">
      Offline — everything here still works, nothing needs a connection.
    </div>
  );
}
