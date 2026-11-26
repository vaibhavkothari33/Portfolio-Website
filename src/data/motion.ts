export type MotionCut = {
  id: string;
  reel: string;
  title: string;
  kind: string;
  src: string;
  poster: string;
  duration: number;
  description: string;
};

export const motionCuts: MotionCut[] = [
  {
    id: "askdot",
    reel: "01",
    title: "Askdot",
    kind: "Launch film",
    src: "/askdot-launch.mp4",
    poster: "/motion/askdot.jpg",
    duration: 47,
    description:
      "The launch film for Askdot: customer questions, a website's content going in, and a chat widget answering from it.",
  },
  {
    id: "sythra-launch",
    reel: "02",
    title: "Sythra Launch",
    kind: "Launch film",
    src: "/sythra-launch-full-web.mp4",
    poster: "/motion/sythra-launch.jpg",
    duration: 72,
    description:
      "Learn by doing, not by watching: lessons, quick checks, coding labs, and a guided project inside Sythra.",
  },
  {
    id: "sythra",
    reel: "03",
    title: "Sythra Cinema",
    kind: "Product film",
    src: "/SythraCinemafinal.mp4",
    poster: "/motion/sythra.jpg",
    duration: 70,
    description:
      "A cinema pass for Sythra — kinetic type, product UI, and the learning loop in motion.",
  },
  {
    id: "agentic",
    reel: "04",
    title: "Sythra Agentic",
    kind: "Product demo",
    src: "/sythra-agentic-demo.mp4",
    poster: "/motion/agentic.jpg",
    duration: 62,
    description:
      "The agentic tutor in a live lesson — quizzes, hints, and the mascot walking a concept through the loop.",
  },
  {
    id: "vantage",
    reel: "05",
    title: "Vantage",
    kind: "Product walkthrough",
    src: "/demo.mp4",
    poster: "/motion/demo.jpg",
    duration: 96,
    description:
      "A walkthrough of bring-your-own-key settings — pick a provider, paste a key, verify the model.",
  },
];
