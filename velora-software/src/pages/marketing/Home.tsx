import { Link } from "react-router";
import { ArrowRight, Banknote, Cross, Play, Scissors, ShieldCheck, Zap } from "lucide-react";
import { BookingArt, ClientsArt, PhoneBookingArt, SuccessArt } from "../../components/Illustrations";
import { usePublicPageMeta } from "../../lib/usePageMeta";
import { PHOTOS } from "../../lib/photos";
import { LeafSpray } from "../../components/Decor";
import { BrushStroke, Lotus, Razor, SpaProps } from "./art";
import { FinalCta } from "./parts";
import { HeroPhotoCard, TradeGallery } from "../../components/TradePhotos";
import { HOME_FAQ, SEO_BRAND } from "../../lib/seo";

const EXPLORE = [
  { to: "/features", art: BookingArt, title: "Features", text: "Online booking, client records, team schedules and reminders." },
  { to: "/solutions", art: ClientsArt, title: "Solutions", text: "How Velora fits salons, barbershops, spas, clinics and freelancers." },
  { to: "/how-it-works", art: PhoneBookingArt, title: "How it works", text: "Three steps from sign-up to your first online booking." },
  { to: "/about", art: SuccessArt, title: "About", text: "Why we built Velora, and what we promise the businesses that use it." },
];

function Home() {
  usePublicPageMeta("/");

  return (
    <>
      {/* HERO */}
      <section className="hero2">
        <div className="hero2-content">
          <p className="hero2-tag">Velora Bookings · Salon &amp; spa booking in Kenya</p>

          <h1>
            Beautifully
            <br />
            managed.
            <span className="hero2-accent">
              Effortlessly organised.
              <BrushStroke />
            </span>
          </h1>

          <p className="hero2-description">
            Run your beauty business with less effort. Clients book online or on WhatsApp with no
            account needed, reminders go out for you, and payments come in by M-Pesa. You keep
            appointments, services, staff and clients in one calm place.
          </p>

          <div className="hero2-actions">
            <Link to="/register" className="hero2-primary">
              Get started for free <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/how-it-works" className="hero2-secondary">
              <span className="hero2-play" aria-hidden="true">
                <Play size={15} />
              </span>
              See how it works
            </Link>
          </div>

          <ul className="hero2-trust">
            <li>
              <ShieldCheck aria-hidden="true" /> Secure sign-in
            </li>
            <li>
              <Zap aria-hidden="true" /> Set up in minutes
            </li>
            <li>
              <Banknote aria-hidden="true" /> Prices in KES
            </li>
          </ul>
        </div>

        <div className="hero2-visual">
          <div className="hero2-sun" aria-hidden="true" />
          <LeafSpray className="hero2-leaves" />
          <figure className="hero2-device">
            <img
              src={PHOTOS.product}
              alt="The Velora dashboard: today’s bookings, the day’s schedule, latest bookings, setup progress and business performance"
              width={1800}
              height={1013}
              fetchPriority="high"
            />
          </figure>
          {PHOTOS.heroProps ? (
            <img className="hero2-props" src={PHOTOS.heroProps} alt="" />
          ) : PHOTOS.heroCard ? (
            <HeroPhotoCard name={PHOTOS.heroCard} position="35% 40%" />
          ) : (
            <SpaProps />
          )}
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="hero2-strip" aria-label="Who Velora is for">
        <p>
          Made for forward-thinking
          <br />
          beauty businesses
        </p>
        <ul>
          <li><Scissors aria-hidden="true" /> Salons</li>
          <li><Razor /> Barbershops</li>
          <li><Lotus /> Spas</li>
          <li><Cross aria-hidden="true" /> Beauty Clinics</li>
        </ul>
        <Link to="/solutions" className="hero2-learn">
          Learn more <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>

      {/* TRADES: real photos, each a link to its category page */}
      <TradeGallery />

      {/* EXPLORE: each part of the site has its own page */}
      <section className="features-section explore-section">
        <div className="section-heading">
          <span className="section-eyebrow">THE VELORA EXPERIENCE</span>
          <h2>
            Everything your business needs.
            <br />
            <span>All in one place.</span>
          </h2>
          <p>Less time chasing bookings. More time with the people in your chair.</p>
        </div>

        <div className="features-grid">
          {EXPLORE.map(({ to, art: Art, title, text }) => (
            <Link to={to} className="feature-card explore-card" key={to}>
              <Art className="explore-art" />
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="explore-more">
                Explore {title.toLowerCase()} <ArrowRight size={16} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* COMMON QUESTIONS: the same list Google reads as an FAQ (seo.ts) */}
      <section className="features-section home-faq" aria-labelledby="home-faq-title">
        <div className="section-heading">
          <span className="section-eyebrow">GOOD TO KNOW</span>
          <h2 id="home-faq-title">
            Questions about
            <br />
            <span>{SEO_BRAND.name}.</span>
          </h2>
          <p>
            Online booking and appointment software for salons, barbershops, spas and beauty
            professionals in Nairobi and across Kenya.
          </p>
        </div>
        <dl className="home-faq-list">
          {HOME_FAQ.map(({ q, a }) => (
            <div key={q}>
              <dt>{q}</dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <FinalCta />
    </>
  );
}

export default Home;
