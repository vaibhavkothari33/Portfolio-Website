import { ArrowUpRight } from "lucide-react";

const steps = [
  "Give it your web pages, PDFs, or FAQs.",
  "Paste one line of code on your site.",
  "Visitors get answers from your content, with the source shown.",
];

export default function AskdotSection() {
  return (
    <section
      id="askdot"
      className="w-full scroll-mt-6 border-b border-line bg-canvas px-4 py-16 text-strong md:px-10 md:py-20"
      aria-labelledby="askdot-heading"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 border border-brand/40 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.25em] text-brand">
            <span aria-hidden>✕</span> New · Askdot
          </p>
          <h2
            id="askdot-heading"
            className="text-2xl font-bold leading-tight tracking-tight md:text-4xl"
          >
            Visitors leave when they can&apos;t find an answer.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-dim md:text-base">
            Askdot adds an AI assistant to your website in minutes. It answers
            from your own content, and admits when it doesn&apos;t know.
          </p>
          <ol className="mt-6 space-y-2.5 text-sm text-body">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="font-mono text-xs leading-5 text-brand">
                  0{index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <a
            href="https://askdot.vercel.app/"
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-invert px-5 py-2.5 text-sm font-medium text-invert-fg transition-colors hover:bg-invert-hover"
          >
            Build your assistant free
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <p className="mt-3 text-xs text-subtle">
            Try it now: the chat button in the corner is Askdot, running on this
            site.
          </p>
        </div>

        <video
          className="aspect-video w-full rounded-xl border border-line bg-well"
          src="/askdot-launch.mp4"
          poster="/motion/askdot.jpg"
          controls
          playsInline
          preload="none"
          aria-label="Askdot launch film"
        />
      </div>
    </section>
  );
}
