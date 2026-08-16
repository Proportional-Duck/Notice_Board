import React from "react";
import { NoticeProvider, useNotices } from "./context/NoticeContext";
import Header from "./components/layout/Header";
import MarqueeTicker from "./components/layout/MarqueeTicker";
import ViewControls from "./components/layout/ViewControls";
import Footer from "./components/layout/Footer";
import NoticeBoard3D from "./components/3d/NoticeBoard3D";
import NoticeCard from "./components/notices/NoticeCard";
import NoticeTimeline from "./components/notices/NoticeTimeline";
import NoticeBookmarks from "./components/notices/NoticeBookmarks";
import NoticeDetailModal from "./components/modals/NoticeDetailModal";
import CreateNoticeModal from "./components/modals/CreateNoticeModal";
import "./App.css";

function NoticeBoardApp() {
  const { viewMode, filteredNotices } = useNotices();

  return (
    <div className="app-wrapper">
      {/* Ambient background glows */}
      <div className="ambient-glow-layer">
        <div className="glow-sphere glow-1" />
        <div className="glow-sphere glow-2" />
      </div>

      {/* University Top Header */}
      <Header />

      {/* Urgent Broadcast Marquee Ticker */}
      <MarqueeTicker />

      {/* Main Content Area */}
      <main className="main-container">
        {/* Navigation, Filter Tabs & Sorting Selectors */}
        <ViewControls />

        {/* View 1: 3D Spatial Interactive Board */}
        {viewMode === "3d" && (
          <div>
            <NoticeBoard3D />

            {/* Quick 2D Grid Preview beneath the 3D board */}
            <div style={{ marginTop: "3rem" }}>
              <div style={{ marginBottom: "1.5rem" }}>
                <h2 style={{ fontSize: "1.5rem", fontWeight: 800 }}>
                  Recent Official Broadcasts
                </h2>
                <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
                  All campus bulletins indexed for quick exploration.
                </p>
              </div>

              <div className="notices-grid-layout">
                {filteredNotices.map((notice, idx) => (
                  <NoticeCard key={notice.id} notice={notice} index={idx} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* View 2: Responsive Masonry Card Grid */}
        {viewMode === "grid" && (
          <div>
            {filteredNotices.length > 0 ? (
              <div className="notices-grid-layout">
                {filteredNotices.map((notice, idx) => (
                  <NoticeCard key={notice.id} notice={notice} index={idx} />
                ))}
              </div>
            ) : (
              <div className="empty-view-state">
                <div className="empty-icon">🔍</div>
                <h3>No Announcements Found</h3>
                <p>
                  No notices match your current faculty, category, or search filters.
                  Try clearing your search query.
                </p>
              </div>
            )}
          </div>
        )}

        {/* View 3: Chronological Academic & Event Timeline */}
        {viewMode === "timeline" && <NoticeTimeline />}

        {/* View 4: Saved & Starred Bookmarks */}
        {viewMode === "bookmarks" && <NoticeBookmarks />}
      </main>

      {/* Modals */}
      <NoticeDetailModal />
      <CreateNoticeModal />

      {/* University System Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <NoticeProvider>
      <NoticeBoardApp />
    </NoticeProvider>
  );
}
