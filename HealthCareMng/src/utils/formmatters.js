// Format Firestore timestamps or normal dates
export const formatDate = (date) => {
  if (!date) return "";

  const d = new Date(date);

  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Format time (24h → 12h AM/PM)
export const formatTime = (time) => {
  if (!time) return "";

  const [hour, minute] = time.split(":");
  let h = Number(hour);
  const suffix = h >= 12 ? "PM" : "AM";

  h = h % 12 || 12;

  return `${h}:${minute} ${suffix}`;
};

// Capitalize string
export const capitalize = (text) => {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
};

// Convert name → "Rahul Sharma" → "Rahul S"
export const formatShortName = (name) => {
  if (!name) return "";

  const parts = name.split(" ");
  if (parts.length === 1) return name;

  return `${parts[0]} ${parts[1][0]}.`;
};
