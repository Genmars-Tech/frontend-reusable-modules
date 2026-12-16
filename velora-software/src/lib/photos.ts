/**
 * Photography slots. Every photo must be original or carry a licence that allows
 * commercial use (nappy.co, Unsplash, Pexels), be saved in /public/images as an
 * optimised WebP, and be credited in public/images/CREDITS.md.
 *
 * A slot left as null shows Velora's own illustration instead, so nothing looks broken.
 */
/**
 * Photos of real Kenyan and African beauty trades, supplied by Velora's owner
 * (see CREDITS.md). Each is in /public/images/trades as `<name>.webp` (portrait,
 * up to 1280px) and `<name>-sm.webp` (480px square, for thumbnails).
 */
export const TRADE_PHOTOS = [
    "salon-shop",
    "salon-team",
    "salon-local",
    "barber-kinyozi",
    "barber-classic",
    "braids-cornrows",
    "locs-retwist",
    "tattoo-studio",
    "tattoo-session",
    "piercing",
    "piercing-tools",
    "massage",
    "makeup-brush",
    "wigs-shop",
    "hair-shop",
    "hair-comb",
] as const;

export type TradePhoto = (typeof TRADE_PHOTOS)[number];

/** Path of a trade photo; `small` gives the 480px square thumbnail. */
export const trade = (name: TradePhoto, small = false) => `/images/trades/${name}${small ? "-sm" : ""}.webp`;

export const PHOTOS = {
    /** Dashboard promo card: a calm spa or salon portrait, portrait crop (about 3:4). */
    dashboardPromo: trade("salon-local") as string | null,
    /** Marketing hero props beside the product screenshot (plant, towel, bottle), transparent or cream background. */
    heroProps: null as string | null,
    /** Framed trade photo leaning on the screenshot in the home hero (used when heroProps is null). */
    heroCard: "locs-retwist" as TradePhoto | null,
    /** Screenshot of the real dashboard (demo data), shown in the home page hero. */
    product: "/images/product/dashboard-overview.webp",
    /** Service thumbnails on the dashboard, by slot name (see SERVICE_KEYWORDS). */
    services: {
        "hair-styling": trade("hair-comb", true),
        facial: "/images/services/facial.webp",
        haircut: trade("barber-kinyozi", true),
        nails: "/images/services/nails.webp",
        braids: trade("braids-cornrows", true),
        locs: trade("locs-retwist", true),
        wigs: trade("wigs-shop", true),
        barbering: trade("barber-classic", true),
        massage: trade("massage", true),
        makeup: trade("makeup-brush", true),
        tattoo: trade("tattoo-session", true),
        piercing: trade("piercing", true),
    } as Record<string, string>,
    /** Solutions page, one per business type. A missing one falls back to an illustration. */
    solutions: {
        "beauty-salons": trade("salon-shop"),
        barbershops: trade("barber-kinyozi"),
        "spas-and-wellness": trade("massage"),
        "beauty-clinics": "/images/marketing/solutions-clinics.webp",
        "independent-professionals": trade("tattoo-studio"),
    } as Record<string, string | null>,
    /** Features page, one per feature section (by slug). */
    features: {
        "online-booking": "/images/marketing/features-online-booking.webp",
        "client-records": trade("salon-local"),
        "team-and-schedule": trade("salon-team"),
        "reminders-and-insights": "/images/marketing/features-reminders-insights.webp",
    } as Record<string, string | null>,
    aboutStudio: trade("hair-shop") as string | null,
};

/** Keywords in a service name -> the photo slot that suits it. */
const SERVICE_KEYWORDS: [RegExp, string][] = [
    [/hair ?styl|blow|wash|treatment/, "hair-styling"],
    [/facial|skin|peel/, "facial"],
    [/haircut|trim|cut/, "haircut"],
    [/nail|manicure|pedicure|gel/, "nails"],
    [/locs|retwist|dread/, "locs"],
    [/braid|cornrow|knotless|twist/, "braids"],
    [/wig|weave|frontal|closure|install/, "wigs"],
    [/tattoo|\bink\b|flash/, "tattoo"],
    [/pierc/, "piercing"],
    [/barber|shave|fade|beard/, "barbering"],
    [/massage|spa/, "massage"],
    [/make-?up|brow|lash/, "makeup"],
];

export function servicePhoto(name: string): string | null {
    const lower = name.toLowerCase();
    const slot = SERVICE_KEYWORDS.find(([re]) => re.test(lower))?.[1];
    return slot ? PHOTOS.services[slot] || null : null;
}
