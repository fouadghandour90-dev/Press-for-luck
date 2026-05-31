"use client";

import { useEffect, useMemo, useState } from "react";

export default function SuccessPage() {
  // A completed payment returns the user here.
  // The ritual starts immediately on this page.
  const DURATION = 15 * 60;
  const [secondsLeft, setSecondsLeft] = useState(DURATION);
  const [showWhisper, setShowWhisper] = useState(false);

  useEffect(() => {
    const whisperTimeout = setTimeout(() => setShowWhisper(true), 30000);

    const interval = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(interval);
          clearTimeout(whisperTimeout);
          return 0;
        }

        return s - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
      clearTimeout(whisperTimeout);
    };
  }, []);

  // This is intentionally a countdown / depletion animation.
  // The circle starts full and slowly empties as luck time is consumed.
  const remainingProgress = useMemo(() => {
    return (secondsLeft / DURATION) * 100;
  }, [secondsLeft]);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <main className="page">
      <Background />

      <section className="hero">
        <h1>Press For Luck</h1>

        <div
          className="timer-circle"
          style={{
            background: `conic-gradient(from -90deg, #ff3da7 0%, #39c9ff ${Math.max(
              remainingProgress - 32,
              0
            )}%, #f8c34a ${remainingProgress}%, rgba(255,255,255,0.09) ${remainingProgress}%, rgba(255,255,255,0.07) 100%)`,
          }}
        >
          <span className="timer-inside" />
          <span className="timer-text">
            {secondsLeft > 0 ? `${minutes}:${seconds}` : "00:00"}
          </span>
        </div>

        <div className="after-message">
          {secondsLeft === 0
            ? "Luck expired."
            : showWhisper
              ? "Use it well."
              : ""}
        </div>
      </section>
    </main>
  );
}

function Background() {
  return (
    <>
      <div className="base-bg" />
      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <div className="orb orb-c" />
      <div className="vignette" />
    </>
  );
}
