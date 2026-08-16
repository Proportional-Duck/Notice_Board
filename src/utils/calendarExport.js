/**
 * Generates and downloads an iCalendar (.ics) event file
 */
export function exportNoticeToCalendar(notice) {
  if (!notice) return;

  const title = notice.title.replace(/\n/g, " ");
  const description = `${notice.body}\n\nCategory: ${notice.category}\nIssued by: ${notice.author}\nLocation: ${notice.location || "Campus"}`;
  const location = notice.location || "University Campus";

  // Use notice.deadline or date
  const targetDate = notice.deadline ? new Date(notice.deadline) : new Date(notice.date);
  const formattedDate = targetDate.toISOString().replace(/-|:|\.\d+/g, "").slice(0, 15) + "Z";

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Apex University//Notice Board//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:notice-${notice.id}@apex.edu`,
    `DTSTAMP:${formattedDate}`,
    `DTSTART:${formattedDate}`,
    `DTEND:${formattedDate}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description.replace(/\n/g, "\\n")}`,
    `LOCATION:${location}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `${notice.title.slice(0, 30).replace(/\s+/g, "_")}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
