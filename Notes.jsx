import { notes } from '../data/mockData';

export default function Notes() {
  return (
    <section className="page">
      <div className="section-title">Notes aur Books</div>
      <div className="notes-list">
        {notes.map((n) => (
          <div key={n.id} className="note-card">
            <div className="note-card__icon">PDF</div>
            <div>
              <div className="note-card__title">{n.title}</div>
              <div className="note-card__meta">
                {n.subject} · {n.pages} pages
              </div>
            </div>
            <a className="note-card__download" href={n.fileUrl} download>
              Download
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
