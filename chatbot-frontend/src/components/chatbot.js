import React, { useState } from "react";
import ChatHeader from "./chatheader";
import ChatMessages from "./chatmessage";
import ChatInput from "./chatinput";
import QuickReplies from "./quickreplies";

export default function Chatbot() {
    const [messages, setMessages] = useState([
        { sender: "bot", text: "Сайн байна уу! Би танай байгууллагын туслах бот байна. Танд хэрхэн туслах вэ?", time: "10:13 AM" },
    ]);

    const quickReplies = [
        "Ажлын цаг хэдэн вэ?",
        "Амралтын өдрүүд",
        "IT тусламж",
        "Ажилтны гарын авлага",
        "Цалингийн асуудал",
        "Амралт авах",
    ];

    const [isOpen, setIsOpen] = useState(true);

    const handleSendMessage = (_sender, text) => {
        const newMsg = {
            sender: _sender, 
            text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, newMsg]);
    };


    const handleMinimize = () => {
        setIsOpen(false); // chat-ийг нуух
    };

    const handleMaximize = () => {
        setIsOpen(true); // chat-ийг дахин харуулах
    };

    return (
        <>
            {isOpen ? (
                <div className="chatbot-container">
                    <ChatHeader onMinimize={handleMinimize} />
                    <ChatMessages messages={messages} />
                    <ChatInput onSend={handleSendMessage} />
                    <QuickReplies replies={quickReplies} onSelect={handleSendMessage} />
                </div>
            ) : (
                <button className="chat-minimized-btn" onClick={handleMaximize}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 48 48"><g fill="none"><rect width="30" height="24" x="9" y="18" stroke="currentColor" stroke-width="4" rx="2"/><circle cx="17" cy="26" r="2" fill="currentColor"/><circle cx="31" cy="26" r="2" fill="currentColor"/><path fill="currentColor" d="M20 32a2 2 0 1 0 0 4v-4Zm8 4a2 2 0 1 0 0-4v4Zm-8 0h8v-4h-8v4Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4" d="M24 10v8M4 26v8m40-8v8"/><circle cx="24" cy="8" r="2" stroke="currentColor" stroke-width="4"/></g></svg>
                    <strong>
                        Туслах бот
                        <span className="online-dot"></span>
                    </strong>
                </button>

            )}
        </>
    );
}
