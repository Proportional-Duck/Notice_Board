export function formatDate(dateString) {
  if (!dateString) return "";
  try {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  } catch {
    return dateString;
  }
}

export function calculateDaysRemaining(deadlineDate) {
  if (!deadlineDate) return null;
  const now = new Date();
  const target = new Date(deadlineDate);
  const diffTime = target - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}
