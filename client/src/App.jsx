import estateBackground from "./assets/estate-background.png";
import rainyWallpaper from "./assets/rainy-wallpaper.png";
import {
  ArrowRight,
  MessageSquareMore,
  BatteryFull,
  Wifi,
  Signal,
} from "lucide-react";

function App() {
  return (
    <main
      className="min-h-screen bg-black bg-cover bg-center bg-no-repeat text-white flex items-center justify-between px-[6%]"
      style={{ backgroundImage: `url(${estateBackground})` }}
    >
      <div>
        <h1 className="font-display text-[clamp(2.75rem,7vw,8.5rem)] uppercase text-ivory leading-[0.95] tracking-[-0.025em]">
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
      {/* Smartphone */}
      <div
        className="relative aspect-[9/19.5] w-[320px] shrink-0 rounded-[48px]
  bg-linear-to-br from-[#d4d4d4] via-[#424242] to-[#a68c68]
  p-[3px] rotate-[8deg]
  shadow-[0_30px_80px_rgba(0,0,0,0.8)]"
      >
        {/* Silent switch */}
        <div
          aria-hidden="true"
          className="absolute -left-[4px] top-[15%] h-7 w-[5px]
  rounded-l-sm bg-linear-to-r from-[#323232]
  via-[#b8b8b8] to-[#454545]"
        ></div>
        {/* Volume up */}
        <div
          aria-hidden="true"
          className="absolute -left-[4px] top-[24%] h-14 w-[5px]
  rounded-l-sm bg-linear-to-r from-[#323232]
  via-[#b8b8b8] to-[#454545]"
        ></div>

        {/* Volume down */}
        <div
          aria-hidden="true"
          className="absolute -left-[4px] top-[35%] h-14 w-[5px]
  rounded-l-sm bg-linear-to-r from-[#323232]
  via-[#b8b8b8] to-[#454545]"
        ></div>
        {/* Power button */}
        <div
          aria-hidden="true"
          className="absolute -right-[4px] top-[29%] h-20 w-[5px]
  rounded-r-sm bg-linear-to-r from-[#454545]
  via-[#b8b8b8] to-[#323232]"
        ></div>
        {/* Black bezel */}
        <div className="h-full w-full rounded-[45px] bg-black p-[8px]">
          {/* Display */}
          <div
            className="relative h-full w-full overflow-hidden rounded-[37px] bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${rainyWallpaper})` }}
          >
            {/* Camera Cutout */}
            <div
              aria-hidden="true"
              className="absolute top-3 left-1/2 h-6 w-24
  -translate-x-1/2 rounded-full bg-black"
            ></div>
            {/* Status icons */}
            <div
              aria-hidden="true"
              className="absolute top-4 right-6 flex items-center gap-1 text-white/90"
            >
              <Signal size={14} />
              <Wifi size={14} />
              <BatteryFull size={18} />
            </div>
            {/* Lock screen clock */}
            <time
              dateTime="23:47"
              className="block pt-24 text-center font-display text-7xl text-ivory"
            >
              11:47
            </time>
            {/* Notification */}
            <div className="mx-3 mt-12 rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-md flex items-center gap-3">
              <div className="shrink-0 rounded-xl bg-white/15 p-2 text-white/80">
                <MessageSquareMore size={24} aria-hidden="true" />
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">
                    Unknown Sender
                  </p>
                  <time dateTime="23:47" className="text-[11px] text-white/60">
                    11:47 PM
                  </time>
                </div>
                <p className="mt-1 text-sm text-white/80">
                  There were seven of us, Alex.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
