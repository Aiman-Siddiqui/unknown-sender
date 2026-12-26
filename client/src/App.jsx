import { useState, useEffect } from "react";
import estateBackground from "./assets/estate-background.png";
import Smartphone from "./components/Smartphone.jsx";
import { ArrowRight } from "lucide-react";
import introEstate from "./assets/intro-estate.png";
import introBoathouse from "./assets/intro-boathouse.png";
import introPhotograph from "./assets/intro-photograph.png";

const introLines = [
  {
    text: "Five years ago...",
    background: introEstate,
  },
  {
    text: "Seven friends spent a weekend at the Sinclair Estate.",
    background: introEstate,
  },
  {
    text: "By Sunday morning, someone was dead.",
    background: introBoathouse,
  },
  {
    text: "Six gave their testimonies.",
    background: introBoathouse,
  },
  {
    text: "The seventh disappeared.",
    background: introPhotograph,
  },
  {
    text: "Tonight, someone remembers.",
    background: introPhotograph,
  },
];

function App() {
  const [currentScreen, setCurrentScreen] = useState("home");
  const [currentLine, setCurrentLine] = useState(0);
  const currentScene = introLines[currentLine];
  const gameTime = "23:47";

  function handleStartGame() {
    setCurrentScreen("intro");
  }

  function handleSkipIntro() {
    setCurrentScreen("game");
  }

  useEffect(() => {
    if (currentScreen !== "intro") {
      return;
    }

    const timerId = setTimeout(() => {
      if (currentLine === introLines.length - 1) {
        setCurrentScreen("game");
      } else {
        setCurrentLine((prevLine) => prevLine + 1);
      }
    }, 3000);

    return () => {
      clearTimeout(timerId);
    };
  }, [currentScreen, currentLine]);

  if (currentScreen === "intro") {
    return (
      <main className="relative flex min-h-screen flex-col items-center justify-center gap-8 overflow-hidden bg-black">
        <div
          key={currentScene.background}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat
  animate-scene motion-reduce:animate-none"
          style={{ backgroundImage: `url(${currentScene.background})` }}
        ></div>
        <div className="absolute inset-0 bg-black/55"></div>
        <p
          key={currentLine}
          className="relative z-10 animate-intro motion-reduce:animate-none px-6 text-center font-display text-4xl text-ivory"
        >
          {currentScene.text}
        </p>
        <button
          onClick={handleSkipIntro}
          type="button"
          className="z-10 absolute bottom-10 right-10 cursor-pointer text-sm
  uppercase tracking-widest text-white/60 transition-colors
  duration-300 hover:text-gold"
        >
          Skip Intro
        </button>
      </main>
    );
  }

  if (currentScreen === "game") {
    return (
      <main className="flex min-h-screen items-center justify-center overflow-hidden bg-black">
        <div className="animate-game-enter motion-reduce:animate-none">
          <Smartphone gameTime={gameTime} isTilted={false} isInteractive />
        </div>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen bg-black bg-cover bg-center bg-no-repeat text-white flex items-center justify-between px-[6%]"
      style={{ backgroundImage: `url(${estateBackground})` }}
    >
      <div>
        <h1 className="font-display text-[clamp(2.75rem,7vw,8.5rem)] uppercase text-ivory leading-[0.95] tracking-tight">
          Unknown
          <span className="block">Sender</span>
        </h1>
        <div
          aria-hidden="true"
          className="mt-8 h-px w-full bg-linear-to-r from-gold to-transparent"
        ></div>
        <p className="mt-4 font-display text-gold uppercase tracking-[0.3em] md:tracking-[0.55em] text-[clamp(0.75rem,1.3vw,1.5rem)]">
          The Seventh Member
        </p>
        <button
          onClick={handleStartGame}
          type="button"
          className="
    group mt-16 inline-flex items-center justify-center gap-6
    cursor-pointer border border-[#b99a61]
    bg-linear-to-r from-[#d8bd8b] via-[#f5e6c8] to-[#dfc495]
    px-10 py-4 md:px-16
    font-display text-[clamp(1.75rem,2.6vw,3rem)] leading-none text-[#141310]
    shadow-[0_4px_20px_rgba(0,0,0,0.35)]
    transition-all duration-300
    hover:brightness-110 hover:-translate-y-1
    focus-visible:outline-2 focus-visible:outline-offset-4
    focus-visible:outline-gold
  "
        >
          Start Game
          <ArrowRight
            size={48}
            strokeWidth={1.4}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-2"
          />
        </button>
      </div>
      <Smartphone gameTime={gameTime} isTilted />
    </main>
  );
}

export default App;
