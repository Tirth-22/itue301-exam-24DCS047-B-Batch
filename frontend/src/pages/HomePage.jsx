import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const CARE_BENEFITS = [
  {
    number: '01',
    title: 'Choose your specialist',
    description: 'Browse clinic doctors and compare consultation fees before you book.'
  },
  {
    number: '02',
    title: 'Pick a time that fits',
    description: 'Select from clear appointment slots and avoid double-booked visits.'
  },
  {
    number: '03',
    title: 'Keep every visit close',
    description: 'Track appointments and manage bookings from your own patient account.'
  }
];

function HomePage() {
  const { user } = useAuth();
  const bookingPath = user ? '/book' : '/login';

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <span className="hero-kicker"><span className="hero-kicker-dot" /> CARE THAT FITS YOUR DAY</span>
          <h1>Good health starts with a <span>better appointment.</span></h1>
          <p>Find a specialist, choose a time that works for you, and keep your clinic visits organized in one simple place.</p>
          <div className="hero-actions">
            <Link className="button button-primary hero-button" to={bookingPath}>
              Book an appointment <span aria-hidden="true">→</span>
            </Link>
            {!user && <Link className="hero-secondary-link" to="/login">Patient sign in</Link>}
          </div>
          <div className="hero-trust"><span className="trust-check">✓</span> Simple booking <span className="trust-divider">·</span> Clear fees <span className="trust-divider">·</span> Care on your schedule</div>
        </div>
        <div className="hero-art" aria-label="MediSlot clinic visit illustration">
          <div className="art-glow" />
          <div className="art-sun" />
          <div className="art-window"><span /><span /><span /><span /></div>
          <div className="art-plant"><i /><i /><i /><b /></div>
          <div className="art-calendar">
            <div className="calendar-top"><span>YOUR CARE</span><span className="calendar-dots">•••</span></div>
            <div className="calendar-heading">Upcoming visit</div>
            <div className="calendar-visit">
              <span className="doctor-avatar">✳</span>
              <span><strong>Specialist appointment</strong><small>Choose a time that works</small></span>
            </div>
            <div className="calendar-slots"><span>09:00</span><span className="slot-selected">10:30</span><span>11:00</span></div>
          </div>
          <div className="art-note"><span className="note-icon">✓</span><span><strong>All set</strong><small>Your visit, made simple</small></span></div>
          <div className="art-floor" />
        </div>
      </section>

      <section className="home-benefits">
        <div className="benefit-heading">
          <p className="eyebrow">A calmer way to get care</p>
          <h2>From finding a doctor to your next visit.</h2>
        </div>
        <div className="benefit-grid">
          {CARE_BENEFITS.map((benefit) => (
            <article className="benefit-card" key={benefit.number}>
              <span className="benefit-number">{benefit.number}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-cta">
        <div><p className="eyebrow">Your next step</p><h2>Make time for your health.</h2></div>
        <Link className="button button-primary" to={bookingPath}>Get started <span aria-hidden="true">→</span></Link>
      </section>
      <footer className="home-footer"><Link className="brand" to="/"><span className="brand-mark">M</span><span>MediSlot</span></Link><span>Thoughtful care, made easier.</span></footer>
    </div>
  );
}

export default HomePage;
