import React, { createContext, useState, useEffect, useMemo } from "react";
import { INITIAL_NOTICES } from "../constants/initialNotices";
import { sounds } from "../utils/soundEffects";

export const NoticeContext = createContext();

const STORAGE_KEY_NOTICES = "uniboard_notices_v4";
const STORAGE_KEY_BOOKMARKS = "uniboard_bookmarks_v4";
const STORAGE_KEY_SOUND = "uniboard_sound_v4";

export function NoticeProvider({ children }) {
  // Notices state with localStorage persistence
  const [notices, setNotices] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_NOTICES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
      return INITIAL_NOTICES;
    } catch {
      return INITIAL_NOTICES;
    }
  });

  // Bookmarked notices IDs
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_BOOKMARKS);
      return saved ? JSON.parse(saved) : ["not-001", "not-008"];
    } catch {
      return ["not-001", "not-008"];
    }
  });

  // Sound effects toggle
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SOUND);
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  // Navigation & View Filters
  const [viewMode, setViewMode] = useState("3d"); // '3d' | 'grid' | 'timeline' | 'bookmarks'
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedFaculty, setSelectedFaculty] = useState("All Faculties");
  const [selectedPriority, setSelectedPriority] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("date"); // 'date' | 'priority' | 'deadline' | 'title'

  // Modals & Active Selections
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Sync state to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_NOTICES, JSON.stringify(notices));
    } catch (e) {}
  }, [notices]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(bookmarks));
    } catch (e) {}
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SOUND, JSON.stringify(soundEnabled));
      sounds.enabled = soundEnabled;
    } catch (e) {}
  }, [soundEnabled]);

  // Toggle Bookmark helper
  const toggleBookmark = (id) => {
    sounds.playBookmark();
    setBookmarks((prev) => {
      if (prev.includes(id)) {
        return prev.filter((bId) => bId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Add Notice
  const addNotice = (newNotice) => {
    sounds.playCardOpen();
    setNotices((prev) => [newNotice, ...prev]);
  };

  // Select Notice helper with sound
  const openNotice = (notice) => {
    sounds.playCardOpen();
    setSelectedNotice(notice);
  };

  // Filtered and Sorted notices list
  const filteredNotices = useMemo(() => {
    return notices
      .filter((notice) => {
        // Bookmarks view filter
        if (viewMode === "bookmarks" && !bookmarks.includes(notice.id)) {
          return false;
        }

        // Category filter (case-insensitive)
        if (
          selectedCategory !== "all" &&
          notice.category?.toLowerCase() !== selectedCategory.toLowerCase()
        ) {
          return false;
        }

        // Faculty filter
        if (
          selectedFaculty !== "All Faculties" &&
          notice.faculty &&
          notice.faculty !== selectedFaculty &&
          notice.faculty !== "All Faculties"
        ) {
          return false;
        }

        // Priority filter
        if (
          selectedPriority !== "all" &&
          notice.priority?.toLowerCase() !== selectedPriority.toLowerCase()
        ) {
          return false;
        }

        // Search Query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = notice.title?.toLowerCase().includes(q);
          const matchBody = notice.body?.toLowerCase().includes(q);
          const matchAuthor = notice.author?.toLowerCase().includes(q);
          const matchLocation = notice.location && notice.location.toLowerCase().includes(q);
          const matchTags = notice.tags && notice.tags.some((t) => t.toLowerCase().includes(q));

          if (!matchTitle && !matchBody && !matchAuthor && !matchLocation && !matchTags) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "priority") {
          const pRank = { urgent: 4, high: 3, normal: 2, info: 1 };
          return (pRank[b.priority] || 0) - (pRank[a.priority] || 0);
        }
        if (sortBy === "deadline") {
          if (!a.deadline) return 1;
          if (!b.deadline) return -1;
          return new Date(a.deadline) - new Date(b.deadline);
        }
        if (sortBy === "title") {
          return (a.title || "").localeCompare(b.title || "");
        }
        // Default by date descending
        return new Date(b.date || 0) - new Date(a.date || 0);
      });
  }, [notices, bookmarks, viewMode, selectedCategory, selectedFaculty, selectedPriority, searchQuery, sortBy]);

  // Urgent notices for alerts & ticker
  const urgentNotices = useMemo(() => {
    return notices.filter((n) => n.priority === "urgent");
  }, [notices]);

  const value = {
    notices,
    bookmarks,
    soundEnabled,
    setSoundEnabled,
    viewMode,
    setViewMode,
    selectedCategory,
    setSelectedCategory,
    selectedFaculty,
    setSelectedFaculty,
    selectedPriority,
    setSelectedPriority,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    selectedNotice,
    setSelectedNotice,
    openNotice,
    isCreateModalOpen,
    setIsCreateModalOpen,
    toggleBookmark,
    addNotice,
    filteredNotices,
    urgentNotices,
  };

  return <NoticeContext.Provider value={value}>{children}</NoticeContext.Provider>;
}

export { useNotices } from "./useNotices";
