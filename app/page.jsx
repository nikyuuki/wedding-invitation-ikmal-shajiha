import Link from "next/link";

export default function HomePage() {
  return (
    <main className="welcome-page">
      <section className="poster welcome-poster" aria-labelledby="welcome-title">
        <div className="welcome-content">
          <p className="welcome-bismillah" lang="ar" dir="rtl">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
          <p className="welcome-kicker">Anda dijemput ke<br />majlis perkahwinan</p>
          <div className="welcome-divider" aria-hidden="true"><span>✿</span></div>
          <h1 className="welcome-names" id="welcome-title">
            <span>Ikmal</span>
            <span className="welcome-ampersand">&amp;</span>
            <span>Shajiha</span>
          </h1>
          <div className="welcome-divider" aria-hidden="true"><span>✿</span></div>
          <div className="welcome-date" aria-label="Sabtu, 30 Januari 2027, 11 pagi hingga 3 petang">
            <span className="welcome-day">Sabtu</span>
            <span className="welcome-date-main"><strong>30</strong><span>Januari 2027</span></span>
            <span className="welcome-time">11 Pagi –<br />3 Petang</span>
          </div>
          <p className="welcome-venue">Dewan SK Berjaya,<br />Sekinchan, Selangor</p>
          <Link className="welcome-cta" href="/invitation" aria-label="Buka jemputan perkahwinan">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="1" />
              <path d="m4 7 8 6 8-6" />
            </svg>
            <span>Buka jemputan</span>
            <span className="welcome-arrow" aria-hidden="true">›</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
