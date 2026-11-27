"use client";

import React, { useEffect, useState } from "react";

const INTRO_SESSION_KEY = "beyond_leetcode_intro_shown";

export function LogoIntroOverlay() {
  const [visible, setVisible] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1") {
        return;
      }
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // If sessionStorage is blocked, do not block the site
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Schedule state update asynchronously to satisfy react-hooks/set-state-in-effect
    const startTimer = window.setTimeout(() => setVisible(true), 0);
    const fadeTimer = window.setTimeout(
      () => setFadingOut(true),
      reducedMotion ? 600 : 5900
    );
    const hideTimer = window.setTimeout(
      () => setVisible(false),
      reducedMotion ? 900 : 6500
    );

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  const handleSkip = () => {
    setFadingOut(true);
    window.setTimeout(() => setVisible(false), 300);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Beyond LeetCode Logo Intro"
      className={`intro-overlay ${fadingOut ? "intro-fade-out" : ""}`}
    >
      <style>{`
        .intro-overlay {
          position: fixed;
          inset: 0;
          z-index: 100;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: radial-gradient(ellipse at 50% 45%, #10143a 0%, #05060f 70%);
          color: #eaf0ff;
          font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
          transition: opacity 0.55s ease-out;
          opacity: 1;
        }
        .intro-overlay.intro-fade-out {
          opacity: 0;
          pointer-events: none;
        }
        .intro-stage {
          width: min(78vw, 56vh, 460px);
          aspect-ratio: 870 / 860;
          position: relative;
        }
        .intro-stage svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }
        .intro-stage svg * {
          transform-box: fill-box;
          transform-origin: center;
        }
        .intro-overlay .tile { animation: intro-tile .9s cubic-bezier(.2,.9,.3,1.2) both; }
        .intro-overlay .stem { animation: intro-stem 1s .5s cubic-bezier(.2,.9,.3,1) both; }
        .intro-overlay .body { animation: intro-body 1.1s .9s cubic-bezier(.2,.9,.3,1) both; }
        .intro-overlay .r1 { animation: intro-draw 1s 1.9s ease-out both; }
        .intro-overlay .r2 { animation: intro-draw .8s 2.8s ease-out both; }
        .intro-overlay .code { animation: intro-pop .6s 3.3s cubic-bezier(.2,.9,.3,1.4) both; }
        .intro-overlay .code.c2 { animation-delay: 3.45s; }
        .intro-overlay .code.c3 { animation-delay: 3.6s; }
        .intro-overlay .star { animation: intro-star 1s 3.7s cubic-bezier(.2,.9,.3,1.3) both; }
        .intro-overlay .glow { opacity: 0; animation: intro-flash 1.2s 4.2s ease-out both; }
        .intro-overlay .word { opacity: 0; animation: intro-fade .9s 4.5s ease-out both; }
        .intro-overlay .sub { opacity: 0; animation: intro-fade .9s 4.8s ease-out both; }
        @keyframes intro-tile { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: scale(1); } }
        @keyframes intro-stem { from { opacity: 0; transform: translate(-170px,-140px) rotate(-25deg); filter: blur(10px); } to { opacity: 1; transform: none; filter: none; } }
        @keyframes intro-body { from { opacity: 0; transform: translate(210px,170px) rotate(18deg); filter: blur(10px); } to { opacity: 1; transform: none; filter: none; } }
        @keyframes intro-draw { from { stroke-dashoffset: 1; opacity: 0; } 8% { opacity: 1; } to { stroke-dashoffset: 0; opacity: 1; } }
        @keyframes intro-pop { from { opacity: 0; transform: scale(.2); } to { opacity: 1; transform: scale(1); } }
        @keyframes intro-star { 0% { opacity: 0; transform: scale(0) rotate(-180deg); } 60% { opacity: 1; transform: scale(1.5) rotate(20deg); } 100% { opacity: 1; transform: scale(1) rotate(0); } }
        @keyframes intro-flash { 0% { opacity: 0; } 30% { opacity: .9; } 100% { opacity: 0; } }
        @keyframes intro-fade { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
        .intro-word {
          margin: 28px 0 0;
          font-size: clamp(22px, 4.5vw, 34px);
          font-weight: 700;
          letter-spacing: .04em;
        }
        .intro-word span {
          background: linear-gradient(90deg, #22e5ff, #7c6bff);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .intro-sub {
          margin: 6px 0 0;
          color: #8a93b8;
          font-size: 14px;
          letter-spacing: .12em;
        }
        .intro-skip {
          position: absolute;
          bottom: 24px;
          right: 24px;
          background: transparent;
          color: #8a93b8;
          border: 1px solid #2c3366;
          border-radius: 999px;
          padding: 6px 16px;
          font: inherit;
          font-size: 12px;
          cursor: pointer;
          transition: background .15s, color .15s;
        }
        .intro-skip:hover {
          background: #151a45;
          color: #eaf0ff;
        }
        @media (prefers-reduced-motion: reduce) {
          .intro-overlay * {
            animation-duration: .01s !important;
            animation-delay: 0s !important;
          }
        }
      `}</style>

      <div className="intro-stage">
        <svg viewBox="330 80 870 860" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Beyond LeetCode logo">
          <defs>
            <linearGradient id="intro-gB" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#22e5ff" />
              <stop offset=".22" stopColor="#eaf0ff" />
              <stop offset="1" stopColor="#f3f3ff" />
            </linearGradient>
            <linearGradient id="intro-gS" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1fb8ff" />
              <stop offset=".5" stopColor="#4a8bff" />
              <stop offset="1" stopColor="#7c3aed" />
            </linearGradient>
            <linearGradient id="intro-gR" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#22e5ff" />
              <stop offset="1" stopColor="#4f46e5" />
            </linearGradient>
            <radialGradient id="intro-gG">
              <stop offset="0" stopColor="#7c9bff" stopOpacity=".8" />
              <stop offset="1" stopColor="#7c9bff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect className="tile" x="332" y="82" width="866" height="856" rx="190" fill="#0b0c1a" />
          <circle className="glow" cx="765" cy="510" r="430" fill="url(#intro-gG)" />
          <path className="stem" d="M572 331H652L580 676L500 690C520 600 545 450 572 331Z" fill="url(#intro-gS)" />
          <path
            className="body"
            d="M542 243L572 331H795C830 331 848 355 846 378C844 402 828 428 795 428H686L636 508H820C870 508 900 545 900 590C900 640 870 672 820 672H740L488 770H820C920 770 992 690 992 600C992 545 960 490 900 466C922 448 938 418 938 378C938 300 890 243 800 243Z"
            fill="url(#intro-gB)"
          />
          <path
            className="r1"
            pathLength="1"
            strokeDasharray="1"
            d="M545 490C440 560 380 650 420 700C470 750 600 720 740 675"
            fill="none"
            stroke="url(#intro-gR)"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            className="r2"
            pathLength="1"
            strokeDasharray="1"
            d="M935 332C1050 318 1140 360 1130 430C1110 520 1040 570 992 602"
            fill="none"
            stroke="url(#intro-gR)"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path className="code" d="M712 548L666 580L710 614" fill="none" stroke="#f3f3ff" strokeWidth="14" strokeLinejoin="miter" />
          <path className="code c2" d="M778 534L732 648" fill="none" stroke="#f3f3ff" strokeWidth="14" />
          <path className="code c3" d="M796 546L842 580L790 614" fill="none" stroke="#f3f3ff" strokeWidth="14" strokeLinejoin="miter" />
          <path
            className="star"
            d="M1070 280Q1075 315 1105 325Q1075 335 1070 375Q1065 335 1035 325Q1065 315 1070 280Z"
            fill="#ffe08a"
            style={{ filter: "drop-shadow(0 0 12px #ffd76a)" }}
          />
        </svg>
      </div>
      <p className="word intro-word">
        <span>Beyond LeetCode</span>
      </p>
      <p className="sub intro-sub">with Shinzo</p>

      <button type="button" onClick={handleSkip} className="intro-skip">
        Skip intro
      </button>
    </div>
  );
}
