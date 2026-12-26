import { useState, useEffect } from "react";
import rainyWallpaper from "../assets/rainy-wallpaper.png";
import Notification from "./Notification.jsx";
import MessageBubble from "./MessageBubble.jsx";
import formatTime from "../utils/formatTime.js";
import {
  BatteryFull,
  Wifi,
  Signal,
  ChevronLeft,
  UserRound,
} from "lucide-react";

const messages = [
  {
    id: 1,
    sender: "Unknown Sender",
    text: "There were seven of us, Alex.",
    time: "23:47",
    isOutgoing: false,
  },
  {
    id: 2,
    sender: "Unknown Sender",
    text: "Do you remember her?",
    time: "23:48",
    isOutgoing: false,
  },
];

const replyOptions = [
  {
    id: 1,
    text: "Who is this?",
    response: "Five years, and that's your first question?",
  },
  {
    id: 2,
    text: "You mean Isabelle?",
    response: "Interesting. You remember her name.",
  },
  {
    id: 3,
    text: "How did you get this number?",
    response: "You gave it to me, Alex. Five years ago.",
  },
];

function Smartphone({ gameTime, isTilted, isInteractive = false }) {
  const [phoneScreen, setPhoneScreen] = useState("lock");
  const [visibleMessages, setVisibleMessages] = useState([messages[0]]);
  const [isTyping, setIsTyping] = useState(false);
  const [pendingResponse, setPendingResponse] = useState(null);

  useEffect(() => {
    if (phoneScreen !== "conversation") {
      return;
    }

    if (visibleMessages.length !== 1 && pendingResponse === null) {
      return;
    }

    const typingTimer = setTimeout(() => {
      setIsTyping(true);
    }, 1000);

    const messageTimer = setTimeout(() => {
      setIsTyping(false);

      const incomingMessage =
        pendingResponse !== null
          ? {
              id: visibleMessages.length + 1,
              sender: "Unknown Sender",
              text: pendingResponse,
              time: "23:50",
              isOutgoing: false,
            }
          : messages[1];

      setVisibleMessages((prevMessages) => [...prevMessages, incomingMessage]);

      setPendingResponse(null);
    }, 3000);

    return () => {
      clearTimeout(typingTimer);
      clearTimeout(messageTimer);
    };
  }, [phoneScreen, visibleMessages.length, pendingResponse]);

  function handleNotificationClick() {
    setPhoneScreen("conversation");
  }

  function handleBackToLock() {
    setPhoneScreen("lock");
    setIsTyping(false);
  }

  function handleReply(option) {
    const newMessage = {
      id: visibleMessages.length + 1,
      sender: "Alex",
      text: option.text,
      time: "23:49",
      isOutgoing: true,
    };

    setVisibleMessages((prevMessages) => [...prevMessages, newMessage]);
    setPendingResponse(option.response);
  }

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
            className="absolute top-3 left-1/2 z-10 h-6 w-24
  -translate-x-1/2 rounded-full bg-black"
          ></div>
          {/* Status icons */}
          <div
            aria-hidden="true"
            className="absolute top-4 right-6 z-10 flex items-center gap-1 text-white/90"
          >
            <Signal size={14} />
            <Wifi size={14} />
            <BatteryFull size={18} />
          </div>
          {phoneScreen === "lock" && (
            <>
              {/* Lock screen clock */}
              <time
                dateTime={gameTime}
                className="block pt-24 text-center font-display text-7xl text-ivory"
              >
                {formatTime(gameTime, false)}
              </time>

              {/* Notification */}
              <Notification
                sender={messages[0].sender}
                message={messages[0].text}
                time={messages[0].time}
                onOpen={isInteractive ? handleNotificationClick : undefined}
              />
            </>
          )}
          {phoneScreen === "conversation" && (
            <div className="flex h-full flex-col bg-black/50">
              {/* Conversation header */}
              <header
                className="flex items-center gap-3 border-b border-white/10
      bg-black/40 px-3 pt-14 pb-4 backdrop-blur-md"
              >
                <button
                  onClick={handleBackToLock}
                  type="button"
                  aria-label="Back to lock screen"
                  className="cursor-pointer text-white transition-colors hover:text-gold"
                >
                  <ChevronLeft size={24} />
                </button>

                <div className="rounded-full bg-white/15 p-2 text-white/80">
                  <UserRound size={22} />
                </div>

                <div>
                  <h2 className="text-sm font-semibold text-white">
                    {messages[0].sender}
                  </h2>
                  <p className="text-xs text-white/60">Private number</p>
                </div>
              </header>
              {/* Messages */}
              <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
                {visibleMessages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))}
                {isTyping && (
                  <div
                    className="flex items-center gap-1 self-start rounded-2xl
    rounded-tl-sm border border-white/10 bg-white/15
    px-4 py-4 backdrop-blur-md"
                  >
                    <span className="size-2 rounded-full bg-white/70 animate-bounce"></span>

                    <span className="size-2 rounded-full bg-white/70 animate-bounce [animation-delay:150ms]"></span>

                    <span className="size-2 rounded-full bg-white/70 animate-bounce [animation-delay:300ms]"></span>
                  </div>
                )}
              </div>
              {visibleMessages.length === 2 && !isTyping && (
                <div className="flex flex-col gap-2 p-4">
                  {replyOptions.map((option) => (
                    <button
                      onClick={() => handleReply(option)}
                      key={option.id}
                      type="button"
                      className="cursor-pointer rounded-xl border border-gold/30
        bg-gold/10 px-4 py-3 text-sm text-gold
        transition-colors duration-300 hover:bg-gold/20"
                    >
                      {option.text}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Smartphone;
