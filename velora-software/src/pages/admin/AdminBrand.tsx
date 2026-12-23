import { useEffect, useState, type ReactNode } from "react";
import { Check, Copy, Download, ExternalLink, Maximize2 } from "lucide-react";
import { Modal, PageHeader, Section, Spinner } from "../../components/ui";
import { copyText, toast } from "../../lib/dialogs";
import {
    CAPTIONS_URL,
    COLOURS,
    FONTS,
    LOGOS,
    NEW_CAPTIONS_URL,
    NEW_POSTS,
    PLATFORMS,
    POST_CATEGORIES,
    REELS,
    VIDEOS,
    VOICE,
    parseCaptions,
    postFiles,
    type Asset,
    type Caption,
    type PostImage,
} from "./brandKit";
import "../../styles/admin-brand.css";

const fileName = (a: { file: string; download?: string }) => a.download || a.file.split("/").pop() || "velora";

const JUMP = [
    ["logos", "Logos & icons"],
    ["colours", "Colours & fonts"],
    ["profiles", "Social profiles"],
    ["new-posts", "New posts"],
    ["reels", "New reels"],
    ["posts", "Category posts"],
    ["videos", "Explainer"],
    ["voice", "Voice"],
] as const;

type Preview = { src: string; title: string; size: string; download: string; dark?: boolean };

/** Copy a value and confirm with a toast; falls back to the in-app copy dialog. */
function CopyButton({ value, label, small = true }: { value: string; label: string; small?: boolean }) {
    const [done, setDone] = useState(false);
    return (
        <button
            type="button"
            className={`v-btn v-btn-ghost ${small ? "v-btn-small" : ""} brk-copy`}
            onClick={async () => {
                if (await copyText(value, label)) {
                    setDone(true);
                    toast(`Copied ${value.length > 40 ? label.toLowerCase() : value}`);
                    window.setTimeout(() => setDone(false), 1600);
                }
            }}
            aria-label={label}
            title={label}
        >
            {done ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {small ? null : "Copy"}
        </button>
    );
}

function DownloadLink({ file, name, children }: { file: string; name: string; children?: ReactNode }) {
    return (
        <a className="v-btn v-btn-ghost v-btn-small" href={file} download={name}>
            <Download size={14} aria-hidden="true" />
            {children ?? "Download"}
        </a>
    );
}

function AssetCard({ a, onPreview }: { a: Asset; onPreview: (p: Preview) => void }) {
    const name = fileName(a);
    return (
        <figure className={`brk-card ${a.wide ? "brk-card-wide" : ""}`}>
            <button
                type="button"
                className={`brk-thumb ${a.dark ? "brk-thumb-dark" : ""}`}
                onClick={() => onPreview({ src: a.file, title: a.label, size: a.size, download: name, dark: a.dark })}
                aria-label={`Preview ${a.label}`}
            >
                <img src={a.file} alt="" loading="lazy" />
                <span className="brk-zoom" aria-hidden="true"><Maximize2 size={14} /></span>
            </button>
            <figcaption>
                <div className="brk-card-head">
                    <strong>{a.label}</strong>
                    <span className="brk-size">{a.size}</span>
                </div>
                <p>{a.use}</p>
                <div className="brk-actions">
                    <DownloadLink file={a.file} name={name} />
                    <code className="brk-name" title={name}>{name}</code>
                </div>
            </figcaption>
        </figure>
    );
}

/** Load and split a captions file. `captions` stays null while loading. */
function useCaptions(url: string) {
    const [captions, setCaptions] = useState<Record<string, Caption[]> | null>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        let active = true;
        fetch(url)
            .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
            .then((md) => active && setCaptions(parseCaptions(md)))
            .catch(() => active && setFailed(true));
        return () => {
            active = false;
        };
    }, [url]);

    return { captions, failed };
}

function CaptionList({ slug, label, url, download }: { slug: string; label: string; url: string; download: string }) {
    const { captions, failed } = useCaptions(url);
    const caps = captions?.[slug] || [];
    return (
        <div className="brk-captions">
            <h3>Captions for {label}</h3>
            {failed ? (
                <p className="adm-muted">The captions file could not be loaded. Refresh to try again.</p>
            ) : captions === null ? (
                <Spinner />
            ) : caps.length === 0 ? (
                <p className="adm-muted">No captions written for this one yet.</p>
            ) : (
                caps.map((c) => (
                    <div key={c.platform} className="brk-caption">
                        <div className="brk-card-head">
                            <strong>{c.platform}</strong>
                            <CopyButton value={c.text} label={`Copy ${c.platform} caption`} small={false} />
                        </div>
                        <pre>{c.text}</pre>
                    </div>
                ))
            )}
            <a className="adm-side-link" href={url} download={download}>
                <Download size={14} aria-hidden="true" /> All captions ({download})
            </a>
        </div>
    );
}

