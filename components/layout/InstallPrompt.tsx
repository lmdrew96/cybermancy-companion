"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const DISMISSED_KEY = "matr1x-overload:install-prompt-dismissed";
const DISMISS_EVENT = "matr1x-overload:install-dismiss-changed";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function isStandaloneNow(): boolean {
  if (typeof window === "undefined") return true;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as { standalone?: boolean }).standalone === true
  );
}

function isIOSDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  return /iPad|iPhone|iPod/.test(navigator.userAgent);
}

function subscribeDismissed(callback: () => void) {
  window.addEventListener(DISMISS_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(DISMISS_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
function getDismissedSnapshot() {
  return localStorage.getItem(DISMISSED_KEY) === "true";
}
function getDismissedServerSnapshot() {
  return true;
}

export default function InstallPrompt() {
  const dismissed = useSyncExternalStore(
    subscribeDismissed,
    getDismissedSnapshot,
    getDismissedServerSnapshot,
  );
  const [standalone] = useState(isStandaloneNow);
  const [isIOS] = useState(isIOSDevice);
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (standalone) return;

    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setInstalled(true);

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        onBeforeInstallPrompt,
      );
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, [standalone]);

  const dismiss = () => {
    localStorage.setItem(DISMISSED_KEY, "true");
    window.dispatchEvent(new Event(DISMISS_EVENT));
  };

  if (
    dismissed ||
    standalone ||
    installed ||
    (!deferredPrompt && !isIOS)
  ) {
    return null;
  }

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-accent/40 bg-accent/10 px-3 py-2 text-sm text-foreground">
      <p>
        {deferredPrompt
          ? "Install this app for offline, one-tap access at the table."
          : "Add to your home screen: tap Share, then “Add to Home Screen.”"}
      </p>
      <div className="flex shrink-0 items-center gap-2">
        {deferredPrompt ? (
          <button
            type="button"
            onClick={async () => {
              await deferredPrompt.prompt();
              await deferredPrompt.userChoice;
              setDeferredPrompt(null);
              dismiss();
            }}
            className="rounded-lg bg-accent px-2.5 py-1 text-xs font-semibold text-background"
          >
            Install
          </button>
        ) : null}
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss install suggestion"
          className="text-foreground-muted hover:text-foreground"
        >
          ×
        </button>
      </div>
    </div>
  );
}
