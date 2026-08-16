import React from "react";
import { X, Calendar, User, Tag, AlertCircle, Share2, Bookmark, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function NoticeModal({ notice, onClose }) {
  const [copied, setCopied] = React.useState(false);
  const [saved, setSaved] = React.useState(false);

  if (!notice) return null;

  const handleShare = () => {
    navigator.clipboard.writeText(
      `${notice.title}\n\n${notice.body}\n\nCategory: ${notice.category} | ${notice.author}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getAccentColor = () => {
    if (notice.priority === "urgent") return "#ef4444";
    if (notice.priority === "high") return "#f59e0b";
    return "#3b82f6";
  };

  return (
    <AnimatePresence>
      <div className="modal-overlay" onClick={onClose}>
        <motion.div
          className="modal-dialog"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
        >
          {/* Top color bar */}
          <div
            className="modal-accent-strip"
            style={{ background: getAccentColor() }}
          />

          <button className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>

          <div className="modal-main">
            {/* Header with Icon and Category */}
            <div className="modal-header">
              <div
                className="modal-icon-badge"
                style={{
                  border: `1px solid ${getAccentColor()}50`,
                  boxShadow: `0 0 20px ${getAccentColor()}30`,
                }}
              >
                {notice.icon || "📌"}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "8px",
                  }}
                >
                  <span
                    style={{
                      color: getAccentColor(),
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                    }}
                  >
                    {notice.category}
                  </span>
                  <span className={`card-priority-badge ${notice.priority}`}>
                    {notice.priority.toUpperCase()}
                  </span>
                </div>
                <h2 className="modal-title">{notice.title}</h2>
              </div>
            </div>

            {/* Quick Details Grid */}
            <div className="modal-details-grid">
              <div className="detail-card">
                <div className="detail-label">
                  <User size={12} style={{ display: "inline", marginRight: "4px" }} />
                  Issued By
                </div>
                <div className="detail-val">{notice.author}</div>
              </div>
              <div className="detail-card">
                <div className="detail-label">
                  <Calendar size={12} style={{ display: "inline", marginRight: "4px" }} />
                  Date Posted
                </div>
                <div className="detail-val">{notice.date}</div>
              </div>
            </div>

            {/* Body Content */}
            <div className="modal-body-content">
              <p>{notice.body}</p>
            </div>

            {/* Tags */}
            {notice.tags && notice.tags.length > 0 && (
              <div style={{ marginBottom: "2rem" }}>
                <div className="detail-label" style={{ marginBottom: "8px" }}>
                  <Tag size={12} style={{ display: "inline", marginRight: "4px" }} />
                  Tags
                </div>
                <div className="card-tags-row">
                  {notice.tags.map((tag, i) => (
                    <span key={i} className="tag-pill">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Footer Actions */}
            <div className="modal-footer-actions">
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  className="icon-btn"
                  onClick={handleShare}
                  title="Share / Copy Notice"
                  style={{ width: "auto", padding: "0 14px", gap: "6px" }}
                >
                  {copied ? <Check size={16} color="#10b981" /> : <Share2 size={16} />}
                  <span style={{ fontSize: "0.8rem" }}>
                    {copied ? "Copied!" : "Share"}
                  </span>
                </button>
                <button
                  className="icon-btn"
                  onClick={() => setSaved(!saved)}
                  title="Bookmark"
                  style={{ width: "auto", padding: "0 14px", gap: "6px" }}
                >
                  <Bookmark
                    size={16}
                    fill={saved ? "#f59e0b" : "none"}
                    color={saved ? "#f59e0b" : "currentColor"}
                  />
                  <span style={{ fontSize: "0.8rem" }}>
                    {saved ? "Saved" : "Save"}
                  </span>
                </button>
              </div>

              <button className="primary-btn" onClick={onClose}>
                Dismiss Notice
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
