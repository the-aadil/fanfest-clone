export default function Timeline() {
  return (
    <section id="timeline">
      <p className="section-tag">Key Dates</p>
      <h2 className="section-title">Application Timeline</h2>
      <div className="timeline-list">
        <div className="tl-item">
          <div className="tl-dot">1</div>
          <div className="tl-content">
            <div className="tl-date">May 15 – Jun 30, 2026</div>
            <h4>Applications Open</h4>
            <p>Submit your creator application form with your details and profile links.</p>
          </div>
        </div>
        <div className="tl-item">
          <div className="tl-dot">2</div>
          <div className="tl-content">
            <div className="tl-date">July 1 – July 15, 2026</div>
            <h4>Review &amp; Selection</h4>
            <p>Our team reviews all submissions. Shortlisted creators are contacted directly.</p>
          </div>
        </div>
        <div className="tl-item">
          <div className="tl-dot">3</div>
          <div className="tl-content">
            <div className="tl-date">July 20, 2026</div>
            <h4>Confirmation &amp; Onboarding</h4>
            <p>Selected creators receive official confirmation, event details, and onboarding kit.</p>
          </div>
        </div>
        <div className="tl-item">
          <div className="tl-dot">4</div>
          <div className="tl-content">
            <div className="tl-date">August 14–16, 2026</div>
            <h4>FanFest 2026 — LIVE</h4>
            <p>Three days of content, connection, and unforgettable fan experiences.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
