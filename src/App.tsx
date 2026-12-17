import './App.css'

function App() {
  return (
    <div className="reading-nook">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="The Reading Nook home">
          <span className="brand-icon">✦</span>
          <span>The Reading Nook</span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a href="#quote">Daily Quote</a>
          <a href="#reading">My Reading</a>
          <a href="#kindness">Kindness Jar</a>
        </nav>

        <a className="header-button" href="#reading">
          My little nook <span>↗</span>
        </a>
      </header>

      <main id="home">
        <section className="hero-section">
          <div className="hero-content">
            <span className="eyebrow">
              <span className="eyebrow-star">✳</span>
              A little corner of calm
            </span>

            <h1>
              Make yourself
              <br />
              at <em>home</em> in a book.
            </h1>

            <p className="hero-description">
              A cozy little space to slow down, turn a page, and find joy in
              the little things. Your next chapter starts here.
            </p>

            <a className="primary-button" href="#reading">
              Settle in <span>→</span>
            </a>

            <div className="hero-note">
              <span className="note-flower">✿</span>
              <span>Take a breath. You're right where you need to be.</span>
            </div>
          </div>

          <div className="hero-artwork" aria-label="A cozy reading corner">
            <div className="art-sun"></div>
            <div className="art-plant plant-one">❋</div>
            <div className="art-plant plant-two">✿</div>

            <div className="art-window">
              <div className="window-pane">
                <span className="window-sun"></span>
                <span className="window-cloud cloud-one"></span>
                <span className="window-cloud cloud-two"></span>
                <span className="window-hill hill-one"></span>
                <span className="window-hill hill-two"></span>
              </div>
            </div>

            <div className="reading-chair">
              <div className="chair-back"></div>
              <div className="chair-seat"></div>
              <div className="chair-arm"></div>
              <div className="chair-leg leg-one"></div>
              <div className="chair-leg leg-two"></div>
              <div className="chair-cushion"></div>
            </div>

            <div className="art-book book-one"></div>
            <div className="art-book book-two"></div>
            <div className="art-table">
              <div className="tea-cup">
                <span></span>
              </div>
            </div>

            <span className="art-sparkle sparkle-one">✧</span>
            <span className="art-sparkle sparkle-two">✦</span>
            <span className="art-sparkle sparkle-three">✧</span>
          </div>
        </section>

        <section className="quote-section" id="quote">
          <div className="section-label">
            <span>✳</span> A THOUGHT TO KEEP
          </div>

          <div className="quote-content">
            <span className="quote-mark">“</span>
            <blockquote>
              There is no friend as loyal as a book.
            </blockquote>
            <p className="quote-author">— Ernest Hemingway</p>
          </div>

          <div className="quote-decoration">❧</div>
        </section>

        <section className="nook-section" id="reading">
          <div className="section-heading">
            <div>
              <span className="eyebrow">YOUR LITTLE CORNER</span>
              <h2>A moment for yourself.</h2>
            </div>
            <p>
              A few thoughtful things to make your reading time a little
              lovelier.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature-card timer-card">
              <div className="card-topline">
                <span className="feature-icon">◷</span>
                <span className="card-tag">SLOW DOWN</span>
              </div>
              <h3>Reading time</h3>
              <p>
                Put the world on pause and give yourself a few pages of peace.
              </p>
              <div className="timer-preview">
                <span>25:00</span>
                <small>minutes of me-time</small>
              </div>
              <span className="card-footer">Your quiet time awaits <span>→</span></span>
            </article>

            <article className="feature-card book-card">
              <div className="card-topline">
                <span className="feature-icon">▤</span>
                <span className="card-tag">BETWEEN THE PAGES</span>
              </div>
              <h3>Currently reading</h3>
              <p>
                Keep a little record of the stories you're spending time with.
              </p>
              <div className="book-preview">
                <div className="book-cover">
                  <span>THE</span>
                  <strong>NEXT<br />CHAPTER</strong>
                  <small>A STORY TO CALL YOUR OWN</small>
                </div>
                <div className="book-details">
                  <span>Your bookshelf</span>
                  <strong>A new story awaits</strong>
                  <small>Add your current read</small>
                </div>
              </div>
              <span className="card-footer">Make room for a story <span>→</span></span>
            </article>

            <article className="feature-card sounds-card">
              <div className="card-topline">
                <span className="feature-icon">♫</span>
                <span className="card-tag">SET THE MOOD</span>
              </div>
              <h3>Nature sounds</h3>
              <p>
                Let the gentle sounds of nature create your own peaceful
                reading atmosphere.
              </p>
              <div className="sound-preview" aria-hidden="true">
                <span>☁</span>
                <span>♫</span>
                <span>〰</span>
                <span>❋</span>
              </div>
              <span className="card-footer">Find your little escape <span>→</span></span>
            </article>

            <article className="feature-card kindness-card" id="kindness">
              <div className="card-topline">
                <span className="feature-icon">♡</span>
                <span className="card-tag">A LITTLE KINDNESS</span>
              </div>
              <h3>Jar of kindness</h3>
              <p>
                A small collection of gentle reminders for the days you need
                a little encouragement.
              </p>
              <div className="jar-preview" aria-hidden="true">
                <span className="jar-note note-one">♡</span>
                <span className="jar-note note-two">✿</span>
                <span className="jar-note note-three">✦</span>
                <span className="jar-note note-four">♡</span>
              </div>
              <span className="card-footer">A little note for your day <span>→</span></span>
            </article>
          </div>
        </section>

        <section className="closing-note">
          <span className="closing-flower">✿</span>
          <p>Somewhere between a cup of tea and a good book,</p>
          <h2>you'll find your happy place.</h2>
          <span className="closing-small">Stay a little while.</span>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#home">
          <span>✦</span> The Reading Nook
        </a>
        <p>Made with a little love and a lot of bookish daydreams.</p>
        <span className="footer-heart">♡</span>
      </footer>
    </div>
  )
}

export default App