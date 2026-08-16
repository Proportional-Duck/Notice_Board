import React from "react";
import { Flame, ChevronRight } from "lucide-react";
import { useNotices } from "../../context/NoticeContext";

export default function MarqueeTicker() {
  const { urgentNotices, openNotice } = useNotices();

  if (!urgentNotices || urgentNotices.length === 0) return null;

  return (
    <div className="marquee-ticker-bar">
      <div className="marquee-label">
        <Flame size={14} color="#fca5a5" />
        <span>URGENT CAMPUS BROADCASTS</span>
      </div>

      <div className="marquee-viewport">
        <div className="marquee-track">
          {/* Double items for continuous infinite marquee scroll */}
          {urgentNotices.concat(urgentNotices).map((notice, idx) => (
            <button
              key={`${notice.id}-${idx}`}
              className="marquee-item"
              onClick={() => openNotice(notice)}
            >
              <span className="marquee-dot">●</span>
              <span className="marquee-text">{notice.title}</span>
              <span className="marquee-dept">[{notice.author}]</span>
              <ChevronRight size={13} className="marquee-arrow" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
