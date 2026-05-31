"use client";

import { useState } from "react";

export default function HomePage() {
  const [pressed, setPressed] = useState(false);

  // Small custom activation sound. It only plays after user interaction,
  // which is required by browsers for audio playback.
  function playActivationSound() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContext();
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0, now);
    master.gain.linearRampToValueAtTime(0.13, now + 0.012);
    master.gain.exponentialRampToValueAtTime(0.001, now + 1.08);
    master.connect(ctx.destination);

    [659.25, 987.77, 1480].forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = index === 2 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now + index * 0.048);

      gain.gain.setValueAtTime(0.001, now + index * 0.048);
      gain.gain.linearRampToValueAtTime(
        0.08 / (index + 1),
        now + index * 0.048 + 0.018
      );
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        now + 0.86 + index * 0.05
      );

      osc.connect(gain);
      gain.connect(master);
      osc.start(now + index * 0.048);
      osc.stop(now + 1.05);
    });
  }

  async function handleActivate() {
    if (pressed) return;

    setPressed(true);
    playActivationSound();

    if (navigator.vibrate) {
      navigator.vibrate([12, 22, 12]);
    }

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
        return;
      }

      throw new Error(data.error || "Checkout failed");
    } catch (error) {
      console.error(error);
      setPressed(false);
      alert("Checkout is not ready yet. Add Stripe keys in Vercel settings.");
    }
  }

  return (
    <main className="page">
      <Background />

      {pressed && <div className="page-pulse" />}

      <section className="hero">
        <p className="whisper">You never know.</p>

        <h1>Press For Luck</h1>

        <p className="subtitle">
          Activate <span>15 minutes</span> of luck
        </p>

        <button
          className={`lucky-button ${pressed ? "pressed" : ""}`}
          onClick={handleActivate}
          disabled={pressed}
          aria-label="Activate 15 minutes of luck"
        >
          <span className="ring" />
          <span className="glow" />
          <span className="inside" />
          <span className="label">{pressed ? "" : "Activate"}</span>
          {pressed && <span className="flash" />}
        </button>

        <div className="price">$3</div>
      </section>

      <footer>
        <a href="/terms">Terms</a>
        <a href="/privacy">Privacy</a>
        <a href="/contact">Contact</a>
      </footer>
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
