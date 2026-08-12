import { liveClass } from '../data/mockData';

export default function LiveClass() {
  return (
    <section>
      <div className="section-title" style={{ marginBottom: 10 }}>
        Live Class
      </div>
      <div className="live-card">
        <div className="live-card__video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${liveClass.youtubeVideoId}${
              liveClass.isLive ? '?autoplay=0' : ''
            }`}
            title={liveClass.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="live-card__body">
          {liveClass.isLive ? (
            <span className="badge badge--live">
              <span className="badge__dot" /> LIVE
            </span>
          ) : (
            <span className="badge badge--scheduled">
              Aaj {liveClass.scheduledTime} baje
            </span>
          )}
          <div className="live-card__title" style={{ marginTop: 8 }}>
            {liveClass.title}
          </div>
          <div className="live-card__meta">{liveClass.teacher}</div>
        </div>
      </div>
    </section>
  );
}
