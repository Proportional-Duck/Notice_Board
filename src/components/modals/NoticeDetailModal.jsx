import React, { useState } from "react";
import {
  X,
  Calendar,
  User,
  MapPin,
  Clock,
  Paperclip,
  Share2,
  Bookmark,
  Printer,
  CalendarPlus,
  Check,
  Tag,
  Users,
  Building,
  Download,
  FileText,
  Eye,
  Maximize2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNotices } from "../../context/useNotices";
import { PRIORITIES } from "../../constants/categories";
import { formatDate, calculateDaysRemaining } from "../../utils/formatters";
import { exportNoticeToCalendar } from "../../utils/calendarExport";

export default function NoticeDetailModal() {
  const { selectedNotice, setSelectedNotice, bookmarks, toggleBookmark } = useNotices();
  const [copied, setCopied] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  if (!selectedNotice) return null;

  const isBookmarked = bookmarks.includes(selectedNotice.id);
  const priorityConfig = PRIORITIES[selectedNotice.priority] || PRIORITIES.normal;
  const daysLeft = calculateDaysRemaining(selectedNotice.deadline);

  const handleShare = () => {
    const shareText = `[Apex University Notice]\n${selectedNotice.title}\n\n${selectedNotice.body}\n\nCategory: ${selectedNotice.category}\nIssued by: ${selectedNotice.author}\nDate: ${selectedNotice.date}`;
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCalendarAdd = () => {
    exportNoticeToCalendar(selectedNotice);
  };

  const handleDownloadAttachment = (file) => {
    if (file.dataUrl) {
      const link = document.createElement("a");
      link.href = file.dataUrl;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      // Mock download for initial demo files
      const blob = new Blob([`Official Notice Document: ${file.name}\n\n${selectedNotice.title}\n\n${selectedNotice.body}`], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  const imageAttachments = selectedNotice.attachments
    ? selectedNotice.attachments.filter((a) => a.type === "image" || a.name?.match(/\.(jpg|jpeg|png|webp|gif)$/i))
    : [];

  const pdfAttachments = selectedNotice.attachments
    ? selectedNotice.attachments.filter((a) => a.type === "pdf" || a.name?.endsWith(".pdf") || a.name?.endsWith(".docx"))
    : [];

  return (
    <AnimatePresence>
      <div className="modal-backdrop-overlay" onClick={() => setSelectedNotice(null)}>
        <motion.div
          className="notice-detail-dialog"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: "spring", duration: 0.45, bounce: 0.15 }}
        >
          {/* Top Priority Header Strip */}
          <div
            className="dialog-priority-bar"
            style={{ background: priorityConfig.color }}
          />

          <button
            className="dialog-close-btn"
            onClick={() => setSelectedNotice(null)}
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>

          <div className="dialog-scroll-body">
            {/* Header Badge and Category */}
            <div className="dialog-header-section">
              <div
                className="dialog-icon-cube"
                style={{
                  borderColor: `${priorityConfig.color}60`,
                  boxShadow: `0 0 25px ${priorityConfig.color}35`,
                }}
              >
                {selectedNotice.icon || "📌"}
              </div>

              <div className="dialog-header-text">
                <div className="dialog-badge-group">
                  <span
                    className="dialog-category-tag"
                    style={{ color: priorityConfig.color }}
                  >
                    {selectedNotice.category?.toUpperCase() || "NOTICE"}
                  </span>
                  <span
                    className="card-badge"
                    style={{
                      background: priorityConfig.bg,
                      color: priorityConfig.color,
                      borderColor: priorityConfig.border,
                    }}
                  >
                    {selectedNotice.priority}
                  </span>
                </div>

                <h1 className="dialog-main-title">{selectedNotice.title}</h1>
              </div>
            </div>

            {/* Featured Photo Attachment Banner (if present) */}
            {(selectedNotice.featuredImage || imageAttachments.length > 0) && (
              <div className="dialog-featured-image-box">
                <img
                  src={selectedNotice.featuredImage || imageAttachments[0].dataUrl}
                  alt={selectedNotice.title}
                  onClick={() => setPreviewImage(selectedNotice.featuredImage || imageAttachments[0].dataUrl)}
                />
                <button
                  className="dialog-zoom-img-btn"
                  onClick={() => setPreviewImage(selectedNotice.featuredImage || imageAttachments[0].dataUrl)}
                  title="Enlarge Photo"
                >
                  <Maximize2 size={16} />
                  <span>Enlarge Poster</span>
                </button>
              </div>
            )}

            {/* Structured Meta Grid */}
            <div className="dialog-meta-grid">
              <div className="dialog-meta-card">
                <div className="meta-card-label">
                  <User size={13} />
                  <span>Issued By</span>
                </div>
                <div className="meta-card-value">{selectedNotice.author}</div>
              </div>

              <div className="dialog-meta-card">
                <div className="meta-card-label">
                  <Calendar size={13} />
                  <span>Published Date</span>
                </div>
                <div className="meta-card-value">{formatDate(selectedNotice.date)}</div>
              </div>

              {selectedNotice.location && (
                <div className="dialog-meta-card">
                  <div className="meta-card-label">
                    <MapPin size={13} />
                    <span>Venue / Location</span>
                  </div>
                  <div className="meta-card-value">{selectedNotice.location}</div>
                </div>
              )}

              {selectedNotice.deadline && (
                <div className="dialog-meta-card highlight">
                  <div className="meta-card-label">
                    <Clock size={13} color="#f59e0b" />
                    <span style={{ color: "#f59e0b" }}>Deadline / Event</span>
                  </div>
                  <div className="meta-card-value">
                    {formatDate(selectedNotice.deadline)}
                    {daysLeft !== null && ` (${daysLeft > 0 ? `${daysLeft}d left` : "Today"})`}
                  </div>
                </div>
              )}

              {selectedNotice.audience && (
                <div className="dialog-meta-card">
                  <div className="meta-card-label">
                    <Users size={13} />
                    <span>Target Audience</span>
                  </div>
                  <div className="meta-card-value">{selectedNotice.audience}</div>
                </div>
              )}

              {selectedNotice.faculty && (
                <div className="dialog-meta-card">
                  <div className="meta-card-label">
                    <Building size={13} />
                    <span>Faculty</span>
                  </div>
                  <div className="meta-card-value">{selectedNotice.faculty}</div>
                </div>
              )}
            </div>

            {/* Notice Body Content */}
            <div className="dialog-body-text">
              <p>{selectedNotice.body}</p>
            </div>

            {/* Image Gallery if multiple photos uploaded */}
            {imageAttachments.length > 1 && (
              <div className="dialog-attachments-section">
                <div className="section-small-title">
                  <Eye size={14} />
                  <span>Attached Photo Posters & Flyers ({imageAttachments.length})</span>
                </div>
                <div className="dialog-photo-gallery">
                  {imageAttachments.map((img, idx) => (
                    <div key={idx} className="photo-gallery-item" onClick={() => setPreviewImage(img.dataUrl)}>
                      <img src={img.dataUrl} alt={img.name} />
                      <span className="gallery-caption">{img.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Official PDF & Circular Attachments */}
            {pdfAttachments.length > 0 && (
              <div className="dialog-attachments-section">
                <div className="section-small-title">
                  <Paperclip size={14} />
                  <span>Official PDF Documents & Circulars ({pdfAttachments.length})</span>
                </div>
                <div className="attachments-list">
                  {pdfAttachments.map((file, idx) => (
                    <div key={idx} className="attachment-item">
                      <div className="file-icon-box">
                        <FileText size={16} color="#fff" />
                        <span>PDF</span>
                      </div>
                      <div className="file-info-box">
                        <span className="file-name">{file.name}</span>
                        <span className="file-size">{file.size}</span>
                      </div>
                      <button
                        className="file-download-btn"
                        onClick={() => handleDownloadAttachment(file)}
                        title="Download PDF document"
                      >
                        <Download size={15} />
                        <span style={{ fontSize: "0.75rem", marginLeft: "4px" }}>Download</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Hashtags */}
            {selectedNotice.tags && selectedNotice.tags.length > 0 && (
              <div className="dialog-tags-section">
                <div className="section-small-title">
                  <Tag size={14} />
                  <span>Tags & Keywords</span>
                </div>
                <div className="dialog-tags-list">
                  {selectedNotice.tags.map((t, idx) => (
                    <span key={idx} className="dialog-tag-pill">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Action Bar */}
            <div className="dialog-action-bar">
              <div className="dialog-left-actions">
                <button
                  className="dialog-btn"
                  onClick={handleShare}
                  title="Copy Notice text"
                >
                  {copied ? <Check size={16} color="#10b981" /> : <Share2 size={16} />}
                  <span>{copied ? "Copied!" : "Share"}</span>
                </button>

                <button
                  className={`dialog-btn ${isBookmarked ? "active" : ""}`}
                  onClick={() => toggleBookmark(selectedNotice.id)}
                  title="Bookmark"
                >
                  <Bookmark
                    size={16}
                    fill={isBookmarked ? "#f59e0b" : "none"}
                    color={isBookmarked ? "#f59e0b" : "currentColor"}
                  />
                  <span>{isBookmarked ? "Saved" : "Save"}</span>
                </button>

                <button
                  className="dialog-btn"
                  onClick={handleCalendarAdd}
                  title="Export to Calendar (.ics)"
                >
                  <CalendarPlus size={16} />
                  <span>Add to Calendar</span>
                </button>

                <button
                  className="dialog-btn print-hide"
                  onClick={handlePrint}
                  title="Print Notice"
                >
                  <Printer size={16} />
                  <span>Print</span>
                </button>
              </div>

              <button
                className="primary-action-btn"
                onClick={() => setSelectedNotice(null)}
              >
                Close Notice
              </button>
            </div>
          </div>
        </motion.div>

        {/* Full Image Zoom Lightbox Overlay */}
        {previewImage && (
          <div
            className="lightbox-zoom-overlay"
            onClick={(e) => {
              e.stopPropagation();
              setPreviewImage(null);
            }}
          >
            <div className="lightbox-image-wrap" onClick={(e) => e.stopPropagation()}>
              <button
                className="lightbox-close-btn"
                onClick={() => setPreviewImage(null)}
              >
                <X size={22} />
              </button>
              <img src={previewImage} alt="Enlarged Poster" />
            </div>
          </div>
        )}
      </div>
    </AnimatePresence>
  );
}
