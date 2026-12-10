import Link from "next/link";

const lifeAreas = [
  { number: "01", title: "Find your rhythm", copy: "Build a day around your energy, priorities and the people who matter.", tone: "teal" },
  { number: "02", title: "Take your chances", copy: "Step into work, creative moments and unexpected opportunities.", tone: "amber" },
  { number: "03", title: "Become through living", copy: "Let choices shape your skills, relationships and the story ahead.", tone: "violet" },
];

export default function HomePage() {
  return (
    <main className="zta-site">
      <header className="site-header">
        <Link href="/" className="brand" aria-label="ZTA home">ZTA<span>.</span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#experience">The experience</a>
          <a href="#possibilities">Possibilities</a>
          <a href="#principles">Our approach</a>
        </nav>
        <span className="development-pill"><i /> IN DEVELOPMENT</span>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span>ZERO TO ALPHA</span> · A LIFE SIMULATION</p>
          <h1 id="hero-title">Your life.<br /><em>Your next move.</em></h1>
          <p className="hero-description">A world of people, possibilities and turning points. Shape your days, discover what matters and build a life that feels like yours.</p>
          <div className="hero-actions">
            <a className="primary-action" href="#experience">Explore the experience <span aria-hidden="true">↗</span></a>
            <span className="quiet-note">A different kind of life sim.</span>
          </div>
          <div className="hero-footnote"><span className="pulse-dot" /> YOUR STORY HAS ROOM TO GROW</div>
        </div>

        <div className="world-stage" aria-label="Illustrated preview of a character looking out over a city at sunrise">
          <div className="stage-topline"><span>01 / A WORLD OF POSSIBILITY</span><span>YOUR STORY, IN MOTION</span></div>
          <div className="sun-glow" />
          <div className="stage-window">
            <div className="skyline skyline-back"><i /><i /><i /><i /><i /></div>
            <div className="skyline skyline-front"><i /><i /><i /><i /><i /><i /></div>
            <div className="window-light" />
            <div className="character-shadow" />
            <svg className="hero-character" viewBox="0 0 360 470" role="img" aria-label="Stylised character seen from behind, looking toward the city">
              <defs>
                <linearGradient id="jacket" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3b9b91"/><stop offset="1" stopColor="#173f48"/></linearGradient>
                <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bd8060"/><stop offset="1" stopColor="#714535"/></linearGradient>
              </defs>
              <path d="M118 164 C99 188 71 223 54 283 L22 470 H340 L304 284 C290 223 261 187 232 164Z" fill="url(#jacket)" />
              <path d="M122 160 C131 190 148 211 178 226 C207 211 225 188 234 160 L217 137 H139Z" fill="#1b4e55"/>
              <path d="M139 116 C139 72 151 42 181 42 C214 42 230 73 225 121 L218 168 C212 194 195 211 179 211 C161 211 144 191 139 165Z" fill="url(#skin)"/>
              <path d="M133 115 C126 71 144 23 184 22 C228 22 245 60 229 119 L216 98 C199 91 179 77 167 61 C160 84 148 100 133 115Z" fill="#171b27"/>
              <path d="M151 157 C166 175 194 177 211 157" fill="none" stroke="#56372f" strokeWidth="5" strokeLinecap="round"/>
              <path d="M180 225 L179 470 M107 252 L160 310 M253 250 L199 310" stroke="#9be2c8" strokeOpacity=".3" strokeWidth="3" fill="none"/>
              <path d="M142 222 L180 258 L216 222" fill="none" stroke="#d7b18a" strokeOpacity=".55" strokeWidth="3"/>
            </svg>
            <div className="stage-caption"><span className="caption-mark" /> A NEW DAY IS WAITING</div>
          </div>
          <div className="floating-note note-time"><span className="note-icon">◷</span><span><small>MAKE IT YOURS</small><strong>One day at a time</strong></span></div>
          <div className="floating-note note-choice"><span className="note-icon amber-icon">↗</span><span><small>THE NEXT CHAPTER</small><strong>More than one way forward</strong></span></div>
          <div className="stage-index">ZTA <span>—</span> 001</div>
        </div>
      </section>

      <section className="experience-strip" id="experience">
        <div className="strip-intro"><span className="section-kicker">THE EXPERIENCE</span><h2>Life doesn't happen<br />in a menu.</h2></div>
        <p>It happens in the moments between plans. The shift that tests you. The conversation that changes things. The chance you almost let pass.</p>
        <div className="strip-stats"><span>CHOICES <b>→</b></span><span>CONSEQUENCES <b>→</b></span><span>GROWTH <b>↗</b></span></div>
      </section>

      <section className="possibilities-section" id="possibilities">
        <div className="section-heading">
          <div><span className="section-kicker">A LIFE WITH MANY DIRECTIONS</span><h2>There is no single<br /><em>way to become.</em></h2></div>
          <p>Work, create, connect, recover, take a chance. Your life is made from all of it—not one score or one destination.</p>
        </div>
        <div className="possibility-list">
          {lifeAreas.map((area) => (
            <article className={`possibility-row ${area.tone}`} key={area.number}>
              <span className="row-number">{area.number}</span>
              <h3>{area.title}</h3>
              <p>{area.copy}</p>
              <span className="row-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="principles-section" id="principles">
        <div className="principle-orbit"><span className="orbit-core">ZTA</span><i /><i /><i /></div>
        <div className="principle-copy"><span className="section-kicker">BUILT AROUND YOU</span><h2>Progress without<br /><em>pressure.</em></h2><p>There is space to pause, change direction and begin again. Setbacks are part of the story—not the end of it. Your path should build confidence, not demand perfection.</p></div>
      </section>

      <footer className="site-footer"><Link href="/" className="brand">ZTA<span>.</span></Link><span>ZERO TO ALPHA · YOUR LIFE, YOUR WAY</span><span className="footer-status"><i /> THE WORLD IS TAKING SHAPE</span></footer>
    </main>
  );
}
