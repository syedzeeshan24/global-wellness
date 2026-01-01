import React, { useState, useRef, useEffect } from "react";
import "./AIWellnessChat.css";

const AIWellnessChat = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi 🌿 How are you feeling today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    setMessages(prev => [...prev, { role: "user", text: input }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/wellness-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input })
      });

      const data = await res.json();
      setMessages(prev => [...prev, { role: "assistant", text: data.reply }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [
        ...prev,
        { role: "assistant", text: "I’m here 🌱 Dont worry Everything will be all right." }
      ]);
    }

    setLoading(false);
  };

  const handleKeyDown = e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      <div className="ai-btn" onClick={() => setOpen(!open)}>
        💬
      </div>

      {open && (
        <div className="ai-chat">
          <div className="ai-header">Wellness Guide</div>

          <div className="ai-messages">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.role}`}>
                {m.text}
              </div>
            ))}

            {loading && <div className="msg assistant">AI is typing...</div>}

            <div ref={messagesEndRef} />
          </div>

          <div className="ai-input">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Tell me how you feel..."
            />
            <button onClick={sendMessage} disabled={!input.trim() || loading}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIWellnessChat;
