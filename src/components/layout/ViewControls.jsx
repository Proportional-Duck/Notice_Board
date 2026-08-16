import React from "react";
import {
  Boxes,
  LayoutGrid,
  CalendarDays,
  Bookmark,
  SlidersHorizontal,
  ArrowUpDown,
  Building,
} from "lucide-react";
import { useNotices } from "../../context/NoticeContext";
import { CATEGORIES, FACULTIES } from "../../constants/categories";

export default function ViewControls() {
  const {
    viewMode,
    setViewMode,
    selectedCategory,
    setSelectedCategory,
    selectedFaculty,
    setSelectedFaculty,
    selectedPriority,
    setSelectedPriority,
    sortBy,
    setSortBy,
    bookmarks,
    filteredNotices,
    notices,
  } = useNotices();

  return (
    <div className="view-controls-section">
      {/* Top Row: View Mode Tabs and Faculty Filter */}
      <div className="view-mode-tabs-row">
        <div className="tabs-container">
          <button
            className={`view-tab ${viewMode === "3d" ? "active" : ""}`}
            onClick={() => setViewMode("3d")}
          >
            <Boxes size={16} />
            <span>3D Spatial Board</span>
          </button>

          <button
            className={`view-tab ${viewMode === "grid" ? "active" : ""}`}
            onClick={() => setViewMode("grid")}
          >
            <LayoutGrid size={16} />
            <span>Notices Grid</span>
            <span className="tab-pill-count">{notices.length}</span>
          </button>

          <button
            className={`view-tab ${viewMode === "timeline" ? "active" : ""}`}
            onClick={() => setViewMode("timeline")}
          >
            <CalendarDays size={16} />
            <span>Events & Schedule</span>
          </button>

          <button
            className={`view-tab ${viewMode === "bookmarks" ? "active" : ""}`}
            onClick={() => setViewMode("bookmarks")}
          >
            <Bookmark size={16} />
            <span>Saved Notices</span>
            {bookmarks.length > 0 && (
              <span className="tab-pill-count bookmark-pill">{bookmarks.length}</span>
            )}
          </button>
        </div>

        {/* Faculty & Sorting Selectors */}
        <div className="view-filters-row">
          <div className="filter-select-wrap">
            <Building size={14} className="select-icon" />
            <select
              className="custom-select"
              value={selectedFaculty}
              onChange={(e) => setSelectedFaculty(e.target.value)}
            >
              {FACULTIES.map((faculty) => (
                <option key={faculty} value={faculty}>
                  {faculty}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-select-wrap">
            <ArrowUpDown size={14} className="select-icon" />
            <select
              className="custom-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="date">Sort: Latest First</option>
              <option value="priority">Sort: Highest Priority</option>
              <option value="deadline">Sort: Upcoming Deadline</option>
              <option value="title">Sort: Title (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Pills Slider (Visible on 2D and Timeline modes) */}
      {viewMode !== "bookmarks" && (
        <div className="category-pills-row">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`category-pill ${selectedCategory === cat.id ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              <span className="cat-pill-name">{cat.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
