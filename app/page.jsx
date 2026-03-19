"use client";

import { useState, useRef, useEffect } from "react";

const styles = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .freud-app {
    height: 100vh;
    width: 100%;
    background: #0e0c09;
    background-image:
      radial-gradient(ellipse at 20% 20%, rgba(80,50,20,0.18) 0%, transparent 60%),
      radial-gradient(ellipse at 80% 80%, rgba(60,30,10,0.15) 0%, transparent 60%);
    display: flex;
    flex-direction: column;
    align-items: center;
    font-family: 'Cormorant Garamond', serif;
    color: #d4c4a0;
    overflow: hidden;
  }

  .freud-header {
    width: 100%;
    max-width: 780px;
    padding: 1.6rem 2rem 1.2rem;
    border-bottom: 1px solid rgba(180,140,60,0.18);
    display: flex;
    align-items: center;
    gap: 1.2rem;
    flex-shrink: 0;
  }

  .freud-avatar {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: linear-gradient(135deg, #3a2810 0%, #1e1208 100%);
    border: 1.5px solid rgba(180,140,60,0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    flex-shrink: 0;
    box-shadow: 0 0 24px rgba(180,140,60,0.08);
  }

  .freud-info h1 {
    font-family: 'IM Fell English', serif;
    font-size: 1.35rem;
    color: #e8d5a0;
    letter-spacing: 0.02em;
    line-height: 1;
  }

  .freud-info p {
    font-size: 0.8rem;
    color: rgba(180,150,90,0.55);
    font-style: italic;
    margin-top: 0.25rem;
    letter-spacing: 0.03em;
  }

  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #8a6a30;
    display: inline-block;
    margin-right: 6px;
    box-shadow: 0 0 6px rgba(180,140,60,0.5);
    animation: statusPulse 3s ease-in-out infinite;
  }

  @keyframes statusPulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.35; }
  }

  .messages-area {
    flex: 1;
    width: 100%;
    max-width: 780px;
    padding: 1.8rem 2rem;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 1.6rem;
    scrollbar-width: thin;
    scrollbar-color: rgba(180,140,60,0.15) transparent;
  }

  .messages-area::-webkit-scrollbar { width: 4px; }
  .messages-area::-webkit-scrollbar-thumb { background: rgba(180,140,60,0.15); border-radius: 2px; }

  .message {
    display: flex;
    flex-direction: column;
    animation: msgAppear 0.35s ease both;
  }

  @keyframes msgAppear {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .message.user { align-items: flex-end; }
  .message.assistant { align-items: flex-start; }

  .msg-label {
    font-size: 0.68rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    margin-bottom: 0.4rem;
    opacity: 0.4;
  }

  .message.user .msg-label { color: #c4a060; }
  .message.assistant .msg-label { color: #8a9880; }

  .msg-bubble {
    max-width: 86%;
    padding: 1rem 1.3rem;
    line-height: 1.78;
    font-size: 1rem;
    white-space: pre-wrap;
  }

  .message.user .msg-bubble {
    background: rgba(100,70,20,0.22);
    border: 1px solid rgba(180,140,60,0.18);
    border-radius: 2px 12px 12px 12px;
    color: #e0cca0;
  }

  .message.assistant .msg-bubble {
    background: rgba(28,22,12,0.65);
    border: 1px solid rgba(120,100,60,0.18);
    border-left: 2px solid rgba(180,140,60,0.38);
    border-radius: 12px 2px 12px 12px;
    color: #cec090;
    font-style: italic;
  }

  .msg-time {
    font-size: 0.62rem;
    opacity: 0.28;
    margin-top: 0.28rem;
    letter-spacing: 0.05em;
  }

  .typing-indicator {
    display: flex;
    align-items: flex-start;
    animation: msgAppear 0.3s ease both;
  }

  .typing-bubble {
    background: rgba(28,22,12,0.65);
    border: 1px solid rgba(120,100,60,0.18);
    border-left: 2px solid rgba(180,140,60,0.38);
    border-radius: 12px 2px 12px 12px;
    padding: 0.9rem 1.3rem;
    display: flex;
    align-items: center;
    gap: 5px;
  }

  .typing-text {
    font-style: italic;
    font-size: 0.82rem;
    color: rgba(180,150,80,0.45);
    margin-right: 8px;
    letter-spacing: 0.03em;
  }

  .dot {
    width: 5px; height: 5px;
    background: rgba(180,140,60,0.45);
    border-radius: 50%;
    animation: dotBounce 1.2s ease-in-out infinite;
  }
  .dot:nth-child(2) { animation-delay: 0.18s; }
  .dot:nth-child(3) { animation-delay: 0.36s; }

  @keyframes dotBounce {
    0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
    40% { transform: translateY(-5px); opacity: 1; }
  }

  .input-area {
    width: 100%;
    max-width: 780px;
    padding: 1rem 2rem 1.6rem;
    border-top: 1px solid rgba(180,140,60,0.1);
    flex-shrink: 0;
  }

  .input-row {
    display: flex;
    gap: 0.8rem;
    align-items: flex-end;
    background: rgba(18,14,6,0.85);
    border: 1px solid rgba(180,140,60,0.18);
    border-radius: 4px;
    padding: 0.75rem 1rem;
    transition: border-color 0.25s;
  }

  .input-row:focus-within {
    border-color: rgba(180,140,60,0.45);
  }

  textarea {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    resize: none;
    font-family: 'Cormorant Garamond', serif;
    font-size: 1rem;
    color: #d4c4a0;
    line-height: 1.6;
    min-height: 38px;
    max-height: 130px;
    overflow-y: auto;
  }

  textarea::placeholder {
    color: rgba(180,150,80,0.28);
    font-style: italic;
  }

  .send-btn {
    background: rgba(100,65,15,0.38);
    border: 1px solid rgba(180,140,60,0.28);
    color: #c4a060;
    padding: 0.42rem 1.1rem;
    border-radius: 2px;
    cursor: pointer;
    font-family: 'IM Fell English', serif;
    font-size: 0.82rem;
    letter-spacing: 0.06em;
    transition: all 0.2s;
    flex-shrink: 0;
    white-space: nowrap;
  }

  .send-btn:hover:not(:disabled) {
    background: rgba(150,100,25,0.48);
    border-color: rgba(180,140,60,0.55);
    color: #e0c070;
  }

  .send-btn:disabled {
    opacity: 0.28;
    cursor: not-allowed;
  }

  .hint {
    text-align: center;
    font-size: 0.66rem;
    color: rgba(150,120,60,0.25);
    margin-top: 0.5rem;
    letter-spacing: 0.06em;
    font-style: italic;
  }

  .error-msg {
    text-align: center;
    font-size: 0.78rem;
    color: rgba(200,100,80,0.6);
    font-style: italic;
    margin-top: 0.4rem;
    letter-spacing: 0.03em;
  }
`;

const formatTime = () => {
  return new Date().toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const INITIAL_MESSAGE = {
  role: "assistant",
  content:
    "Adelante, tome asiento. He reservado esta hora para usted. El diván está a su disposición, aunque no es obligatorio —algunos prefieren sentarse frente a mí, lo cual ya revela algo en sí mismo. Dígame: ¿qué le trae hoy a mi consulta? ¿Un sueño perturbador, una pregunta que no cede, o simplemente la curiosidad de quien aún no sabe bien lo que busca?",
  time: "—",
};

export default function FreudChat() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setError("");

    const userMsg = { role: "user", content: text, time: formatTime() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Error del servidor");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply, time: formatTime() },
      ]);
    } catch (err) {
      setError("La conexión falló. Intente nuevamente.");
      console.error(err);
    } finally {
      setLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleInput = (e) => {
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 130) + "px";
  };

  return (
    <>
      <style>{styles}</style>
      <div className="freud-app">
        {/* Header */}
        <div className="freud-header">
          <div className="freud-avatar">🪄</div>
          <div className="freud-info">
            <h1>Prof. Dr. Sigmund Freud</h1>
            <p>
              <span className="status-dot" />
              Berggasse 19, Viena · En consulta
            </p>
          </div>
        </div>

        {/* Messages */}
        <div className="messages-area" ref={inputRef}>
          {messages.map((m, i) => (
            <div key={i} className={`message ${m.role}`}>
              <div className="msg-label">
                {m.role === "assistant" ? "— Freud" : "— Usted"}
              </div>
              <div className="msg-bubble">{m.content}</div>
              <div className="msg-time">{m.time}</div>
            </div>
          ))}

          {loading && (
            <div className="typing-indicator">
              <div className="typing-bubble">
                <span className="typing-text">Freud reflexiona</span>
                <div className="dot" />
                <div className="dot" />
                <div className="dot" />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="input-area">
          <div className="input-row">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              onInput={handleInput}
              placeholder="Cuéntele su sueño, su duda, o su desacuerdo..."
              rows={1}
              disabled={loading}
            />
            <button
              className="send-btn"
              onClick={sendMessage}
              disabled={loading || !input.trim()}
            >
              Enviar
            </button>
          </div>
          {error && <p className="error-msg">{error}</p>}
          <p className="hint">Enter para enviar · Shift+Enter para nueva línea</p>
        </div>
      </div>
    </>
  );
}
