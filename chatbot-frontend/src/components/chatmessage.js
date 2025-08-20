import React from "react";

export default function ChatMessages({ messages }) {
  return (
    <div className="chat-body">
      {messages.map((msg, i) => (
        <div key={i} className={`chat-message ${msg.sender}`}>
          <div className="bubble">{msg.text}</div>
          <span className="time">{msg.time}</span>
        </div>
      ))}
    </div>
  );
}
