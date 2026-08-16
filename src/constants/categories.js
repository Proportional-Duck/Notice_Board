export const CATEGORIES = [
  { id: "all", name: "All Notices", icon: "LayoutGrid", color: "#10b981" },
  { id: "academic", name: "Academic & Exams", icon: "GraduationCap", color: "#10b981" },
  { id: "events", name: "Events & Seminars", icon: "Calendar", color: "#06b6d4" },
  { id: "research", name: "Research & Grants", icon: "Microscope", color: "#34d399" },
  { id: "admin", name: "Administration", icon: "Building2", color: "#f59e0b" },
  { id: "sports", name: "Sports & Athletics", icon: "Trophy", color: "#f43f5e" },
  { id: "student-affairs", name: "Student Affairs", icon: "Users", color: "#10b981" },
  { id: "finance", name: "Financial & Scholarships", icon: "Coins", color: "#f59e0b" },
  { id: "ict", name: "ICT & Technical", icon: "Cpu", color: "#06b6d4" },
  { id: "housing", name: "Housing & Hostels", icon: "Home", color: "#34d399" },
];

export const FACULTIES = [
  "All Faculties",
  "Faculty of Engineering",
  "Faculty of Science & Computing",
  "Faculty of Medical Sciences",
  "Faculty of Arts & Humanities",
  "Faculty of Business & Law",
  "Faculty of Social Sciences",
  "School of Postgraduate Studies",
];

export const AUDIENCE_TYPES = [
  "All Students & Staff",
  "Undergraduate Students",
  "Postgraduate / Masters",
  "Academic Staff & Faculty",
  "Final Year Students",
];

export const PRIORITIES = {
  urgent: {
    label: "Urgent Action Required",
    color: "#f43f5e", // Rose Crimson
    bg: "rgba(244, 63, 94, 0.16)",
    border: "rgba(244, 63, 94, 0.4)",
  },
  high: {
    label: "High Priority",
    color: "#f59e0b", // Sunburst Amber
    bg: "rgba(245, 158, 11, 0.16)",
    border: "rgba(245, 158, 11, 0.4)",
  },
  normal: {
    label: "General Notice",
    color: "#10b981", // Luminescent Emerald
    bg: "rgba(16, 185, 129, 0.15)",
    border: "rgba(16, 185, 129, 0.35)",
  },
  info: {
    label: "Information Only",
    color: "#06b6d4", // Mint Cyan
    bg: "rgba(6, 182, 212, 0.15)",
    border: "rgba(6, 182, 212, 0.35)",
  },
};
