import rainyWallpaper from "../assets/rainy-wallpaper.png";
import Notification from "./Notification.jsx";
import formatTime from "../utils/formatTime.js";
import { BatteryFull, Wifi, Signal } from "lucide-react";

function Smartphone({ gameTime, isTilted }) {
  return (
    <div
      className={`relative aspect-9/19.5 w-[320px] shrink-0 rounded-[48px]
  bg-linear-to-br from-[#d4d4d4] via-[#424242] to-[#a68c68]
  p-0.75
  shadow-[0_30px_80px_rgba(0,0,0,0.8)]
  ${isTilted ? "rotate-[8deg]" : "rotate-0"}`}
    >
      {/* Silent switch */}
      <div
        aria-hidden="true"
        className="absolute -left-1 top-[15%] h-7 w-1.25
  rounded-l-sm bg-linear-to-r from-[#323232]
  via-[#b8b8b8] to-[#454545]"
      ></div>
      {/* Volume up */}
      <div
        aria-hidden="true"
        className="absolute -left-1 top-[24%] h-14 w-1.25
  rounded-l-sm bg-linear-to-r from-[#323232]
  via-[#b8b8b8] to-[#454545]"
      ></div>

      {/* Volume down */}
      <div
        aria-hidden="true"
        className="absolute -left-1 top-[35%] h-14 w-1.25
  rounded-l-sm bg-linear-to-r from-[#323232]
  via-[#b8b8b8] to-[#454545]"
      ></div>
      {/* Power button */}
      <div
        aria-hidden="true"
        className="absolute -right-1 top-[29%] h-20 w-1.25
  rounded-r-sm bg-linear-to-r from-[#454545]
  via-[#b8b8b8] to-[#323232]"
      ></div>
      {/* Black bezel */}
      <div className="h-full w-full rounded-[45px] bg-black p-2">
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
            dateTime={gameTime}
            className="block pt-24 text-center font-display text-7xl text-ivory"
          >
            {formatTime(gameTime, false)}
          </time>
          <Notification
            sender="Unknown Sender"
            message="There were seven of us, Alex"
            time="23:47"
          />
        </div>
      </div>
    </div>
  );
}

export default Smartphone;
