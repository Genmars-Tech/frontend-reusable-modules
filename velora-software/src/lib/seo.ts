/**
 * How Velora shows up in search results and link previews.
 *
 * Many products online are called "Velora", so in search we are always "Velora Bookings"
 * (also known as "Bookings by Velora"). The logo and wordmark in the app stay "velora.".
 *
 * Kept free of imports: vite.config.ts reads it to write each public page's <head>
 * (title, description, canonical link, social previews) into the built HTML, and to
 * build sitemap.xml, so search engines and WhatsApp previews see the right text
 * without running JavaScript. The pages read the same entries, so the two never drift.
 */

/**
 * Velora's own social profiles. They show in the site footer and on /help, and Google reads
 * them (sameAs) to tie the profiles to getvelora.co.ke. To add one, add a line here: the key
 * picks the icon (instagram, facebook, tiktok, x, linkedin, youtube).
 */
export const VELORA_SOCIALS: { key: string; label: string; handle: string; url: string }[] = [
    { key: "instagram", label: "Instagram", handle: "@velora_bookings", url: "https://www.instagram.com/velora_bookings/" },
    { key: "facebook", label: "Facebook", handle: "Velora Bookings", url: "https://www.facebook.com/velorabookings/" },
    { key: "tiktok", label: "TikTok", handle: "@velora.bookings", url: "https://www.tiktok.com/@velora.bookings" },
];

export const SEO_BRAND = {
    /** The name in every title, link preview and Google's site name. */
    name: "Velora Bookings",
    /** Other names people search for us by. Google reads these from the structured data. */
    alternateNames: [
        "Bookings by Velora",
        "Velora Booking",
        "Velora Bookings Kenya",
        "Velora booking software",
        "getvelora",
        "Velora",
    ],
    /** Title of the home page, and of any page that does not set its own. */
    homeTitle: "Velora Bookings · Salon & beauty booking software in Kenya",
    description:
        "Velora Bookings is salon and spa booking software for Kenya. Clients book on WhatsApp or your own link with no account needed, get reminders and pay by M-Pesa.",
    parentCompany: "Genmars Tech",
    parentCompanyUrl: "https://genmars.co.ke",
    /** Customer support line, also on /help (support.ts). */
    supportPhone: "+254795980484",
    slogan: "Beautifully managed. Effortlessly organised.",
    /**
     * Velora's own profiles elsewhere (from VELORA_SOCIALS above). Google joins these to the site,
     * which is what tells our "Velora Bookings" apart from other products called Velora.
     */
    sameAs: VELORA_SOCIALS.map((s) => s.url),
    /** What the product is about, in the words people search with. Read by Google from the structured data. */
    keywords: [
        "salon booking software Kenya",
        "online booking app for salons in Nairobi",
        "barbershop booking app Kenya",
        "spa booking software Kenya",
        "nail salon appointment app",
        "beauty appointment booking system",
        "appointment scheduling software Kenya",
        "M-Pesa booking payments",
        "WhatsApp appointment reminders",
        "book appointments on WhatsApp",
        "booking without an account",
        "kinyozi booking app",
    ],
} as const;

/** What the software does, for Google's SoftwareApplication entry. Only promises the product keeps today. */
export const FEATURE_LIST = [
    "Online booking page with your own link",
    "Appointment calendar for the whole team",
    "Client records and visit history",
    "Staff schedules, opening hours and time off",
    "M-Pesa payments and deposits",
    "Booking confirmations and WhatsApp appointment reminders",
    "Clients book on WhatsApp or the web with no account or app to download",
    "Booking by Telegram",
    "Revenue and booking reports in KES",
];

/**
 * Common questions about Velora Bookings, shown on the home page and given to Google as an
 * FAQPage. Plain answers, in the words salon and barbershop owners in Kenya search with.
 */
