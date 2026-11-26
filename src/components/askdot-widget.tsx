"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

/** Askdot chat button, bottom right. Mounted once per router root. */
export function AskdotWidget() {
  return (
    <>
      <Script
        id="askdot-widget"
        src="https://askdot.vercel.app/widget.js"
        data-bot-id="bot_7b8d7f217de14ac8b461"
        strategy="afterInteractive"
      />
      <AskdotPointer />
    </>
  );
}

/**
 * Spinning text ring and hand-drawn arrow around the chat button. Shown only
 * once the widget has mounted (it doesn't on disallowed hosts). The arrow goes
 * after the first click; the ring stays.
 */
function AskdotPointer() {
  const [mounted, setMounted] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    let host: Element | null = null;
    const dismiss = () => setClicked(true);
    const attach = () => {
      if (host) return;
      host = document.querySelector("[data-askdot-widget]");
      if (!host) return;
      // The widget's shadow root is closed; its clicks surface on the host.
      host.addEventListener("click", dismiss, { once: true });
      setMounted(true);
      observer.disconnect();
    };
    const observer = new MutationObserver(attach);
    observer.observe(document.body, { childList: true, subtree: true });
    attach();

    return () => {
      observer.disconnect();
      host?.removeEventListener("click", dismiss);
    };
  }, []);

  if (!mounted) return null;

  return (
    <>
      <TextRing />
      {!clicked && <Arrow />}
    </>
  );
}

// The widget's button is 58px, 20px in from the corner, so its centre is 49px
// from each edge; this 108px ring is centred on it.
function TextRing() {
  return (
    <svg
      viewBox="0 0 108 108"
      className="pointer-events-none fixed -bottom-[5px] -right-[5px] z-40 h-[108px] w-[108px] text-strong motion-safe:animate-[spin_14s_linear_infinite] max-sm:hidden"
      aria-hidden="true"
    >
      <defs>
        <path
          id="askdot-ring"
          d="M54 54 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0"
        />
      </defs>
      <text fill="currentColor" fontSize="9.5" fontWeight="600">
        <textPath href="#askdot-ring" textLength="249">
          ASK ME ANYTHING ➜ TRY ASKDOT ➜
        </textPath>
      </text>
    </svg>
  );
}

function Arrow() {
  return (
    <div
      className="pointer-events-none fixed bottom-[104px] right-11 z-40 flex flex-col items-end"
      aria-hidden="true"
    >
      <span
        className="mr-5 -rotate-6 whitespace-nowrap text-sm text-body"
        style={{ fontFamily: '"Comic Sans MS", "Segoe Print", cursive' }}
      >
        try Askdot!
      </span>
      <svg
        viewBox="0 0 48 52"
        className="h-[52px] w-12 text-brand motion-safe:animate-bounce"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 4 C30 8, 44 22, 42 46" />
        <path d="M34 38 L42 47 L47 36" />
      </svg>
    </div>
  );
}
