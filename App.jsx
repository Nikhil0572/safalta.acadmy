import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import LiveClass from './components/LiveClass';
import VideoLibrary from './components/VideoLibrary';
import Notes from './components/Notes';
import Exam from './components/Exam';
import AIAgent from './components/AIAgent';
import BottomNav from './components/BottomNav';

export default function App() {
  const [tab, setTab] = useState('live');

  return (
    <div className="app-shell">
      {tab !== 'ai' && <Header />}

      {tab === 'live' && (
        <div className="page">
          <LiveClass />
        </div>
      )}
      {tab === 'videos' && <VideoLibrary />}
      {tab === 'notes' && <Notes />}
      {tab === 'exam' && <Exam />}
      {tab === 'ai' && <AIAgent />}

      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}
