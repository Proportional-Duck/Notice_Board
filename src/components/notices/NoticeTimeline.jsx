import React from "react";
import { Calendar, Clock, MapPin, ArrowRight, Bookmark } from "lucide-react";
import { motion } from "framer-motion";
import { useNotices } from "../../context/NoticeContext";
import { PRIORITIES } from "../../constants/categories";
import { formatDate, calculateDaysRemaining } from "../../utils/formatters";

export default function NoticeTimeline() {
  const { filteredNotices, openNotice, bookmarks, toggleBookmark } = useNotices();

  // Filter notices that have deadlines/event dates
  const timelineNotices = filteredNotices
    .filter((n) => n.deadline)
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  if (timelineNotices.length === 0) {
    return (
      <div className="empty-view-state">
        <div className="empty-icon">📅</div>
        <h3>No scheduled events or deadlines found</h3>
        <p>Try resetting filters or category selections.</p>
      </div>
    );
  }

  return (
    <div className="timeline-container">
      <div className="timeline-header-intro">
        <h2>University Academic & Event Schedule</h2>
        <p>Chronological roadmap of all upcoming campus deadlines, examinations, and events.</p>
      </div>

      <div className="timeline-items-wrapper">
        {timelineNotices.map((notice, idx) => {
          const daysLeft = calculateDaysRemaining(notice.deadline);
          const priorityConfig = PRIORITIES[notice.priority] || PRIORITIES.normal;
          const isBookmarked = bookmarks.includes(notice.id);

          return (
            <motion.div
              key={notice.id}
              className="timeline-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
            >
              {/* Timeline Marker Point */}
              <div
                className="timeline-marker"
                style={{
                  background: priorityConfig.color,
                  boxShadow: `0 0 15px ${priorityConfig.color}`,
                }}
              >
                <span className="marker-inner-dot" />
              </div>

              {/* Timeline Card */}
              <div
                className="timeline-card"
                onClick={() => openNotice(notice)}
              >
                <div className="timeline-card-header">
                  <div className="timeline-date-badge">
                    <Calendar size={14} color="#818cf8" />
                    <span>Target Date: {formatDate(notice.deadline)}</span>
                  </div>

                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <span
                      className="card-badge"
                      style={{
                        background: priorityConfig.bg,
                        color: priorityConfig.color,
                        borderColor: priorityConfig.border,
                      }}
                    >
                      {notice.priority}
                    </span>

                    <button
                      className={`card-bookmark-btn ${isBookmarked ? "saved" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(notice.id);
                      }}
                    >
                      <Bookmark
                        size={14}
                        fill={isBookmarked ? "#f59e0b" : "none"}
                        color={isBookmarked ? "#f59e0b" : "currentColor"}
                      />
                    </button>
                  </div>
                </div>

                <h3 className="timeline-title">{notice.title}</h3>
                <p className="timeline-snippet">{notice.body}</p>

                <div className="timeline-meta-row">
                  {notice.location && (
                    <div className="timeline-location">
                      <MapPin size={13} />
                      <span>{notice.location}</span>
                    </div>
                  )}

                  {daysLeft !== null && (
                    <div className="timeline-days-badge">
                      <Clock size={13} color="#f59e0b" />
                      <span>
                        {daysLeft <= 0
                          ? "Due Today"
                          : `${daysLeft} days remaining`}
                      </span>
                    </div>
                  )}

                  <div className="timeline-view-btn">
                    <span>Inspect Details</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
