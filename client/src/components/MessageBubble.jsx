import formatTime from "../utils/formatTime.js";

function MessageBubble({ message }) {
  return (
    <div
      className={`max-w-[85%] rounded-2xl border px-3 py-2 backdrop-blur-md
                      ${
                        message.isOutgoing
                          ? "self-end rounded-tr-sm border-gold/30 bg-gold/25"
                          : "self-start rounded-tl-sm border-white/10 bg-white/15"
                      }`}
    >
      <p className="text-sm leading-relaxed text-white">{message.text}</p>

      <time
        dateTime={message.time}
        className="mt-1 block text-right text-[10px] text-white/60"
      >
        {formatTime(message.time)}
      </time>
    </div>
  );
}

export default MessageBubble;
