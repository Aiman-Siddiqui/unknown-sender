import { MessageSquareMore } from "lucide-react";
import formatTime from "../utils/formatTime";

function Notification(props) {
  const { sender, message, time, onOpen } = props;

  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={!onOpen}
      className="mx-3 mt-12 flex w-[calc(100%-1.5rem)] items-center gap-3
      rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-md
      text-left transition-colors duration-300 enabled:cursor-pointer enabled:hover:bg-white/20 disabled:cursor-default"
    >
      <span className="shrink-0 rounded-xl bg-white/15 p-2 text-white/80">
        <MessageSquareMore size={24} aria-hidden="true" />
      </span>
      <span className="flex-1">
        <span className="flex items-center justify-between">
          <span className="text-sm font-semibold text-white">{sender}</span>

          <time dateTime={time} className="text-[11px] text-white/60">
            {formatTime(time)}
          </time>
        </span>
        <span className="mt-1 block text-sm text-white/80">{message}</span>
      </span>
    </button>
  );
}

export default Notification;
