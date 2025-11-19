import { useEffect, useRef } from 'react';

export default function ScrollContent() {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelector('.section-content')?.classList.add('visible');
        }
      });
    }, observerOptions);

    sectionsRef.current.forEach(section => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="scroll-container">
      {/* Section 1: Hero */}
      <section
        className="section hero"
        ref={el => sectionsRef.current[0] = el}
      >
        <div className="section-content">
          <h1>Château Noir</h1>
          <p className="tagline">Excellence in Every Pour</p>
        </div>
      </section>

      {/* Section 2: Heritage */}
      <section
        className="section"
        ref={el => sectionsRef.current[1] = el}
      >
        <div className="section-content">
          <h2>Heritage</h2>
          <p>
            Since 1847, our vineyards have been cultivating the finest grapes
            in the heart of Bordeaux. Four generations of master vintners have
            perfected the art of winemaking, creating exceptional vintages that
            stand the test of time.
          </p>
          <p>
            Each bottle carries the essence of our <span className="accent">terroir</span>,
            a legacy of passion and dedication poured into every drop.
          </p>
        </div>
      </section>

      {/* Section 3: Craftsmanship */}
      <section
        className="section"
        ref={el => sectionsRef.current[2] = el}
      >
        <div className="section-content">
          <h2>Craftsmanship</h2>
          <p>
            Aged for 18 months in French oak barrels, our wine develops complex
            flavors and velvety textures. Traditional techniques meet modern
            precision in our temperature-controlled cellars.
          </p>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">18</div>
              <div className="stat-label">Months Aged</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">French Oak</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">2019</div>
              <div className="stat-label">Vintage</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Tasting Notes */}
      <section
        className="section"
        ref={el => sectionsRef.current[3] = el}
      >
        <div className="section-content">
          <h2>Tasting Notes</h2>
          <p>
            <span className="accent">Nose:</span> Rich aromas of dark cherry, blackcurrant,
            and subtle hints of vanilla and tobacco from oak aging.
          </p>
          <p>
            <span className="accent">Palate:</span> Full-bodied with elegant tannins,
            notes of plum, dark chocolate, and a whisper of cedar.
          </p>
          <p>
            <span className="accent">Finish:</span> Long and refined, with lingering
            notes of spice and a silky smooth texture.
          </p>
        </div>
      </section>

      {/* Section 5: Awards */}
      <section
        className="section"
        ref={el => sectionsRef.current[4] = el}
      >
        <div className="section-content">
          <h2>Accolades</h2>
          <p>
            Recognized by the world's most prestigious wine critics and
            competitions, our 2019 vintage has earned its place among the elite.
          </p>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">95</div>
              <div className="stat-label">Wine Spectator</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">Gold</div>
              <div className="stat-label">Decanter</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">★★★★★</div>
              <div className="stat-label">Critics Choice</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: CTA */}
      <section
        className="section"
        ref={el => sectionsRef.current[5] = el}
      >
        <div className="section-content" style={{ textAlign: 'center' }}>
          <h2>Experience Excellence</h2>
          <p>
            Discover the perfect balance of tradition and innovation.
            Each bottle is a journey through time and taste.
          </p>
          <button className="cta-button">Explore Collection</button>
        </div>
      </section>
    </div>
  );
}
