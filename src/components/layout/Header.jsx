import React, { useState, useEffect } from "react";
import {
  Plus,
  Bookmark,
  Volume2,
  VolumeX,
  Search,
} from "lucide-react";
import { useNotices } from "../../context/useNotices";
import UniversityLogo from "../common/UniversityLogo";

export default function Header() {
  const {
    bookmarks,
    soundEnabled,
    setSoundEnabled,
    setIsCreateModalOpen,
    searchQuery,
    setSearchQuery,
    setViewMode,
    setSelectedCategory,
  } = useNotices();

  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="header">
      <div className="header-inner">
        {/* Brand Logo with Custom 3D Shield Emblem */}
        <div
          className="brand-logo"
          onClick={() => {
            setViewMode("3d");
            setSelectedCategory("all");
            setSearchQuery("");
          }}
          title="UniBoard 3D - Home"
        >
          <UniversityLogo size={46} animated={true} showText={true} />
        </div>

        {/* Global Quick Search */}
        <div className="header-search-wrap">
          <Search className="header-search-icon" size={16} />
          <input
            type="text"
            className="header-search-input"
            placeholder="Quick search notices, faculties, exams..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Header Right Actions */}
        <div className="header-actions">
          {/* Live Clock */}
          <div className="live-clock-pill">
            <span className="live-dot" />
            <span className="live-time-text">{time} UTC</span>
          </div>

          {/* Sound FX Toggle */}
          <button
            className="header-icon-btn"
            onClick={() => setSoundEnabled(!soundEnabled)}
            title={soundEnabled ? "Mute UI Sound Effects" : "Enable Sound Effects"}
          >
            {soundEnabled ? <Volume2 size={18} color="#818cf8" /> : <VolumeX size={18} color="#64748b" />}
          </button>

          {/* Saved / Bookmarks Tab Shortcut */}
          <button
            className="header-icon-btn bookmark-btn"
            onClick={() => setViewMode("bookmarks")}
            title="View Saved Bookmarks"
          >
            <Bookmark size={18} color="#f59e0b" />
            {bookmarks.length > 0 && (
              <span className="badge-count">{bookmarks.length}</span>
            )}
          </button>

          {/* Post Notice CTA */}
          <button
            className="post-notice-cta"
            onClick={() => setIsCreateModalOpen(true)}
          >
            <Plus size={16} />
            <span>Post Notice</span>
          </button>
        </div>
      </div>
    </header>
  );
}
