import { nextExam } from '../data/mockData';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function daysUntilNextSaturday() {
  const today = new Date();
  const day = today.getDay(); // 0 = Sun, 6 = Sat
  const diff = (6 - day + 7) % 7;
  return diff === 0 ? 0 : diff;
}

export default function Header({ studentName = 'Student' }) {
  const daysLeft = daysUntilNextSaturday();
  const countdownLabel =
    daysLeft === 0 ? 'Aaj hai exam!' : `${daysLeft} din baaki`;

  return (
    <header className="header">
      <div className="header__greeting">Namaste, {studentName} 👋</div>
      <div className="header__sub">Aaj ki padhai shuru karte hain</div>

      <div className="week-strip">
        {DAYS.map((d) => (
          <div
            key={d}
            className={
              d === 'Sat' ? 'week-strip__day week-strip__day--exam' : 'week-strip__day'
            }
          >
            {d}
          </div>
        ))}
      </div>

      <div className="exam-banner">
        <div>
          <div className="exam-banner__label">{nextExam.subject}</div>
          <div className="exam-banner__value">
            {nextExam.day}, {nextExam.date} · {nextExam.time}
          </div>
        </div>
        <div className="badge badge--scheduled">{countdownLabel}</div>
      </div>
    </header>
  );
}