function Picker({ items, value, onChange, label }: { items: readonly (readonly [string, string])[]; value: string; onChange: (v: string) => void; label: string }) {
    return (
        <div className="v-chips brk-cats" role="tablist" aria-label={label}>
            {items.map(([k, l]) => (
                <button key={k} type="button" role="tab" aria-selected={value === k} className={`v-chip ${value === k ? "active" : ""}`} onClick={() => onChange(k)}>
                    {l}
                </button>
            ))}
        </div>
    );
}

function PostImages({ title, images, onPreview }: { title: string; images: PostImage[]; onPreview: (p: Preview) => void }) {
    return (
        <div className={`brk-post-images ${images.length > 2 ? "brk-post-slides" : ""}`}>
            {images.map((f) => (
                <figure key={f.file} className="brk-post">
                    <button
                        type="button"
                        className="brk-thumb"
                        onClick={() => onPreview({ src: f.file, title: `${title}, ${f.label.toLowerCase()}`, size: f.size, download: f.download })}
                        aria-label={`Preview ${title}, ${f.label.toLowerCase()}`}
                    >
                        <img src={f.thumb} alt="" loading="lazy" />
                        <span className="brk-zoom" aria-hidden="true"><Maximize2 size={14} /></span>
                    </button>
                    <figcaption>
                        <div className="brk-card-head">
                            <strong>{f.label}</strong>
                            <span className="brk-size">{f.size}</span>
                        </div>
                        <DownloadLink file={f.file} name={f.download} />
                    </figcaption>
                </figure>
            ))}
        </div>
    );
}

function NewPosts({ onPreview }: { onPreview: (p: Preview) => void }) {
    const [slug, setSlug] = useState(NEW_POSTS[0].slug);
    const post = NEW_POSTS.find((p) => p.slug === slug) || NEW_POSTS[0];
    return (
        <>
            <Picker items={NEW_POSTS.map((p) => [p.slug, p.label] as const)} value={slug} onChange={setSlug} label="New post" />
            <div className="brk-posts">
                <div>
                    <p className="brk-when">{post.when}</p>
                    <PostImages title={post.label} images={post.images} onPreview={onPreview} />
                </div>
                <CaptionList slug={slug} label={post.label} url={NEW_CAPTIONS_URL} download="velora-new-captions.md" />
            </div>
        </>
    );
}

function Reels() {
    const [slug, setSlug] = useState(REELS[0].slug);
    const reel = REELS.find((r) => r.slug === slug) || REELS[0];
    return (
        <>
            <Picker items={REELS.map((r) => [r.slug, r.label] as const)} value={slug} onChange={setSlug} label="New reel" />
            <div className="brk-posts brk-reel">
                <figure className="brk-video brk-video-tall">
                    <video key={reel.file} src={reel.file} poster={reel.poster} controls preload="none" playsInline />
                    <figcaption>
                        <div className="brk-card-head">
                            <strong>{reel.label}</strong>
                            <span className="brk-size">{reel.size}</span>
                        </div>
                        <p>{reel.use}</p>
                        <div className="brk-actions">
                            <DownloadLink file={reel.file} name={reel.download} />
                            <DownloadLink file={reel.poster} name={reel.download.replace(".mp4", "-cover.jpg")}>
                                Cover
                            </DownloadLink>
                        </div>
                    </figcaption>
                </figure>
                <CaptionList slug={slug} label={reel.label} url={NEW_CAPTIONS_URL} download="velora-new-captions.md" />
            </div>
        </>
    );
}

function PostKit({ onPreview }: { onPreview: (p: Preview) => void }) {
    const [cat, setCat] = useState<string>("launch");
    const files = postFiles(cat);
    const label = POST_CATEGORIES.find(([k]) => k === cat)?.[1] || cat;
    const images = (["square", "story"] as const).map((kind) => ({
        ...files[kind],
        label: kind === "square" ? "Feed post" : "Story / Status",
        download: `velora-${cat}-${kind}.jpg`,
    }));

    return (
        <>
            <Picker items={POST_CATEGORIES} value={cat} onChange={setCat} label="Post category" />
            <div className="brk-posts">
                <PostImages title={label} images={images} onPreview={onPreview} />
                <CaptionList slug={cat} label={label} url={CAPTIONS_URL} download="velora-captions.md" />
            </div>
        </>
    );
}

