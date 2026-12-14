import type { ReactNode } from "react";
import { VELORA_SOCIALS } from "../lib/seo";

/** Simple brand marks, drawn in currentColor. Lucide no longer ships brand logos. */
const ICONS: Record<string, ReactNode> = {
    instagram: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
        </svg>
    ),
    facebook: (
        <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" />
        </svg>
    ),
    tiktok: (
        <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v2.7c-1.4.1-2.7-.3-3.9-1v6.1c0 3.8-3.3 6.2-6.6 5.2-2.6-.8-4-3.5-3.2-6.2.7-2.2 2.9-3.6 5.3-3.3v2.8c-.4-.1-.8-.2-1.2-.1-1.2.2-2 1.4-1.7 2.6.3 1.2 1.5 1.9 2.7 1.5.9-.3 1.4-1.1 1.4-2.1V3h3.3Z" />
        </svg>
    ),
};

/** Velora's own social profiles as small icon links (footer, help page). The list lives in seo.ts. */
export function VeloraSocialLinks({ className = "velora-socials" }: { className?: string }) {
    if (!VELORA_SOCIALS.length) return null;
    return (
        <ul className={className} aria-label="Velora Bookings on social media">
            {VELORA_SOCIALS.map((s) => (
                <li key={s.url}>
                    <a href={s.url} target="_blank" rel="me noopener noreferrer" title={`${s.label}: ${s.handle}`}>
                        <span className="velora-social-icon" aria-hidden="true">
                            {ICONS[s.key] ?? <span>{s.label.charAt(0)}</span>}
                        </span>
                        <span className="velora-social-text">
                            <small>{s.label}</small>
                            <strong>{s.handle}</strong>
                        </span>
                    </a>
                </li>
            ))}
        </ul>
    );
}
