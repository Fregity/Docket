
"use client";

import { useEffect, useState } from "react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export default function InstallButton() {
  const [deferred, setDeferred] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [ready, setReady] = useState(false);
  const [isMobileDevice, setIsMobileDevice] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;

    setInstalled(standalone);

    const ua = navigator.userAgent;
    const ios =
      /iphone|ipad|ipod/i.test(ua) ||
      (ua.includes("Mac") && navigator.maxTouchPoints > 1);

    setIsMobileDevice(
      /android|iphone|ipad|ipod/i.test(ua) ||
        (ua.includes("Mac") && navigator.maxTouchPoints > 1)
    );
    setIsIos(ios);
    setReady(true);

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as InstallPromptEvent);
    };

    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
      setShowHelp(false);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function handleClick() {
    if (deferred) {
      await deferred.prompt();
      const { outcome } = await deferred.userChoice;

      if (outcome === "accepted") {
        setInstalled(true);
      }

      setDeferred(null);
      return;
    }

    setShowHelp((value) => !value);
  }

  if (!ready || installed || !isMobileDevice) return null;

  return (
    <section className="panel">
      <h2 className="mb-4 text-base text-ink">
        Add to home screen
      </h2>

      <p className="text-sm text-muted">
        Install DueBird on your device for quick access from your home screen.
      </p>

      <button
        type="button"
        onClick={handleClick}
        className="btn-secondary mt-3 self-start"
      >
        {deferred
          ? "Install DueBird"
          : showHelp
            ? "Hide instructions"
            : "How to install"}
      </button>

      {showHelp && (
        <div className="mt-5 border-t border-hairline pt-4">
          <p className="label">Installation instructions</p>

          {isIos ? (
            <ol className="list-decimal space-y-1.5 pl-5 text-sm text-muted">
              <li>Tap the Share button in Safari.</li>
              <li>Scroll down and tap <b>Add to Home Screen</b>.</li>
              <li>Tap <b>Add</b>.</li>
            </ol>
          ) : (
            <ol className="list-decimal space-y-1.5 pl-5 text-sm text-muted">
              <li>Open your browser menu.</li>
              <li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li>
              <li>Confirm the installation.</li>
            </ol>
          )}
        </div>
      )}
    </section>
  );
}
