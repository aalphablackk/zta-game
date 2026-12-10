import Link from "next/link";

const moments = [
  { time: "08:15", type: "THE EVERYDAY", title: "A morning to yourself", detail: "Rest, get ready, decide what deserves your energy.", mark: "01" },
  { time: "13:40", type: "AN OPENING", title: "A chance worth taking", detail: "A new shift. A creative opportunity. A different route.", mark: "02" },
  { time: "21:10", type: "THE PEOPLE", title: "A conversation that stays", detail: "Show up, listen, set a boundary or let someone in.", mark: "03" },
];

const paths = [
  ["MAKE", "Find work that means something. Build a craft. Start again."],
  ["CONNECT", "Meet people. Earn trust. Make room for the unexpected."],
  ["BECOME", "Learn from the days that go right—and the ones that don't."],
];

export default function HomePage() {
  return (
    <main className="game-site">
      <header className="topbar">
        <Link href="/" className="wordmark" aria-label="ZTA home">ZTA<span>®</span></Link>
        <nav aria-label="Main navigation">
          <a href="#world">THE WORLD</a>
          <a href="#your-life">YOUR LIFE</a>
          <a href="#about">ABOUT ZTA</a>
        </nav>
        <span className="status">A GAME IN DEVELOPMENT</span>
      </header>

      <section className="opening" aria-labelledby="opening-title">
        <div className="opening-meta"><span>AN OPEN-ENDED LIFE SIMULATION</span><span>EST. 2026&nbsp; / &nbsp;BUILD 001</span></div>
        <div className="opening-title-wrap">
          <p className="overline">THERE&apos;S MORE THAN ONE WAY TO LIVE IT.</p>
          <h1 id="opening-title">ZERO<br /><span>TO</span> ALPHA<span className="period">.</span></h1>
        </div>
        <div className="opening-bottom">
          <p className="opening-description">Make a life, not just a character sheet. Find your people, take your chances and see where your choices lead.</p>
          <a href="#world" className="discover-link"><span>DISCOVER THE WORLD</span><b>↓</b></a>
          <div className="edition-note"><span className="edition-line" /> <span>YOUR STORY IS STILL BEING WRITTEN</span></div>
        </div>
        <div className="side-index" aria-hidden="true">Z / 001</div>
      </section>

      <section className="world-section" id="world">
        <div className="section-topline"><span>01 — THE WORLD</span><span>EVERY DAY OPENS A NEW DOOR</span></div>
        <div className="world-intro">
          <h2>Life doesn&apos;t<br /><i>follow a script.</i></h2>
          <p>Some days are about getting somewhere. Others are about who you meet along the way. In ZTA, the small moments matter as much as the big ones.</p>
        </div>
        <div className="dayline" aria-label="Examples of moments in a day">
          {moments.map((moment) => (
            <article className="day-moment" key={moment.mark}>
              <div className="moment-top"><span>{moment.mark}</span><span>{moment.time}</span></div>
              <div className="moment-rule" />
              <p className="moment-type">{moment.type}</p>
              <h3>{moment.title}</h3>
              <p className="moment-detail">{moment.detail}</p>
            </article>
          ))}
        </div>
        <p className="section-footnote">A DAY ISN&apos;T A CHECKLIST. IT&apos;S A SERIES OF CHOICES.</p>
      </section>

      <section className="life-section" id="your-life">
        <div className="section-topline"><span>02 — YOUR LIFE</span><span>NO FIXED DESTINATION</span></div>
        <div className="life-heading"><h2>Choose what<br />comes <i>next.</i></h2><p>Build a career, make something, grow closer to someone, or take a step back. Your direction can change as you do.</p></div>
        <div className="path-list">
          {paths.map(([label, description], index) => (
            <article className="path-item" key={label}>
              <span className="path-number">0{index + 1}</span>
              <h3>{label}</h3>
              <p>{description}</p>
              <span className="path-symbol" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="manifesto" id="about">
        <div className="manifesto-mark">ZTA<span>®</span></div>
        <div className="manifesto-copy">
          <p className="overline">03 — WHAT WE BELIEVE</p>
          <h2>There is no<br />perfect run.<br /><i>Just your life.</i></h2>
          <p>Progress isn&apos;t always a promotion or a bigger number. Sometimes it&apos;s showing up. Sometimes it&apos;s knowing when to stop. ZTA is being built around the freedom to find your own measure of a life well lived.</p>
        </div>
      </section>

      <footer className="bottom">
        <Link href="/" className="wordmark">ZTA<span>®</span></Link>
        <span>ZERO TO ALPHA — A LIFE SIMULATION</span>
        <span className="bottom-status">IN DEVELOPMENT · 2026</span>
      </footer>
    </main>
  );
}
