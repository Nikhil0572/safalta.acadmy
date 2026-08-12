import { Radio, PlayCircle, BookOpen, ClipboardCheck, MessageCircleQuestion } from 'lucide-react';

const TABS = [
  { key: 'live', label: 'Live', icon: Radio },
  { key: 'videos', label: 'Videos', icon: PlayCircle },
  { key: 'notes', label: 'Notes', icon: BookOpen },
  { key: 'exam', label: 'Exam', icon: ClipboardCheck },
  { key: 'ai', label: 'Doubt', icon: MessageCircleQuestion },
];

export default function BottomNav({ active, onChange }) {
  return (
    <nav className="bottom-nav">
      {TABS.map(({ key, label, icon: Icon }) => {
        const isActive = active === key;
        return (
          <button
            key={key}
            className={
              isActive ? 'bottom-nav__item bottom-nav__item--active' : 'bottom-nav__item'
            }
            onClick={() => onChange(key)}
          >
            <Icon className="bottom-nav__icon" strokeWidth={isActive ? 2.4 : 2} />
            {label}
            {isActive && <span className="bottom-nav__dot" />}
          </button>
        );
      })}
    </nav>
  );
}