export default function AdminBrand() {
    const [preview, setPreview] = useState<Preview | null>(null);

    return (
        <div className="dashboard-overview brk">
            <PageHeader
                title="Brand assets"
                text="Everything the team needs to show Velora the same way everywhere: logos, colours, social pictures, posts and videos. Click a picture to see it full size."
            />
            <nav className="v-chips brk-jump" aria-label="Jump to">
                {JUMP.map(([id, l]) => (
                    <a key={id} className="v-chip" href={`#brk-${id}`}>{l}</a>
                ))}
            </nav>

            <div id="brk-logos">
                <Section title="Logos & icons" text="Never recolour, stretch or outline the mark, and never set the wordmark in another font.">
                    <div className="brk-grid">
                        {LOGOS.map((a) => (
                            <AssetCard key={a.file} a={a} onPreview={setPreview} />
                        ))}
                    </div>
                </Section>
            </div>

            <div id="brk-colours">
                <Section title="Colours" text="Click a hex code to copy it.">
                    <div className="brk-swatches">
                        {COLOURS.map((c) => (
                            <div key={c.hex} className="brk-swatch">
                                <div className={`brk-chip ${c.light ? "brk-chip-light" : ""}`} style={{ background: c.hex }} />
                                <div className="brk-swatch-body">
                                    <strong>{c.name}</strong>
                                    <small>{c.role}</small>
                                    <button
                                        type="button"
                                        className="brk-hex"
                                        onClick={async () => {
                                            if (await copyText(c.hex, `Copy ${c.name}`)) toast(`Copied ${c.hex}`);
                                        }}
                                        title={`Copy ${c.hex}`}
                                    >
                                        <code>{c.hex}</code>
                                        <Copy size={13} aria-hidden="true" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>
                <Section title="Fonts" text="Both are free on Google Fonts.">
                    <div className="brk-fonts">
                        {FONTS.map((f) => (
                            <div key={f.name} className="brk-font">
                                <p className={f.name === "DM Sans" ? "brk-sample-sans" : "brk-sample-serif"}>
                                    {f.sample} {f.italic && <em>{f.italic}</em>}
                                </p>
                                <div className="brk-card-head">
                                    <strong>{f.name}</strong>
                                    <a className="adm-side-link" href={f.link} target="_blank" rel="noreferrer">
                                        Google Fonts <ExternalLink size={13} aria-hidden="true" />
                                    </a>
                                </div>
                                <p className="brk-muted">{f.use}</p>
                                <div className="brk-actions">
                                    <code className="brk-name">{f.css}</code>
                                    <CopyButton value={f.css} label={`Copy ${f.name} CSS`} />
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>
            </div>

            <div id="brk-profiles">
                <Section title="Social profiles" text="Profile pictures and banners for each platform, sized so nothing important is cropped.">
                    <div className="brk-platforms">
                        {PLATFORMS.map((p) => (
                            <div key={p.name} className={`brk-platform ${p.assets.length > 1 ? "brk-platform-wide" : ""}`}>
                                <div className="brk-platform-head">
                                    <h3>{p.name}</h3>
                                    <p>{p.note}</p>
                                </div>
                                <div className="brk-grid">
                                    {p.assets.map((a) => (
                                        <AssetCard key={a.file + a.label} a={a} onPreview={setPreview} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>
            </div>

            <div id="brk-new-posts">
                <Section title="New posts: Krismasi and New Year" text="Eight posts and a carousel, with captions ready to paste. Photos are stock: never present them as real Velora customers.">
                    <NewPosts onPreview={setPreview} />
                </Section>
            </div>

            <div id="brk-reels">
                <Section title="New reels" text="Four short videos for Instagram Reels, TikTok, Facebook Reels, YouTube Shorts and WhatsApp Status. With voiceover and music, and clear with the sound off.">
                    <Reels />
                </Section>
            </div>

            <div id="brk-posts">
                <Section title="Category posts" text="A feed post and a story for each category, with captions ready to paste. Photos are stock: never present them as real Velora customers.">
                    <PostKit onPreview={setPreview} />
                </Section>
            </div>

            <div id="brk-videos">
                <Section title="Explainer video" text="The 74-second explainer, compressed for sharing. Ask for the full-quality masters if a site rejects these.">
                    <div className="brk-videos">
                        {VIDEOS.map((v) => (
                            <figure key={v.file} className={`brk-video ${v.tall ? "brk-video-tall" : ""}`}>
                                <video src={v.file} poster={v.poster} controls preload="none" playsInline />
                                <figcaption>
                                    <div className="brk-card-head">
                                        <strong>{v.label}</strong>
                                        <span className="brk-size">{v.size}</span>
                                    </div>
                                    <p>{v.use}</p>
                                    <div className="brk-actions">
                                        <DownloadLink file={v.file} name={v.download} />
                                        <DownloadLink file={v.poster} name={v.download.replace(".mp4", "-poster.jpg")}>
                                            Poster
                                        </DownloadLink>
                                    </div>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </Section>
            </div>

            <div id="brk-voice">
                <Section title="Voice & naming">
                    <ul className="brk-voice">
                        {VOICE.map((v) => (
                            <li key={v}>{v}</li>
                        ))}
                    </ul>
                </Section>
            </div>

            {preview && (
                <Modal title={preview.title} subtitle={preview.size} onClose={() => setPreview(null)} wide>
                    <div className={`brk-preview ${preview.dark ? "brk-thumb-dark" : ""}`}>
                        <img src={preview.src} alt={preview.title} />
                    </div>
                    <div className="v-form-actions">
                        <button type="button" className="v-btn v-btn-ghost" onClick={() => setPreview(null)}>
                            Close
                        </button>
                        <a className="v-btn" href={preview.src} download={preview.download}>
                            <Download size={15} aria-hidden="true" /> Download
                        </a>
                    </div>
                </Modal>
            )}
        </div>
    );
}