export const HOME_FAQ: { q: string; a: string }[] = [
    {
        q: "What is Velora Bookings?",
        a: "Velora Bookings is online booking and appointment software for salons, barbershops, spas, nail techs, makeup artists and other beauty businesses in Kenya. Clients book from your own link, you see every appointment in one calendar, and you get paid by M-Pesa.",
    },
    {
        q: "Is Velora Bookings the same as other apps called Velora?",
        a: "No. Velora Bookings at getvelora.co.ke is a separate product, made in Kenya by Genmars Tech for Kenyan businesses. It is not connected to other apps or websites that use the name Velora.",
    },
    {
        q: "Can clients book on WhatsApp without creating an account?",
        a: "Yes. Clients can book straight from WhatsApp, or tap your booking link, choose a service and a time, and confirm with their name, phone number and email. There is no account to create and no app to download.",
    },
    {
        q: "Can my clients pay with M-Pesa?",
        a: "Yes. Prices are in Kenyan shillings, and you can take deposits or full payment by M-Pesa when a client books. Your own Velora plan is paid by M-Pesa too, with no card needed.",
    },
    {
        q: "Does Velora send appointment reminders on WhatsApp?",
        a: "Yes. Velora sends booking confirmations and appointment reminders for you, including on WhatsApp, so fewer clients forget their appointment.",
    },
    {
        q: "Which businesses is it for?",
        a: "Hair and beauty salons, barbershops and kinyozis, spas and wellness centres, beauty and skin clinics, nail bars, lash and brow artists, braiders, makeup artists and tattoo studios, from Nairobi and Mombasa to Kisumu, Nakuru and Eldoret.",
    },
    {
        q: "Do I need a website to take online bookings?",
        a: "No. Velora gives your business its own booking page at getvelora.co.ke, ready to share in your Instagram or TikTok bio, on WhatsApp and on your Google Business Profile.",
    },
    {
        q: "How much does Velora Bookings cost?",
        a: "Plans start at KES 400 a month, paid by M-Pesa, with no contract. New owners get their first month of Standard or Premium for KES 350.",
    },
];

/** Google's FAQPage entry for the home page, from HOME_FAQ. */
export function faqJsonLd(siteUrl: string): object {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: HOME_FAQ.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
        })),
    };
}

/** Monthly plan prices in KES, for the structured data. Keep in step with FALLBACK_PLANS in plans.ts. */
export const PLAN_PRICES_KES = [400, 750, 1000];

export type PageSeo = {
    /** Goes before " · Velora Bookings". Lead with the words people search for. */
    title: string;
    /** 120 to 160 characters reads best in Google. */
    description: string;
};

