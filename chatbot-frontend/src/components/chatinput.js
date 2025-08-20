import React, { useState } from "react";
import { FiSend } from "react-icons/fi";

export default function ChatInput({ onSend }) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    // Хэрэглэгчийн текстийг чат руу нэмж харуулах
    onSend("user", input);

    const userMessage = input;
    setInput(""); // input хоослох
    setLoading(true);

    try {
      console.log('Sending request:', userMessage);
      
      // API руу хүсэлт явуулах
      const res = await fetch("http://localhost:5059/api/VectorSearch/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({ 
          Query: userMessage  // "query" биш "Query" байх ёстой (C# property нэртэй таарах)
        }),
      });

      console.log('Response status:', res.status);
      console.log('Response ok:', res.ok);

      if (!res.ok) {
        const errorText = await res.text();
        console.error('Error response:', errorText);
        throw new Error(`API алдаа гарлаа: ${res.status} - ${errorText}`);
      }

      const data = await res.json();
      console.log('Success data:', data);

      
      // API-аас ирсэн хариуг чат руу харуулах
      // GptAnswer-г string байдлаар дамжуулах
      const responseText = data.gptAnswer || 
                          //`SQL хүсэлт: ${data.SqlQuery}\n\nХариу: ${JSON.stringify(data.OracleResult)}` ||
                          "Хариу олдсонгүй.";

      if (data.gptAnswer==null) {
        responseText = `SQL хүсэлт: ${data.sqlQuery}\n\nХариу: ${JSON.stringify(data.oracleResult)}` ||
                          "Хариу олдсонгүй.";
      }

      
      onSend("bot", responseText);
      
    } catch (err) {
      console.error('Fetch error details:', err);
      console.error('Error message:', err.message);
      
      // Илүү дэлгэрэнгүй error message - зөвхөн string дамжуулах
      const errorText = `⚠️ Сервертэй холбогдож чадсангүй: ${err.message}`;
      onSend(errorText);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); // Form submit болохоос сэргийлэх
      handleSend();
    }
  };

  return (
    <div className="chat-input">
      <input
        type="text"
        placeholder="Асуулт эсвэл хүсэлтээ бичнэ үү..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={loading}
      />
      <button 
        onClick={handleSend} 
        disabled={loading || !input.trim()}
        title={loading ? "Уншиж байна..." : "Илгээх"}
      >
        {loading ? (
          <div className="loading-spinner">⏳</div>
        ) : (
          <FiSend />
        )}
      </button>
    </div>
  );
}