import {
    Droplets,
    Eye,
    Footprints,
    Flower2,
    HandHeart,
    Paintbrush,
    Palette,
    ScanFace,
    Scissors,
    Sparkles,
    WandSparkles,
    type LucideIcon,
} from "lucide-react";

import type { ArtTheme } from "./artTheme";
import { trade, type TradePhoto } from "./photos";

/**
 * Hero photo on the public booking page, by business type. Credited in
 * public/images/CREDITS.md. The calm spa photo is the fallback for beauty
 * professionals, as in the design mockup.
 */
const photo = (name: string, position: string) => ({
    src: `/images/booking/hero-${name}.webp`,
    /** Phone version: same photo, cropped closer where the wide one has busy edges. */
    phone: `/images/booking/hero-${name}-phone.webp`,
    position,
});

/** A trade photo: portrait already, so the phone gets the same file. */
const tradeHero = (name: TradePhoto, position: string) => ({ src: trade(name), phone: trade(name), position });

const HERO: Record<ArtTheme, { src: string; phone: string; position: string }> = {
    spa: tradeHero("massage", "50% 60%"),
    salon: tradeHero("salon-shop", "50% 40%"),
    beauty: photo("spa", "60% 40%"),
    clinic: photo("clinic", "50% 40%"),
    barber: tradeHero("barber-classic", "50% 55%"),
    // Trades beyond beauty: someone booking on their phone, which fits any of them.
    general: {
        src: "/images/marketing/features-online-booking.webp",
        phone: "/images/marketing/features-online-booking.webp",
        position: "50% 35%",
    },
};

/** Closer matches for the trade the owner picked at sign-up (businessTypes.ts ids). */
const HERO_BY_TYPE: Record<string, { src: string; phone: string; position: string }> = {
    barber: HERO.barber,
    salon: HERO.salon,
    braids: tradeHero("braids-cornrows", "50% 65%"),
    makeup: tradeHero("salon-team", "50% 35%"),
    spa: HERO.spa,
    massage: HERO.spa,
    tattoo: tradeHero("tattoo-studio", "50% 45%"),
};

export function heroPhotoFor(theme: ArtTheme, type?: string | null) {
    return (type && HERO_BY_TYPE[type]) || HERO[theme];
}

export type ServiceTone = "sage" | "blush" | "gold";

/** Keywords in a service name -> its icon and tint. First match wins, so the order matters. */
const LOOKS: [RegExp, LucideIcon, ServiceTone][] = [
    [/pedicure|foot|feet/, Footprints, "sage"],
    [/nail|manicure|gel|acrylic|polish/, Paintbrush, "blush"],
    [/haircut|hair cut|trim|fade|barber|shave|beard|cut/, Scissors, "sage"],
    [/treatment|wash|relax|steam|condition|scalp|keratin|colou?r|dye/, Droplets, "sage"],
    [/hair|styl|blow|braid|cornrow|locs|weave|wig|plait|twist|silk press/, WandSparkles, "sage"],
    [/facial|face|skin|peel|derma|acne|glow/, ScanFace, "gold"],
    [/massage|spa|body|scrub|stone|aroma/, HandHeart, "gold"],
    [/make-?up|beat|bridal/, Palette, "blush"],
    [/brow|lash|thread/, Eye, "blush"],
    [/wax|sugar/, Flower2, "gold"],
];

export function serviceLook(name: string): { icon: LucideIcon; tone: ServiceTone } {
    const lower = name.toLowerCase();
    const hit = LOOKS.find(([re]) => re.test(lower));
    return hit ? { icon: hit[1], tone: hit[2] } : { icon: Sparkles, tone: "sage" };
}

/** What the booking pages' top bar and footer need to know about a business. */
export interface ShellBusiness {
    name: string;
    slug: string;
    logo?: string | null;
    category?: string | null;
    /** The trade picked at sign-up ("tattoo", "braids" ...), for a closer hero photo. */
    type?: string | null;
    whatsappNumber?: string;
    email?: string;
}

export function contactLinks(business: ShellBusiness) {
    const whatsapp = business.whatsappNumber ? `https://wa.me/${business.whatsappNumber.replace(/\D/g, "")}` : "";
    return { whatsapp, contact: whatsapp || (business.email ? `mailto:${business.email}` : "") };
}
