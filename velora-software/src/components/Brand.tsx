import type { SVGProps } from "react";

/**
 * The Velora mark: two leaves opening into a "V" around a single bud.
 * A business in bloom, and someone being looked after. Same artwork as public/favicon.svg.
 */
export function LogoMark({ title, ...props }: SVGProps<SVGSVGElement> & { title?: string }) {
    return (
        <svg
            viewBox="0 0 64 64"
            className="brand-mark"
            role={title ? "img" : undefined}
            aria-hidden={title ? undefined : true}
            focusable="false"
            {...props}
        >
            {title && <title>{title}</title>}
            <rect width="64" height="64" rx="16" fill="#1a6533" />
            <path d="M32 50C21 45 14.5 34 16 15.5 25.5 21 31 32 32 50Z" fill="#f8f7f2" />
            <path d="M32 50C43 45 49.5 34 48 15.5 38.5 21 33 32 32 50Z" fill="#9bcbab" />
            <circle cx="32" cy="16" r="4" fill="#f8f7f2" />
        </svg>
    );
}

/** Mark plus the "velora." wordmark. Drop it inside whatever link or heading carries the logo class. */
export function Logo() {
    return (
        <>
            <LogoMark />
            velora<span>.</span>
        </>
    );
}

/**
 * A small Maasai shield and spears, as on the Kenyan flag. Used sparingly, as a
 * maker's mark ("made in Kenya"), never as decoration on every card.
 */
export function KenyaShield({ title, ...props }: SVGProps<SVGSVGElement> & { title?: string }) {
    return (
        <svg
            viewBox="0 0 24 32"
            className="ke-shield"
            role={title ? "img" : undefined}
            aria-hidden={title ? undefined : true}
            focusable="false"
            {...props}
        >
            {title && <title>{title}</title>}
            <path d="M3 2.5 21 29.5M21 2.5 3 29.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            <ellipse cx="12" cy="16" rx="6.6" ry="12.4" fill="#141414" />
            <path d="M12 4.2c3 2.6 4.5 6.6 4.5 11.8S15 25.2 12 27.8C9 25.2 7.5 21.2 7.5 16S9 6.8 12 4.2Z" fill="#b8232f" />
            <path d="M12 6.5v6.4M12 19.1v6.4" stroke="#fff" strokeWidth="0.9" strokeLinecap="round" />
            <ellipse cx="12" cy="16" rx="1.5" ry="2.2" fill="#fff" />
        </svg>
    );
}