/** Every public page that should be found in search, by path. Sitemap order follows this. */
export const PAGE_SEO: Record<string, PageSeo> = {
    "/": { title: "", description: SEO_BRAND.description },
    "/features": {
        title: "Features: WhatsApp booking, reminders & M-Pesa",
        description:
            "Clients book online or on WhatsApp with no account needed. Reminders, M-Pesa payments, client records and team schedules for salons and barbershops in Kenya.",
    },
    "/solutions": {
        title: "Salon, barber, spa & clinic booking software in Kenya",
        description:
            "Appointment software for beauty salons, barbershops, spas, nail bars and beauty clinics in Nairobi and across Kenya, from one chair to a full team.",
    },
    "/how-it-works": {
        title: "How it works: set up online booking in minutes",
        description:
            "Create your Velora Bookings account, add your services, team and opening hours, then share your booking link. Clients book themselves in minutes.",
    },
    "/pricing": {
        title: "Pricing from KES 400 a month, paid by M-Pesa",
        description:
            "Velora Bookings plans start at KES 400 a month, paid by M-Pesa. New owners get their first month of Standard or Premium for KES 350. No contracts.",
    },
    "/about": {
        title: "About Velora Bookings, made in Kenya",
        description:
            "Velora Bookings (getvelora.co.ke) is booking software made in Nairobi by Genmars Tech for salons, spas, barbershops and beauty professionals in Kenya.",
    },
    "/whats-new": {
        title: "What’s new",
        description:
            "Every Velora Bookings update for salons, spas, barbershops and beauty professionals, newest first.",
    },
    "/help": {
        title: "Get help: tutorials and support",
        description:
            "Watch the Velora Bookings video tutorial, follow step-by-step guides, or call and WhatsApp our team on 0795 980 484 for help with your booking page.",
    },
    "/salon": {
        title: "Salon booking software in Kenya",
        description:
            "Let clients book a wash, a silk press or a full colour online at times your stylists are really free. Velora Bookings for hair and beauty salons in Kenya.",
    },
    "/barber": {
        title: "Barbershop booking app for kinyozis in Kenya",
        description:
            "Regulars book their cut ahead and walk-ins fill the gaps. Velora Bookings gives every barber their own chair and calendar. Made for barbershops in Kenya.",
    },
    "/spa": {
        title: "Spa booking software in Kenya",
        description:
            "Guests choose a massage, a facial or a full ritual with a free therapist. Velora Bookings keeps longer treatments on time for spas and wellness centres in Kenya.",
    },
    "/clinic": {
        title: "Beauty clinic appointment software in Kenya",
        description:
            "Consultations and treatments booked online, each with the time it really takes. Velora Bookings for beauty, skin and aesthetics clinics in Kenya.",
    },
    "/nails": {
        title: "Booking app for nail techs and nail bars in Kenya",
        description:
            "Clients pick a gel set, acrylics or a pedicure and a time you are free, straight from your link. Velora Bookings for nail techs and nail bars in Kenya.",
    },
    "/makeup": {
        title: "Booking app for makeup artists in Kenya",
        description:
            "Clients book a trial, an event look or a bridal session from your own link, and you never double-book a Saturday. Velora Bookings for makeup artists in Kenya.",
    },
    "/lashes": {
        title: "Booking app for lash and brow artists in Kenya",
        description:
            "Clients book a classic set, a volume set or their refill from your link and know when the next one is due. Velora Bookings for lash artists in Kenya.",
    },
    "/braids": {
        title: "Booking app for braiders and hair stylists in Kenya",
        description:
            "Knotless, cornrows or locs: clients book the style and the time it really takes, so long sets never clash. Velora Bookings for braiders in Kenya.",
    },
    "/tattoo": {
        title: "Booking app for tattoo artists in Kenya",
        description:
            "Clients book a consultation, a small piece or a long session straight from your link. Velora Bookings for tattoo artists and studios in Kenya.",
    },
    "/pro": {
        title: "Booking app for beauty professionals in Kenya",
        description:
            "A booking page of your own, a calendar that respects your hours and a clear view of your week. Velora Bookings for independent beauty pros in Kenya.",
    },
    "/register": {
        title: "Create your business account",
        description:
            "Sign up for Velora Bookings and get your salon, spa or barbershop's own booking link in minutes. Plans from KES 400 a month, paid by M-Pesa.",
    },
    "/login": {
        title: "Log in",
        description: "Log in to Velora Bookings to see today's appointments, your team's schedule and your bookings.",
    },
    "/terms": {
        title: "Terms of Service",
        description: "The terms for using Velora Bookings, the bookings and appointments platform by Genmars Tech.",
    },
    "/privacy": {
        title: "Privacy Policy",
        description: "How Velora Bookings collects, uses and protects personal information.",
    },
};

/** "Features · Velora Bookings". An empty or missing title gives the home page title. */
export function seoTitle(title?: string): string {
    return title ? `${title} · ${SEO_BRAND.name}` : SEO_BRAND.homeTitle;
}

/**
 * Structured data for Google (JSON-LD), on every page. It tells Google the site's name is
 * "Velora Bookings" (with the other names we go by), who makes it, and what it costs.
 */
