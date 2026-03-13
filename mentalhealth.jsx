import { useState, useEffect, useRef } from "react";

const questions = [
  "Over the past two weeks, how often have you felt little interest or pleasure in doing things?",
  "How often have you felt down, depressed, or hopeless?",
  "How often have you had trouble falling or staying asleep, or sleeping too much?",
  "How often have you felt tired or had little energy?",
  "How often have you felt nervous, anxious, or on edge?",
  "How often have you been unable to stop or control worrying?",
  "How often have you had difficulty concentrating on things?",
  "How often have you felt bad about yourself — or that you are a failure?",
  "How often have you felt overwhelmed by your daily responsibilities?",
  "How often have you felt disconnected from people around you?",
];

const options = [
  { label: "Never", value: 0 },
  { label: "Rarely", value: 1 },
  { label: "Sometimes", value: 2 },
  { label: "Often", value: 3 },
  { label: "Always", value: 4 },
];

function getResult(score) {
  const normalized = Math.round(((40 - score) / 40) * 100);
  if (score <= 8)
    return {
      score: normalized,
      status: "Healthy",
      color: "#4ade80",
      gradient: "from-emerald-400 to-teal-500",
      badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      advice:
        "You're doing wonderfully. Your mental wellness appears strong right now. Keep nurturing your healthy habits — quality sleep, movement, and meaningful connections make all the difference. Stay curious, stay kind to yourself.",
    };
  if (score <= 16)
    return {
      score: normalized,
      status: "Mild Stress",
      color: "#facc15",
      gradient: "from-yellow-400 to-amber-500",
      badge: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
      advice:
        "You're experiencing some mild stress — that's completely normal. Consider carving out moments of intentional rest each day. Journaling, light exercise, or talking to a trusted friend can work wonders. Small, consistent actions add up.",
    };
  if (score <= 24)
    return {
      score: normalized,
      status: "Moderate Anxiety",
      color: "#fb923c",
      gradient: "from-orange-400 to-red-400",
      badge: "bg-orange-500/20 text-orange-300 border-orange-500/30",
      advice:
        "Your responses suggest moderate anxiety or emotional strain. Please know this is treatable and you don't have to navigate it alone. Consider speaking with a counselor or therapist. Breathing exercises, limiting news/social media, and a regular routine can provide meaningful relief.",
    };
  return {
    score: normalized,
    status: "High Risk",
    color: "#f87171",
    gradient: "from-red-400 to-rose-600",
    badge: "bg-red-500/20 text-red-300 border-red-500/30",
    advice:
      "Your responses indicate significant distress. Please reach out to a mental health professional as soon as possible. You deserve real, compassionate support. If you're in crisis, contact a helpline in your area immediately — help is available.",
  };
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-3 mb-4">
      <div
        style={{
          width: 32,
          height: 32,
          background: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          flexShrink: 0,
        }}
      >
        ✦
      </div>
      <div
        style={{
          background: "#242424",
          border: "1px solid #333",
          borderRadius: "18px 18px 18px 4px",
          padding: "14px 18px",
          display: "flex",
          gap: 6,
          alignItems: "center",
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#8b5cf6",
              animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function AIMessage({ text, animate = true }) {
  const [visible, setVisible] = useState(!animate);
  useEffect(() => {
    if (animate) {
      const t = setTimeout(() => setVisible(true), 50);
      return () => clearTimeout(t);
    }
  }, [animate]);

  return (
    <div
      className="flex items-end gap-3 mb-4"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(8px)",
        transition: "opacity 0.4s ease, transform 0.4s ease",
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          background: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          flexShrink: 0,
        }}
      >
        ✦
      </div>
      <div
        style={{
          background: "#242424",
          border: "1px solid #333",
          borderRadius: "18px 18px 18px 4px",
          padding: "14px 18px",
          maxWidth: "80%",
          color: "#e5e5e5",
          fontSize: 15,
          lineHeight: 1.6,
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {text}
      </div>
    </div>
  );
}

function UserMessage({ text }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="flex justify-end mb-4"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(8px)",
        transition: "opacity 0.3s ease, transform 0.3s ease",
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
          borderRadius: "18px 18px 4px 18px",
          padding: "12px 18px",
          maxWidth: "60%",
          color: "#fff",
          fontSize: 15,
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {text}
      </div>
    </div>
  );
}

function ResultCard({ result, onRetake }) {
  const [visible, setVisible] = useState(false);
  const [barWidth, setBarWidth] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 50);
    const t2 = setTimeout(() => setBarWidth(result.score), 600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [result.score]);

  return (
    <div
      className="flex items-end gap-3 mb-4"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(12px)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          background: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          flexShrink: 0,
          alignSelf: "flex-start",
          marginTop: 4,
        }}
      >
        ✦
      </div>
      <div
        style={{
          background: "#242424",
          border: "1px solid #333",
          borderRadius: "18px 18px 18px 4px",
          padding: "22px 24px",
          width: "100%",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <div style={{ marginBottom: 16 }}>
          <p style={{ color: "#888", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>
            Assessment Complete
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <span
              style={{
                fontSize: 48,
                fontWeight: 700,
                color: result.color,
                fontFamily: "'DM Sans', sans-serif",
                lineHeight: 1,
              }}
            >
              {result.score}
            </span>
            <div>
              <div style={{ color: "#888", fontSize: 13 }}>/ 100</div>
              <div
                style={{
                  marginTop: 4,
                  padding: "3px 10px",
                  borderRadius: 999,
                  border: "1px solid",
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  background: result.color + "22",
                  color: result.color,
                  borderColor: result.color + "55",
                  display: "inline-block",
                }}
              >
                {result.status}
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ background: "#1a1a1a", borderRadius: 999, height: 8, overflow: "hidden", marginBottom: 20 }}>
            <div
              style={{
                height: "100%",
                width: `${barWidth}%`,
                background: `linear-gradient(90deg, ${result.color}88, ${result.color})`,
                borderRadius: 999,
                transition: "width 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            />
          </div>

          <p style={{ color: "#ccc", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>
            {result.advice}
          </p>

          {result.status === "High Risk" && (
            <div
              style={{
                background: "#f871711a",
                border: "1px solid #f8717133",
                borderRadius: 10,
                padding: "12px 16px",
                marginBottom: 16,
                color: "#fca5a5",
                fontSize: 13,
              }}
            >
              🚨 If you're in crisis, please contact a local helpline or emergency services immediately.
            </div>
          )}

          <button
            onClick={onRetake}
            style={{
              background: "transparent",
              border: "1px solid #444",
              borderRadius: 10,
              padding: "10px 20px",
              color: "#b3b3b3",
              fontSize: 14,
              cursor: "pointer",
              transition: "all 0.2s",
              fontFamily: "'DM Sans', sans-serif",
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = "#8b5cf6";
              e.target.style.color = "#c4b5fd";
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = "#444";
              e.target.style.color = "#b3b3b3";
            }}
          >
            ↺ Retake Assessment
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [messages, setMessages] = useState([]);
  const [currentQ, setCurrentQ] = useState(-1);
  const [answers, setAnswers] = useState([]);
  const [typing, setTyping] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [done, setDone] = useState(false);
  const [result, setResult] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const bottomRef = useRef(null);

  const scrollToBottom = () => {
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const addAIMessage = (text, delay = 0) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setMessages((m) => [...m, { type: "ai", text, id: Date.now() + Math.random() }]);
        scrollToBottom();
        resolve();
      }, delay);
    });
  };

  const showTyping = (duration = 1200) => {
    return new Promise((resolve) => {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        resolve();
      }, duration);
    });
  };

  const startChat = async () => {
    setMessages([]);
    setAnswers([]);
    setCurrentQ(-1);
    setDone(false);
    setResult(null);
    setShowOptions(false);

    await showTyping(800);
    await addAIMessage("Hello, I'm here to support you. 💜 This is a safe, private space — your responses are never stored.");
    await showTyping(900);
    await addAIMessage("I'll ask you 10 short questions about how you've been feeling recently. Take your time. There are no right or wrong answers.");
    await showTyping(700);
    await addAIMessage("Let's begin whenever you're ready.");
    await showTyping(1000);

    setCurrentQ(0);
    await addAIMessage(`Question 1 of ${questions.length}: ${questions[0]}`);
    setShowOptions(true);
    scrollToBottom();
  };

  useEffect(() => {
    startChat();
  }, []);

  const handleAnswer = async (opt) => {
    if (!showOptions) return;
    setShowOptions(false);

    const newAnswers = [...answers, opt.value];
    setAnswers(newAnswers);
    setMessages((m) => [...m, { type: "user", text: opt.label, id: Date.now() }]);
    scrollToBottom();

    const nextQ = currentQ + 1;

    if (nextQ < questions.length) {
      setCurrentQ(nextQ);
      await showTyping(1000 + Math.random() * 400);
      await addAIMessage(`Question ${nextQ + 1} of ${questions.length}: ${questions[nextQ]}`);
      setShowOptions(true);
    } else {
      // Done
      await showTyping(800);
      await addAIMessage("Thank you for sharing. Analyzing your responses now…");
      await showTyping(1800);

      const total = newAnswers.reduce((a, b) => a + b, 0);
      const res = getResult(total);
      setResult(res);
      setDone(true);
      setMessages((m) => [...m, { type: "result", id: Date.now() }]);
      scrollToBottom();
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #111; font-family: 'DM Sans', sans-serif; }
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
      `}</style>

      <div style={{ minHeight: "100vh", background: "#111", display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <header
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 100,
            background: "#111",
            borderBottom: "1px solid #222",
            padding: "14px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 28,
                height: 28,
                background: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
              }}
            >
              ✦
            </div>
            <span style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>Mental Health AI</span>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={() => startChat()}
              style={{
                background: "transparent",
                border: "1px solid #333",
                borderRadius: 8,
                padding: "6px 14px",
                color: "#888",
                fontSize: 13,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { e.target.style.borderColor = "#555"; e.target.style.color = "#ccc"; }}
              onMouseLeave={(e) => { e.target.style.borderColor = "#333"; e.target.style.color = "#888"; }}
            >
              ↺ Reset
            </button>
          </div>
        </header>

        {/* Emergency banner */}
        <div
          style={{
            position: "fixed",
            top: 57,
            left: 0,
            right: 0,
            zIndex: 99,
            background: "#7c3aed18",
            borderBottom: "1px solid #7c3aed33",
            padding: "8px 24px",
            textAlign: "center",
            color: "#c4b5fd",
            fontSize: 12,
          }}
        >
          If you're in crisis, contact a local helpline immediately. This tool does not replace professional care.
        </div>

        {/* Chat area */}
        <main
          style={{
            flex: 1,
            paddingTop: 110,
            paddingBottom: 160,
            overflowY: "auto",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div style={{ width: "100%", maxWidth: 720, padding: "24px 20px" }}>
            {messages.map((msg) => {
              if (msg.type === "ai") return <AIMessage key={msg.id} text={msg.text} />;
              if (msg.type === "user") return <UserMessage key={msg.id} text={msg.text} />;
              if (msg.type === "result" && result)
                return <ResultCard key={msg.id} result={result} onRetake={startChat} />;
              return null;
            })}
            {typing && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>
        </main>

        {/* Options bar */}
        {showOptions && (
          <div
            style={{
              position: "fixed",
              bottom: 0,
              left: 0,
              right: 0,
              background: "#111",
              borderTop: "1px solid #222",
              padding: "16px 20px 24px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: 720,
                display: "flex",
                gap: 10,
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              {options.map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => handleAnswer(opt)}
                  style={{
                    background: "#1e1e1e",
                    border: "1px solid #333",
                    borderRadius: 999,
                    padding: "10px 22px",
                    color: "#ccc",
                    fontSize: 14,
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 500,
                    transition: "all 0.2s",
                    flexShrink: 0,
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "#8b5cf618";
                    e.target.style.borderColor = "#8b5cf6";
                    e.target.style.color = "#c4b5fd";
                    e.target.style.boxShadow = "0 0 16px #8b5cf622";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "#1e1e1e";
                    e.target.style.borderColor = "#333";
                    e.target.style.color = "#ccc";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Privacy notice */}
        {!showOptions && !typing && done && (
          <div
            style={{
              position: "fixed",
              bottom: 16,
              left: 0,
              right: 0,
              textAlign: "center",
              color: "#555",
              fontSize: 12,
            }}
          >
            🔒 Your responses are not stored or shared.
          </div>
        )}
        {!showOptions && !typing && !done && (
          <div
            style={{
              position: "fixed",
              bottom: 16,
              left: 0,
              right: 0,
              textAlign: "center",
              color: "#444",
              fontSize: 12,
            }}
          >
            🔒 Your responses are not stored.
          </div>
        )}
      </div>
    </>
  );
}
