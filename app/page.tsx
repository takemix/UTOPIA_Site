import Countdown from "./components/Countdown";
import FadeUp from "./components/FadeUp";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div id="top">
      <Navbar />

      <section className="hero" aria-label="UTOPIA">
          <div className="new-year-ornaments" aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
            <svg style={{ position: "absolute", bottom: "-2rem", left: "-3vw", width: "clamp(184px, 27.2vw, 464px)", height: "auto", opacity: .22 }} viewBox="150 0 650 887"><image href="/images/new-year-ornaments.png" width="1774" height="887" /></svg>
            <svg style={{ position: "absolute", bottom: "-2rem", right: "-3vw", width: "clamp(184px, 27.2vw, 464px)", height: "auto", opacity: .22 }} viewBox="900 0 670 887"><image href="/images/new-year-ornaments.png" width="1774" height="887" /></svg>
          </div>
        <div className="hero__content">
          <p className="hero__tagline">{"\\ TECHNO & HOUSE PARTY //"}</p>
          <div className="hero__logo-wrap">
            <img className="hero__sunrise" src="/images/first-sunrise.png" alt="" aria-hidden="true" width={1536} height={1024} />
            <img src="/images/utopia-1.png" alt="UTOPIA" width={400} height={200} />
          </div>
          <div className="dashes" />
          <div className="hero__date">
            <p className="date-main"><span>2027/1/21 Thu</span><span>20:00〜1:00</span></p>
            <p className="date-venue">@KIETH FLACK 1F</p>
            <p className="date-charge">CHARGE FREE! (1Drink Order)</p>
          </div>
          <div className="dashes" />
          <div className="hero__countdown">
            <Countdown />
          </div>
          <div className="hero__next">
            <span className="badge">GUEST DJ</span>
            <p className="hero__guest">
              cay horiuchi
            </p>
          </div>
          <a href="#lineup" className="hero__cta">
            LINE-UP を見る ↓
          </a>
        </div>
        <div className="hero__scroll">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#F5D800"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      <section className="lineup" id="lineup">
        <div className="container">
          <FadeUp>
            <h2 className="section-title">LINE-UP</h2>
          </FadeUp>
          <FadeUp>
            <span className="badge">GUEST DJ</span>
            <div className="guest-dj">
              <span className="guest-dj__name">cay horiuchi</span>
            </div>
          </FadeUp>
          <FadeUp>
            <span className="badge">Resident DJ &amp; LIVE</span>
            <div className="resident-grid">
              <div className="resident-card">
                <span className="resident-card__arrow">▶</span>
                <span className="resident-card__name">タキオン</span>
              </div>
              <div className="resident-card">
                <span className="resident-card__arrow">▶</span>
                <span className="resident-card__name">COBRA a.k.a. NORI</span>
              </div>
              <div className="resident-card">
                <span className="resident-card__arrow">▶</span>
                <span className="resident-card__name">AIKO</span>
              </div>
              <div className="resident-card">
                <span className="resident-card__arrow">▶</span>
                <span className="resident-card__name">
                  USHISHI{" "}
                  <span className="resident-card__note">(Fired UP RECORDS)</span>
                </span>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="profile" id="profile">
        <div className="container">
          <FadeUp>
            <h2 className="section-title">GUEST DJ</h2>
          </FadeUp>
          <FadeUp className="profile-card profile-card--cay">
            <div className="profile-card__photo">
              <img src="/images/cay-horiuchi.jpeg" alt="cay horiuchi" width={2048} height={2048} loading="lazy" />
            </div>
            <div className="profile-card__body">
              <h3 className="profile-card__name">cay horiuchi</h3>
              <div className="profile-card__bio" lang="ja">
                <p>福岡・ポートランドを中心に活動するDJ／アーティスト。</p>
                <p>LGBTQIA＋コミュニティが安心して踊れるアンダーグラウンド イベントを生み出すマルチディシプリナリ アーティスト コレクティブ UwUの共同創設者でもある。</p>
                <p>House、Disco、Zouk、City Pop、Ambientなど、無数のジャンルを織り交ぜたセットでダンサーたちを国境なきエリアへ導く。</p>
                <p>お日さまの下でもお月さまの下でも、友だちや恋人と自由に踊れるダンスフロアを共につくりたいとの願いをこめて。</p>
                <p>これまでにポートランド、サンフランシスコ、ピッツバーグ、シアトル、シカゴ、ニューヨークなど、北米各地のクラブやフェスで活躍。</p>
                <p>Daisychain Chicago、The Lot Radio NYC、Rinse FM London、Festimi Amsterdam、RefugeWorld、wide Berlinなど、世界各地のラジオ番組やポッドキャストでDJミックスが取り上げられてきた。</p>
              </div>
              <div className="profile-card__bio profile-card__bio--en" lang="en">
                <p>cay horiuchi (they/them) is a DJ and artist based in Fukuoka and the unceded lands of the Chinook and Multnomah tribes. cay is a co-founder of UwU, a multidisciplinary artist collective creating immersive events for T/GNC and QTBIPOC communities to dance in safety.</p>
                <p>cay weaves in multitudes of genres from house, humidifier bass, disco, zouk, city pop, to ambient into their playful set, guiding the dancers to a place beyond binary and borders. Through their set filled with imagination and infinite giggles, they wish to help create a sweet dance floor where people can dance freely with friends and lovers under the sun and the moon.</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="info" id="info">
        <div className="container">
          <FadeUp>
            <h2 className="section-title">EVENT INFO</h2>
          </FadeUp>
          <FadeUp className="info-table">
            <div className="info-row">
              <span className="info-row__label">DATE</span>
              <span className="info-row__val">2027/1/21 (Thu)</span>
            </div>
            <div className="info-row">
              <span className="info-row__label">TIME</span>
              <span className="info-row__val">20:00〜1:00</span>
            </div>
            <div className="info-row">
              <span className="info-row__label">VENUE</span>
              <span className="info-row__val">KIETH FLACK 1F</span>
            </div>
            <div className="info-row">
              <span className="info-row__label">MUSIC</span>
              <span className="info-row__val">techno, house</span>
            </div>
            <div className="info-row">
              <span className="info-row__label">GUEST</span>
              <span className="info-row__val">cay horiuchi</span>
            </div>
            <div className="info-row">
              <span className="info-row__label">CHARGE</span>
              <span className="info-row__val">CHARGE FREE! (1Drink Order)</span>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="venue" id="venue">
        <div className="container">
          <FadeUp>
            <h2 className="section-title">VENUE</h2>
          </FadeUp>
          <FadeUp className="venue-card">
            <div className="venue-card__logo">
              <img
                src="/images/kieth-flack-logo.png"
                alt="Kieth Flack"
                width={724}
                height={486}
                className="venue-card__logo-img"
              />
            </div>
            <div className="venue-card__info">
              <p className="venue-card__name">KIETH FLACK 1F</p>
              <a
                className="venue-card__map"
                href="http://www.kiethflack.net/"
                target="_blank"
                rel="noopener noreferrer"
              >
                kiethflack.net
              </a>
              <a
                className="venue-card__map"
                href="https://www.google.com/maps/search/Kieth+Flack"
                target="_blank"
                rel="noopener noreferrer"
              >
                Googleマップで見る
              </a>
            </div>
          </FadeUp>
        </div>
      </section>

      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__brand">
            <p className="footer__title">UTOPIA</p>
            <p className="footer__sub">
              TECHNO &amp; HOUSE PARTY @ KIETH FLACK
            </p>
          </div>
          <p className="footer__guest">2027/1/21 · GUEST DJ cay horiuchi</p>
        </div>
      </footer>
    </div>
  );
}
