export default function formatTime(time, showPeriod = true) {
  const [hours, minutes] = time.split(":");
  const hour = Number(hours);
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;

  return `${displayHour}:${minutes} ${showPeriod ? `${period}` : ""}`;
}
