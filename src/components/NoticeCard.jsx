import React from "react";
import { Calendar, User, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function NoticeCard({ notice, onSelect, index }) {
  const getCategoryColor = () => {
    if (notice.priority === "urgent") return "#ef4444";
    if (notice.priority === "high") return "#f59e0b";
    return notice.color || "#3b82f6";
  };

  return (
    <motion.div
      className="notice-card"
      onClick={() => onSelect(notice)}
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
    >
      {/* Top Gradient Border */}
      <div
        className="card-top-accent"
        style={{
          background: `linear-gradient(90deg, ${getCategoryColor()}, #06b6d4)`,
        }}
      />

      <div className="card-content">
        {/* Header with category and priority */}
        <div className="card-header-row">
          <div
            className="card-category-badge"
            style={{ color: getCategoryColor() }}
          >
            <span>{notice.icon || "📌"}</span>
            <span>{notice.category}</span>
          </div>

          <div className={`card-priority-badge ${notice.priority}`}>
            {notice.priority}
          </div>
        </div>

        {/* Title */}
        <h3 className="card-title">{notice.title}</h3>

        {/* Body excerpt */}
        <p className="card-body-text">{notice.body}</p>

        {/* Tags */}
        {notice.tags && (
          <div className="card-tags-row">
            {notice.tags.slice(0, 2).map((tag, i) => (
              <span key={i} className="tag-pill">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer info */}
        <div className="card-footer-info">
          <div className="card-meta-author">
            <User size={13} />
            <span>{notice.author}</span>
          </div>
          <div className="card-meta-date">
            <Calendar size={13} />
            <span>{notice.date}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
