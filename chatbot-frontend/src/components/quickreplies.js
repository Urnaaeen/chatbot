import React from "react";

export default function QuickReplies({ replies, onSelect }) {
  return (
    <div className="quick-replies">
      <span>Түгээмэл асуултууд:</span>
      <div className="replies">
        {replies.map((q, i) => (
          <button key={i} onClick={() => onSelect(q)}>
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
