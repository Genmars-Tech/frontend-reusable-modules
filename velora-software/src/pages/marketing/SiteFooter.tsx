import { Link } from "react-router";
import { KenyaShield, Logo } from "../../components/Brand";
import { VeloraSocialLinks } from "../../components/SocialLinks";
import { NAV_PAGES } from "./content";
import { APP_VERSION } from "../../lib/version";

/** Each trade's own page, named the way owners search for it. */
const FOOTER_TOPICS: [string, string][] = [
    ["/salon", "Salon booking software"],
    ["/barber", "Barbershop booking app"],
    ["/spa", "Spa booking software"],
    ["/nails", "Nail bar booking app"],
    ["/clinic", "Beauty clinic appointments"],
    ["/braids", "Braiders"],
    ["/lashes", "Lash artists"],
    ["/makeup", "Makeup artists"],
    ["/tattoo", "Tattoo studios"],
];

function SiteFooter() {
    return (
        <footer className="velora-footer ke-flag-edge">
            <Link to="/" className="velora-logo" aria-label="Velora home">
                <Logo />
            </Link>
            <p>
                Velora Bookings: online booking and appointment software for salons, barbershops, spas and beauty
                professionals in Kenya. Clients book on WhatsApp or the web, no account needed, and pay by M-Pesa.
            </p>
            <VeloraSocialLinks className="velora-socials velora-footer-socials" />
            <nav aria-label="Footer">
                {NAV_PAGES.map((page) => (
                    <Link key={page.to} to={page.to}>
                        {page.label}
                    </Link>
                ))}
                <Link to="/login">Log in</Link>
                <Link to="/register">Get started</Link>
            </nav>
            <nav aria-label="Booking software by business" className="velora-footer-topics">
                {FOOTER_TOPICS.map(([to, label]) => (
                    <Link key={to} to={to}>
                        {label}
                    </Link>
                ))}
            </nav>
            <p className="ke-made">
                <KenyaShield />
                <span>Made in Nairobi, Kenya</span>
            </p>
            <small>
                © {new Date().getFullYear()} Velora Bookings, made in Kenya by Genmars Tech. All rights reserved. · <Link to="/terms">Terms</Link> ·{" "}
                <Link to="/privacy">Privacy</Link> ·{" "}
                <Link to="/whats-new" title="What’s new in Velora">
                    Version {APP_VERSION}
                </Link>
            </small>
        </footer>
    );
}

export default SiteFooter;
