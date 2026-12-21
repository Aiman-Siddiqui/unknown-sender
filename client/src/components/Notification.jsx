import { MessageSquareMore } from "lucide-react";
import formatTime from "../utils/formatTime";

function Notification(props) {
  const { sender, message, time } = props;

  return (
    <div className="mx-3 mt-12 rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-md flex items-center gap-3">
      <div className="shrink-0 rounded-xl bg-white/15 p-2 text-white/80">
        <MessageSquareMore size={24} aria-hidden="true" />
      </div>

      <div className="flex-1">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-white">{sender}</p>
          <time dateTime="23:47" className="text-[11px] text-white/60">
            {formatTime(time)}
          </time>
        </div>
        <p className="mt-1 text-sm text-white/80">{message}</p>
      </div>
    </div>
  );
}

export default Notification;
