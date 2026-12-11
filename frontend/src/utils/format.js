const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

const longDateFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export const formatDate = (value) => dateFormatter.format(new Date(value));
export const formatTime = (value) => timeFormatter.format(new Date(value));
export const formatDateTime = (value) => `${formatDate(value)}, ${formatTime(value)}`;
export const formatLongDate = (value) => longDateFormatter.format(new Date(value));

// "YYYY-MM-DD" in the viewer's local time zone, for grouping and date filters.
export function toLocalDateKey(value) {
  const date = new Date(value);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function getGreeting(date) {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

const TITLES = /^(dr|mr|mrs|ms|prof)\.?$/i;

export function getInitials(name = "") {
  const parts = name.split(/\s+/).filter((part) => part && !TITLES.test(part));
  return parts
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("") || "S";
}

export function getFirstName(name = "") {
  const parts = name.split(/\s+/).filter((part) => part && !TITLES.test(part));
  return parts[0] || name;
}