export function siteJsonLd(siteUrl: string, prices: number[] = PLAN_PRICES_KES): object {
    const logo = `${siteUrl}/icon-512.png`;
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": `${siteUrl}/#website`,
                url: `${siteUrl}/`,
                name: SEO_BRAND.name,
                alternateName: SEO_BRAND.alternateNames,
                description: SEO_BRAND.description,
                inLanguage: "en-KE",
                publisher: { "@id": `${siteUrl}/#organization` },
            },
            {
                "@type": "Organization",
                "@id": `${siteUrl}/#organization`,
                name: SEO_BRAND.name,
                alternateName: SEO_BRAND.alternateNames,
                url: `${siteUrl}/`,
                logo: { "@type": "ImageObject", url: logo, width: 512, height: 512 },
                description: SEO_BRAND.description,
                slogan: SEO_BRAND.slogan,
                address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
                areaServed: { "@type": "Country", name: "Kenya" },
                knowsAbout: SEO_BRAND.keywords,
                contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "customer support",
                    telephone: SEO_BRAND.supportPhone,
                    areaServed: "KE",
                    availableLanguage: ["English", "Swahili"],
                },
                ...(SEO_BRAND.sameAs.length ? { sameAs: SEO_BRAND.sameAs } : {}),
                parentOrganization: { "@type": "Organization", name: SEO_BRAND.parentCompany, url: SEO_BRAND.parentCompanyUrl },
            },
            {
                "@type": "SoftwareApplication",
                "@id": `${siteUrl}/#software`,
                name: SEO_BRAND.name,
                alternateName: SEO_BRAND.alternateNames,
                url: `${siteUrl}/`,
                image: `${siteUrl}/og-image.png`,
                description: SEO_BRAND.description,
                applicationCategory: "BusinessApplication",
                applicationSubCategory: "Appointment booking software",
                operatingSystem: "Web, Android, iOS",
                featureList: FEATURE_LIST,
                keywords: SEO_BRAND.keywords.join(", "),
                inLanguage: "en-KE",
                countriesSupported: "KE",
                areaServed: { "@type": "Country", name: "Kenya" },
                audience: {
                    "@type": "BusinessAudience",
                    audienceType: "Salons, barbershops, spas, nail bars, beauty clinics and beauty professionals in Kenya",
                },
                offers: {
                    "@type": "AggregateOffer",
                    priceCurrency: "KES",
                    lowPrice: Math.min(...prices),
                    highPrice: Math.max(...prices),
                    offerCount: prices.length,
                    url: `${siteUrl}/pricing`,
                },
                publisher: { "@id": `${siteUrl}/#organization` },
            },
        ],
    };
}

/** schema.org type for each business category code (business/models.py). */
const BUSINESS_TYPE: Record<string, string> = {
    SC: "BeautySalon",
    BSC: "HairSalon",
    SP: "DaySpa",
    BCC: "HealthAndBeautyBusiness",
    SPC: "HealthAndBeautyBusiness",
};

/** A closer schema.org type for some trades (src/lib/businessTypes.ts); others use the category's. */
const TRADE_TYPE: Record<string, string> = {
    nails: "NailSalon",
    tattoo: "TattooParlor",
    fitness: "ExerciseGym",
    photography: "ProfessionalService",
    tutoring: "EducationalOrganization",
    carwash: "AutoWash",
    clinic: "MedicalClinic",
};

/** Structured data for a business's public booking page (/book/<slug>): who they are and what they offer. */
export function businessJsonLd(
    siteUrl: string,
    business: {
        slug: string;
        business_name: string;
        business_description: string;
        business_category: string;
        business_type?: string;
        business_logo: string | null;
        services: { service_name: string; service_description: string | null; price: string }[];
    }
): object {
    const url = `${siteUrl}/book/${business.slug}`;
    return {
        "@context": "https://schema.org",
        "@type": TRADE_TYPE[business.business_type || ""] || BUSINESS_TYPE[business.business_category] || "LocalBusiness",
        "@id": `${url}#business`,
        name: business.business_name,
        url,
        ...(business.business_description ? { description: business.business_description } : {}),
        ...(business.business_logo ? { logo: business.business_logo, image: business.business_logo } : {}),
        priceRange: "KES",
        currenciesAccepted: "KES",
        potentialAction: {
            "@type": "ReserveAction",
            target: { "@type": "EntryPoint", urlTemplate: url, actionPlatform: ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"] },
            result: { "@type": "Reservation", name: `Appointment at ${business.business_name}` },
        },
        ...(business.services.length
            ? {
                  hasOfferCatalog: {
                      "@type": "OfferCatalog",
                      name: "Services",
                      itemListElement: business.services.slice(0, 50).map((s) => ({
                          "@type": "Offer",
                          price: Number(s.price) || 0,
                          priceCurrency: "KES",
                          itemOffered: {
                              "@type": "Service",
                              name: s.service_name,
                              ...(s.service_description ? { description: s.service_description } : {}),
                          },
                      })),
                  },
              }
            : {}),
        provider: { "@id": `${siteUrl}/#organization` },
    };
}
