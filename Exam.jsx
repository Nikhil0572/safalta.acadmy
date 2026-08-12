import { useEffect, useState } from 'react';
import { examMeta, examQuestions } from '../data/examData';

export default function Exam() {
  const [stage, setStage] = useState('start'); // start | inProgress | done
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(examMeta.durationMinutes * 60);

  useEffect(() => {
    if (stage !== 'inProgress') return;
    if (secondsLeft <= 0) {
      setStage('done');
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [stage, secondsLeft]);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  function selectAnswer(qId, optionIndex) {
    setAnswers((prev) => ({ ...prev, [qId]: optionIndex }));
  }

  function score() {
    return examQuestions.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
  }

  if (stage === 'start') {
    return (
      <div className="page">
        <div className="live-card" style={{ padding: 20, textAlign: 'center' }}>
          <div className="section-title">{examMeta.title}</div>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 8 }}>
            {examQuestions.length} sawaal · {examMeta.durationMinutes} minute
          </p>
          <button
            className="note-card__download"
            style={{ marginTop: 16, padding: '10px 20px' }}
            onClick={() => {
              setStage('inProgress');
              setSecondsLeft(examMeta.durationMinutes * 60);
              setCurrentIndex(0);
              setAnswers({});
            }}
          >
            Exam Shuru Karo
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'done') {
    const total = examQuestions.length;
    const correct = score();
    return (
      <div className="page">
        <div className="live-card" style={{ padding: 20, textAlign: 'center' }}>
          <div className="section-title">Result</div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 40,
              fontWeight: 800,
              color: 'var(--navy-900)',
              marginTop: 10,
            }}
          >
            {correct}/{total}
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4 }}>
            Sahi jawaab
          </p>
          <button
            className="note-card__download"
            style={{ marginTop: 16, padding: '10px 20px' }}
            onClick={() => setStage('start')}
          >
            Wapas Jao
          </button>
        </div>
      </div>
    );
  }

  const q = examQuestions[currentIndex];
  const isLast = currentIndex === examQuestions.length - 1;

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="badge badge--scheduled">
          Sawaal {currentIndex + 1}/{examQuestions.length}
        </span>
        <span className="badge badge--live" style={{ background: 'var(--navy-900)' }}>
          ⏱ {minutes}:{seconds}
        </span>
      </div>

      <div className="live-card" style={{ padding: 18 }}>
        <p style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.5 }}>{q.question}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
          {q.options.map((opt, i) => {
            const selected = answers[q.id] === i;
            return (
              <button
                key={i}
                onClick={() => selectAnswer(q.id, i)}
                style={{
                  textAlign: 'left',
                  padding: '12px 14px',
                  borderRadius: 10,
                  border: selected ? '2px solid var(--gold-500)' : '1px solid var(--border)',
                  background: selected ? 'var(--gold-100)' : '#fff',
                  fontSize: 13,
                }}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        {currentIndex > 0 && (
          <button
            className="note-card__download"
            style={{ background: 'var(--border)', color: 'var(--text)', flex: 1 }}
            onClick={() => setCurrentIndex((i) => i - 1)}
          >
            Pichla
          </button>
        )}
        <button
          className="note-card__download"
          style={{ flex: 1 }}
          onClick={() => (isLast ? setStage('done') : setCurrentIndex((i) => i + 1))}
        >
          {isLast ? 'Submit Karo' : 'Agla Sawaal'}
        </button>
      </div>
    </div>
  );
}
