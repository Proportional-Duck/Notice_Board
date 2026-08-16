import React, { useState, useRef } from "react";
import {
  X,
  PlusCircle,
  CheckCircle,
  FileText,
  Calendar,
  Building,
  Users,
  MapPin,
  UploadCloud,
  File,
  Image as ImageIcon,
  Trash2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNotices } from "../../context/useNotices";
import { CATEGORIES, FACULTIES, AUDIENCE_TYPES } from "../../constants/categories";

export default function CreateNoticeModal() {
  const { isCreateModalOpen, setIsCreateModalOpen, addNotice } = useNotices();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    category: "academic",
    faculty: "All Faculties",
    priority: "normal",
    audience: "All Students & Staff",
    author: "",
    location: "",
    deadline: "",
    body: "",
    tags: "",
    icon: "📋",
  });

  const [attachments, setAttachments] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const emojiList = ["📋", "📢", "🎓", "🔬", "📡", "🏆", "📚", "🗳️", "💰", "🧠", "💻", "🏠", "🎤", "⚡", "🌟", "🛡️"];

  if (!isCreateModalOpen) return null;

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  const handleFiles = (files) => {
    const fileList = Array.from(files);

    fileList.forEach((file) => {
      const isPdf = file.type === "application/pdf" || file.name.endsWith(".pdf");
      const isImage = file.type.startsWith("image/");

      if (!isPdf && !isImage) {
        alert("Please upload only PDF documents or Image files (PNG, JPG, WEBP).");
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const newAttachment = {
          id: `att-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
          name: file.name,
          size: formatFileSize(file.size),
          type: isPdf ? "pdf" : "image",
          dataUrl: e.target.result,
        };

        setAttachments((prev) => [...prev, newAttachment]);
      };

      reader.readAsDataURL(file);
    });
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const removeAttachment = (id) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.body || !formData.author) return;

    // Find first image as primary banner if uploaded
    const featuredImage = attachments.find((a) => a.type === "image")?.dataUrl || null;

    const newNotice = {
      id: `not-${Date.now()}`,
      title: formData.title,
      category: formData.category,
      faculty: formData.faculty,
      priority: formData.priority,
      audience: formData.audience,
      author: formData.author,
      location: formData.location || "Campus Main Grounds",
      deadline: formData.deadline || null,
      body: formData.body,
      date: new Date().toISOString().split("T")[0],
      tags: formData.tags
        ? formData.tags.split(",").map((t) => t.trim()).filter(Boolean)
        : ["Announcement"],
      icon: formData.icon,
      color:
        formData.priority === "urgent"
          ? "#f43f5e"
          : formData.priority === "high"
          ? "#f59e0b"
          : "#10b981",
      pinned: formData.priority === "urgent",
      featuredImage: featuredImage,
      attachments: attachments,
    };

    addNotice(newNotice);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setAttachments([]);
      setIsCreateModalOpen(false);
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div
        className="modal-backdrop-overlay"
        onClick={() => setIsCreateModalOpen(false)}
      >
        <motion.div
          className="notice-detail-dialog"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
        >
          <div
            className="dialog-priority-bar"
            style={{ background: "linear-gradient(90deg, #10b981, #06b6d4)" }}
          />

          <button
            className="dialog-close-btn"
            onClick={() => setIsCreateModalOpen(false)}
          >
            <X size={20} />
          </button>

          <div className="dialog-scroll-body">
            {submitted ? (
              <div className="form-success-state">
                <CheckCircle size={64} color="#10b981" />
                <h2>Announcement Published Successfully!</h2>
                <p>Your official notice and attachments are now live on the 3D Board.</p>
              </div>
            ) : (
              <>
                <div className="dialog-header-section" style={{ marginBottom: "1.5rem" }}>
                  <div className="dialog-icon-cube">
                    <PlusCircle size={28} color="#10b981" />
                  </div>
                  <div>
                    <h2 className="dialog-main-title" style={{ fontSize: "1.5rem" }}>
                      Publish Campus Announcement
                    </h2>
                    <p style={{ fontSize: "0.85rem", color: "#94a3b8" }}>
                      Post official notices with PDF circulars and photo posters.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="create-notice-form">
                  {/* Notice Title */}
                  <div className="form-field-group">
                    <label className="field-label">Notice Title *</label>
                    <input
                      type="text"
                      className="form-text-input"
                      placeholder="e.g., Annual Research Colloquium & Call for Papers"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>

                  {/* Category & Faculty Row */}
                  <div className="form-two-col">
                    <div className="form-field-group">
                      <label className="field-label">Category</label>
                      <select
                        className="form-text-input"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      >
                        {CATEGORIES.filter((c) => c.id !== "all").map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field-group">
                      <label className="field-label">Faculty / Division</label>
                      <select
                        className="form-text-input"
                        value={formData.faculty}
                        onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                      >
                        {FACULTIES.map((f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Priority & Target Audience Row */}
                  <div className="form-two-col">
                    <div className="form-field-group">
                      <label className="field-label">Priority Level</label>
                      <select
                        className="form-text-input"
                        value={formData.priority}
                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                      >
                        <option value="normal">Normal (General Notice)</option>
                        <option value="high">High (Important Update)</option>
                        <option value="urgent">Urgent (Immediate Attention)</option>
                        <option value="info">Info (Advisory)</option>
                      </select>
                    </div>

                    <div className="form-field-group">
                      <label className="field-label">Target Audience</label>
                      <select
                        className="form-text-input"
                        value={formData.audience}
                        onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
                      >
                        {AUDIENCE_TYPES.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Issuer & Location Row */}
                  <div className="form-two-col">
                    <div className="form-field-group">
                      <label className="field-label">Issued By / Department *</label>
                      <input
                        type="text"
                        className="form-text-input"
                        placeholder="e.g. Directorate of Academic Planning"
                        value={formData.author}
                        onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-field-group">
                      <label className="field-label">Venue / Location</label>
                      <input
                        type="text"
                        className="form-text-input"
                        placeholder="e.g. Senate Building / Room 204"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Deadline Date & Tags */}
                  <div className="form-two-col">
                    <div className="form-field-group">
                      <label className="field-label">Deadline / Event Date (Optional)</label>
                      <input
                        type="date"
                        className="form-text-input"
                        value={formData.deadline}
                        onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                      />
                    </div>

                    <div className="form-field-group">
                      <label className="field-label">Tags (comma separated)</label>
                      <input
                        type="text"
                        className="form-text-input"
                        placeholder="Exams, Grants, Library"
                        value={formData.tags}
                        onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Icon Selector */}
                  <div className="form-field-group">
                    <label className="field-label">Notice Icon Badge</label>
                    <div className="icon-selector-grid">
                      {emojiList.map((emoji) => (
                        <button
                          key={emoji}
                          type="button"
                          className={`icon-choice-btn ${formData.icon === emoji ? "selected" : ""}`}
                          onClick={(e) => {
                            e.preventDefault();
                            setFormData((prev) => ({ ...prev, icon: emoji }));
                          }}
                          aria-label={`Select icon ${emoji}`}
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* File & Photo Uploading Section */}
                  <div className="form-field-group">
                    <label className="field-label">
                      Attach Official PDFs & Event Photos (Optional)
                    </label>

                    {/* Drag & Drop Upload Box */}
                    <div
                      className={`file-drop-zone ${isDragging ? "dragging" : ""}`}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        multiple
                        accept="application/pdf,image/png,image/jpeg,image/webp,image/jpg"
                        style={{ display: "none" }}
                        onChange={handleFileInputChange}
                      />
                      <div className="upload-icon-circle">
                        <UploadCloud size={24} color="#10b981" />
                      </div>
                      <div className="drop-zone-text">
                        <span className="drop-main-text">
                          Click to browse or drag & drop files here
                        </span>
                        <span className="drop-sub-text">
                          Supports Official PDFs, Guidelines, Timetables & Image Posters (PNG, JPG, WEBP)
                        </span>
                      </div>
                    </div>

                    {/* Attachments List Previews */}
                    {attachments.length > 0 && (
                      <div className="uploaded-previews-container">
                        {attachments.map((att) => (
                          <div key={att.id} className="uploaded-file-chip">
                            {att.type === "image" ? (
                              <div className="preview-img-box">
                                <img src={att.dataUrl} alt={att.name} />
                              </div>
                            ) : (
                              <div className="preview-pdf-box">
                                <FileText size={18} color="#f43f5e" />
                                <span>PDF</span>
                              </div>
                            )}

                            <div className="uploaded-file-meta">
                              <span className="uploaded-file-title" title={att.name}>
                                {att.name}
                              </span>
                              <span className="uploaded-file-size">{att.size}</span>
                            </div>

                            <button
                              type="button"
                              className="remove-file-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeAttachment(att.id);
                              }}
                              title="Remove file"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Body Text */}
                  <div className="form-field-group">
                    <label className="field-label">Notice Detailed Content *</label>
                    <textarea
                      rows={4}
                      className="form-text-input"
                      style={{ resize: "vertical" }}
                      placeholder="Full official circular, directives, and instructional guidance..."
                      value={formData.body}
                      onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                      required
                    />
                  </div>

                  {/* Form Actions */}
                  <div className="form-actions-row">
                    <button
                      type="button"
                      className="dialog-btn"
                      onClick={() => setIsCreateModalOpen(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="primary-action-btn">
                      Publish Notice with Attachments
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
