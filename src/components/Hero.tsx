export default function Hero() {
  return (
    <section className="hero" id="home">
      <p className="hero-eyebrow">🎬 Open Applications — Limited Spots</p>
      <h1 className="hero-title">CREATE.<br/><span>CONNECT.</span><br/>DOMINATE.</h1>
      <p className="hero-sub">FanFest 2026 is calling on creators like you to be part of the biggest fan-powered event of the year. Share your world, grow your audience, and make history.</p>
      <div className="hero-btns">
        <a href="#apply" className="btn-primary">Apply as a Creator</a>
        <a href="#about" className="btn-ghost">Learn More</a>
      </div>
      <div className="hero-date-bar">
        <div className="date-item"><div className="val">AUG 14–16</div><div className="lbl">Event Dates</div></div>
        <div className="date-item"><div className="val">2026</div><div className="lbl">Edition</div></div>
        <div className="date-item"><div className="val">50K+</div><div className="lbl">Expected Fans</div></div>
        <div className="date-item"><div className="val">200+</div><div className="lbl">Creator Spots</div></div>
      </div>
    </section>
  );
}
