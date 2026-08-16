import React from "react";
import { Bookmark, Trash2, ArrowLeft } from "lucide-react";
import { useNotices } from "../../context/NoticeContext";
import NoticeCard from "./NoticeCard";

export default function NoticeBookmarks() {
  const { notices, bookmarks, toggleBookmark, setViewMode } = useNotices();

  const savedNotices = notices.filter((n) => bookmarks.includes(n.id));

  return (
    <div className="bookmarks-container">
      <div className="bookmarks-header">
        <div>
          <button className="back-btn" onClick={() => setViewMode("grid")}>
            <ArrowLeft size={16} />
            <span>Back to All Notices</span>
          </button>
          <h2 className="bookmarks-title">
            <Bookmark size={24} color="#f59e0b" style={{ marginRight: "10px", display: "inline" }} />
            Saved & Starred Announcements ({savedNotices.length})
          </h2>
          <p className="bookmarks-subtitle">
            Your personal pinned collection of university notices stored locally on your device.
          </p>
        </div>
      </div>

      {savedNotices.length > 0 ? (
        <div className="notices-grid-layout">
          {savedNotices.map((notice, idx) => (
            <NoticeCard key={notice.id} notice={notice} index={idx} />
          ))}
        </div>
      ) : (
        <div className="empty-view-state">
          <div className="empty-icon">⭐</div>
          <h3>No Bookmarked Notices Yet</h3>
          <p>Click the bookmark ribbon on any notice card to save it to your personal list.</p>
          <button className="primary-action-btn" onClick={() => setViewMode("grid")} style={{ marginTop: "1rem" }}>
            Browse Announcements
          </button>
        </div>
      )}
    </div>
  );
}
