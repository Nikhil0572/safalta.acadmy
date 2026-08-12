// TEMPORARY mock data.
// Phase 3 (Admin Panel) ke baad ye data Firebase Firestore se aayega —
// abhi ke liye yahan hardcoded hai taaki UI test ho sake.

export const liveClass = {
  isLive: false, // jab academy YouTube par live jaaye, backend/admin se ye true set hoga
  youtubeVideoId: 'dQw4w9WgXcQ', // placeholder — asli live video ID admin panel se aayega
  title: 'Reasoning: Blood Relations — Live Class',
  teacher: 'Amit Sir',
  scheduledTime: '6:00 PM',
};

export const recordedVideos = [
  { id: 'v1', title: 'Maths: Percentage Tricks', teacher: 'Rina Ma\'am', date: '9 Aug', duration: '58 min', youtubeVideoId: 'dQw4w9WgXcQ' },
  { id: 'v2', title: 'GK: Current Affairs — August Week 2', teacher: 'Sanjay Sir', date: '10 Aug', duration: '42 min', youtubeVideoId: 'dQw4w9WgXcQ' },
  { id: 'v3', title: 'Reasoning: Blood Relations', teacher: 'Amit Sir', date: '11 Aug', duration: '1 hr 5 min', youtubeVideoId: 'dQw4w9WgXcQ' },
];

export const notes = [
  { id: 'n1', title: 'Percentage — Formula Sheet', subject: 'Maths', pages: 4, fileUrl: '#' },
  { id: 'n2', title: 'August Current Affairs Digest', subject: 'GK', pages: 12, fileUrl: '#' },
  { id: 'n3', title: 'Blood Relations — Practice Set', subject: 'Reasoning', pages: 6, fileUrl: '#' },
];

export const nextExam = {
  day: 'Saturday',
  date: '16 Aug',
  time: '11:00 AM',
  subject: 'Weekly Mock Test #7',
};
