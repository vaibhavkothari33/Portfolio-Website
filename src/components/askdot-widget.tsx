import Script from "next/script";

/** Askdot chat button, bottom right. Mounted once per router root. */
export function AskdotWidget() {
  return (
    <Script
      id="askdot-widget"
      src="https://askdot.vercel.app/widget.js"
      data-bot-id="bot_7b8d7f217de14ac8b461"
      strategy="afterInteractive"
    />
  );
}
