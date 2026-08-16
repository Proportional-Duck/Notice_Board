import React, { useState } from "react";
import { X, PlusCircle, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { categories } from "../data/notices";

export default function AddNoticeModal({ onClose, onAddNotice }) {
  const [formData, setFormData] = useState({
    title: "",
    category: "Academic",
    priority: "normal",
    author: "",
    body: "",
    tags: "",
    icon: "📌",
  });

  const [submitted, setSubmitted] = useState(false);

  const emojis = ["📌", "📢", "🎓", "🔬", "📡", "⚽", "📚", "🗳️", "💰", "🧠", "💻", "🏠", "🎤", "⚡", "🌟"];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.body || !formData.author) return;

    const newNotice = {
      id: Date.now(),
      title: formData.title,
      category: formData.category,
      priority: formData.priority,
      author: formData.author,
      body: formData.body,
      date: new Date().toISOString().split("T")[0],
      tags: formData.tags
        ? formData.tags.split(",").map((t) => t.trim()).filter(Boolean)
        : ["Notice"],
      icon: formData.icon,
      color:
        formData.priority === "urgent"
          ? "#ef4444"
          : formData.priority === "high"
          ? "#f59e0b"
          : "#3b82f6",
    };

    onAddNotice(newNotice);
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 1200);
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
        >
          <div
            className="modal-accent-strip"
            style={{ background: "linear-gradient(90deg, #7c3aed, #06b6d4)" }}
          />

          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>

          <div className="modal-main">
            {submitted ? (
              <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
                <CheckCircle size={60} color="#10b981" style={{ margin: "0 auto 1rem" }} />
                <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>Notice Published!</h3>
                <p style={{ color: "#94a3b8" }}>Your announcement is now live on the 3D board.</p>
              </div>
            ) : (
              <>
                <h2 className="modal-title" style={{ marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "10px" }}>
                  <PlusCircle size={24} color="#a78bfa" />
                  Post New Announcement
                </h2>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                  <div>
                    <label className="detail-label" style={{ display: "block", marginBottom: "6px" }}>
                      Notice Title *
                    </label>
                    <input
                      type="text"
                      className="search-input"
                      style={{ paddingLeft: "16px" }}
                      placeholder="e.g. Department Seminar on AI Ethics"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                      <label className="detail-label" style={{ display: "block", marginBottom: "6px" }}>
                        Category
                      </label>
                      <select
                        className="search-input"
                        style={{ paddingLeft: "16px" }}
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      >
                        {categories.filter((c) => c !== "All").map((c) => (
                          <option key={c} value={c} style={{ background: "#0f172a" }}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="detail-label" style={{ display: "block", marginBottom: "6px" }}>
                        Priority Level
                      </label>
                      <select
                        className="search-input"
                        style={{ paddingLeft: "16px" }}
                        value={formData.priority}
                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                      >
                        <option value="normal" style={{ background: "#0f172a" }}>Normal</option>
                        <option value="high" style={{ background: "#0f172a" }}>High</option>
                        <option value="urgent" style={{ background: "#0f172a" }}>Urgent</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                      <label className="detail-label" style={{ display: "block", marginBottom: "6px" }}>
                        Author / Department *
                      </label>
                      <input
                        type="text"
                        className="search-input"
                        style={{ paddingLeft: "16px" }}
                        placeholder="e.g. Computer Science Dept"
                        value={formData.author}
                        onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <label className="detail-label" style={{ display: "block", marginBottom: "6px" }}>
                        Tags (comma separated)
                      </label>
                      <input
                        type="text"
                        className="search-input"
                        style={{ paddingLeft: "16px" }}
                        placeholder="AI, Seminar, Free"
                        value={formData.tags}
                        onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="detail-label" style={{ display: "block", marginBottom: "6px" }}>
                      Choose Icon
                    </label>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {emojis.map((emoji) => (
                        <button
                          key={emoji}
                          type="button"
                          onClick={() => setFormData({ ...formData, icon: emoji })}
                          style={{
                            width: "38px",
                            height: "38px",
                            borderRadius: "10px",
                            border: formData.icon === emoji ? "2px solid #7c3aed" : "1px solid rgba(255,255,255,0.1)",
                            background: formData.icon === emoji ? "rgba(124, 58, 237, 0.25)" : "rgba(255,255,255,0.03)",
                            cursor: "pointer",
                            fontSize: "1.1rem",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="detail-label" style={{ display: "block", marginBottom: "6px" }}>
                      Notice Content *
                    </label>
                    <textarea
                      rows={4}
                      className="search-input"
                      style={{ paddingLeft: "16px", resize: "vertical" }}
                      placeholder="Enter the complete announcement details..."
                      value={formData.body}
                      onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                      required
                    />
                  </div>

                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "1rem" }}>
                    <button type="button" className="icon-btn" style={{ width: "auto", padding: "0 20px" }} onClick={onClose}>
                      Cancel
                    </button>
                    <button type="submit" className="primary-btn">
                      Publish to 3D Board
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
