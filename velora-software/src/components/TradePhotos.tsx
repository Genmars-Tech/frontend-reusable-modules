import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { trade, type TradePhoto } from "../lib/photos";
import "../styles/trade-photos.css";

/**
 * Photos of Kenyan beauty trades (public/images/trades, see CREDITS.md):
 * a photo card for the home hero, a gallery of trades that links to each
 * category page, and a soft photo backdrop for the sign-in panels.
 */

/** Framed photo that leans on the corner of the dashboard screenshot in the home hero. */
export function HeroPhotoCard({ name, position = "50% 50%" }: { name: TradePhoto; position?: string }) {
    return (
        <figure className="tp-hero-card" aria-hidden="true">
            <img src={trade(name)} alt="" width={480} height={600} style={{ objectPosition: position }} />
        </figure>
    );
}

const GALLERY: { to: string; label: string; photo: TradePhoto; position: string; alt: string }[] = [
    { to: "/barber", label: "Kinyozi & barbers", photo: "barber-kinyozi", position: "82% 50%", alt: "A barber giving a client a cut in a small, hand-painted barbershop" },
    { to: "/salon", label: "Hair salons", photo: "salon-shop", position: "50% 45%", alt: "Two clients reading magazines while stylists work on their hair in a busy salon" },
    { to: "/braids", label: "Braids & locs", photo: "braids-cornrows", position: "55% 70%", alt: "Close-up of hands braiding neat cornrows" },
    { to: "/makeup", label: "Makeup artists", photo: "salon-team", position: "45% 40%", alt: "A makeup artist and stylists getting a client ready" },
    { to: "/tattoo", label: "Tattoo & piercing", photo: "tattoo-studio", position: "50% 50%", alt: "A tattoo artist at work under a lamp in a brick-walled studio" },
    { to: "/spa", label: "Spas & massage", photo: "massage", position: "50% 55%", alt: "A therapist giving a leg massage in a calm treatment room" },
];

/** Home page: every trade Velora is built for, each a link to its own page. */
export function TradeGallery() {
    return (
        <section className="tp-gallery" aria-labelledby="tp-gallery-title">
            <div className="section-heading">
                <span className="section-eyebrow">FROM THE KINYOZI TO THE TATTOO STUDIO</span>
                <h2 id="tp-gallery-title">
                    Made for every chair,
                    <br />
                    <span>couch and station.</span>
                </h2>
                <p>Pick your trade to see how Velora fits the way you already work.</p>
            </div>
            <ul className="tp-grid">
                {GALLERY.map((g) => (
                    <li key={g.to}>
                        <Link to={g.to} className="tp-tile">
                            <img src={trade(g.photo)} alt={g.alt} loading="lazy" width={480} height={600} style={{ objectPosition: g.position }} />
                            <span className="tp-label">
                                {g.label} <ArrowRight size={15} aria-hidden="true" />
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}

/** A dim, green-washed photo behind the sign-in and sign-up brand panels. */
export function AuthBackdrop({ name, position = "50% 50%" }: { name: TradePhoto; position?: string }) {
    return (
        <div className="tp-auth-photo" aria-hidden="true">
            <img src={trade(name)} alt="" style={{ objectPosition: position }} />
        </div>
    );
}
