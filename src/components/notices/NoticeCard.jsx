import React from "react";
import { ArrowUpRight, Bookmark } from "lucide-react";
import { motion } from "framer-motion";
import { useNotices } from "../../context/useNotices";
import { PRIORITIES } from "../../constants/categories";
import { formatDate } from "../../utils/formatters";

export default function NoticeCard({ notice, index }) {
  const { openNotice, bookmarks, toggleBookmark } = useNotices();

  const isBookmarked = bookmarks.includes(notice.id);
  const priorityConfig = PRIORITIES[notice.priority] || PRIORITIES.normal;

  return (
    <motion.div
      className="notice-card-elegant"
      onClick={() => openNotice(notice)}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.03 }}
      whileHover={{ y: -4 }}
    >
      <div className="card-top-accent" style={{ background: priorityConfig.color }} />

      <div className="card-elegant-body">
        {/* Top Meta: Category + Priority Dot & Bookmark */}
        <div className="card-elegant-header">
          <div className="card-category-tag">
            <span
              className="category-dot"
              style={{
                background: priorityConfig.color,
                boxShadow: `0 0 8px ${priorityConfig.color}`,
              }}
            />
            <span className="category-title-text">
              {notice.category?.toUpperCase() || "NOTICE"}
            </span>
          </div>

          <div className="card-header-actions">
            {notice.priority === "urgent" && (
              <span className="priority-pill-urgent">URGENT</span>
            )}
            <button
              className={`bookmark-icon-btn ${isBookmarked ? "bookmarked" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                toggleBookmark(notice.id);
              }}
              title={isBookmarked ? "Remove bookmark" : "Save notice"}
            >
              <Bookmark
                size={16}
                fill={isBookmarked ? "#f59e0b" : "none"}
                color={isBookmarked ? "#f59e0b" : "currentColor"}
              />
            </button>
          </div>
        </div>

        {/* Notice Title */}
        <h3 className="card-elegant-title">{notice.title}</h3>

        {/* Clean Snippet Text */}
        <p className="card-elegant-excerpt">{notice.body}</p>

        {/* Minimalist Footer */}
        <div className="card-elegant-footer">
          <span className="card-author-name">{notice.author}</span>
          <div className="card-date-action">
            <span className="card-date-text">{formatDate(notice.date)}</span>
            <span className="card-open-arrow">
              <ArrowUpRight size={15} />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
