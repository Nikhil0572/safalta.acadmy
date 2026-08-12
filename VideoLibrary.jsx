import { recordedVideos } from '../data/mockData';

export default function VideoLibrary() {
  return (
    <section className="page">
      <div className="section-title">Purani Classes</div>
      <div className="video-list">
        {recordedVideos.map((v) => (
          <a
            key={v.id}
            className="video-card"
            href={`https://www.youtube.com/watch?v=${v.youtubeVideoId}`}
            target="_blank"
            rel="noreferrer"
          >
            <img
              className="video-card__thumb"
              src={`https://img.youtube.com/vi/${v.youtubeVideoId}/hqdefault.jpg`}
              alt=""
            />
            <div>
              <div className="video-card__title">{v.title}</div>
              <div className="video-card__meta">
                {v.teacher} · {v.date} · {v.duration}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
