import { useState } from 'react';

export default function AIAgent() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Namaste! Maths, Reasoning ya GK ka koi bhi doubt pucho.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  async function sendQuestion() {
    const question = input.trim();
    if (!question || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: question }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      const reply = res.ok
        ? data.answer
        : `Error: ${data.error || 'Kuch galat ho gaya'}`;
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Network error — dobara try karo.' },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page" style={{ height: 'calc(100vh - var(--nav-height) - 32px)' }}>
      <div className="section-title">Doubt Solver</div>
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '80%',
              background: m.role === 'user' ? 'var(--navy-900)' : '#fff',
              color: m.role === 'user' ? '#fff' : 'var(--text)',
              border: m.role === 'user' ? 'none' : '1px solid var(--border)',
              borderRadius: 12,
              padding: '10px 14px',
              fontSize: 13,
              whiteSpace: 'pre-wrap',
            }}
          >
            {m.text}
          </div>
        ))}
        {loading && (
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Type ho raha hai...</div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendQuestion()}
          placeholder="Apna sawaal likho..."
          style={{
            flex: 1,
            padding: '12px 14px',
            borderRadius: 10,
            border: '1px solid var(--border)',
            fontSize: 13,
          }}
        />
        <button className="note-card__download" onClick={sendQuestion} disabled={loading}>
          Bhejo
        </button>
      </div>
    </div>
  );
}
