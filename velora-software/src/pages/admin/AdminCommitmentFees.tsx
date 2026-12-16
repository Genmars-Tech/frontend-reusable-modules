import { Link } from "react-router";
import { Alert, EmptyState, PageHeader, Section, Spinner } from "../../components/ui";
import { MpesaArt } from "../../components/Illustrations";
import { adminCommitmentFees } from "../../lib/api/ops";
import { formatDateTime } from "../../lib/format";
import { Pill, SearchBox, Stat, When } from "./shared";
import { kes, useFilters, useLoad, type Tone } from "./adminData";

const TABS = [
    ["", "All"],
    ["submitted", "Waiting for owner"],
    ["slow", "Waiting over 2 h"],
    ["confirmed", "Paid"],
    ["rejected", "Not received"],
] as const;

const TONE: Record<string, Tone> = { submitted: "amber", confirmed: "green", rejected: "red" };
const VIA: Record<string, string> = { web: "Web", whatsapp: "WhatsApp", telegram: "Telegram", dashboard: "Dashboard" };

function waited(minutes: number) {
    if (minutes < 60) return `${minutes} min`;
    const h = Math.floor(minutes / 60);
    return h < 48 ? `${h} h ${minutes % 60} min` : `${Math.round(h / 24)} days`;
}

/** Commitment fees across Velora: codes customers sent, how owners answered, and what looks off. */
export default function AdminCommitmentFees() {
    const [f, set] = useFilters(["status", "q", "business"] as const);
    const { data, error } = useLoad(() => adminCommitmentFees({ ...f, limit: 100 }), [f.status, f.q, f.business]);
    const s = data?.summary;

    return (
        <div className="dashboard-overview">
            <PageHeader
                title="Commitment fees"
                text="M-Pesa codes customers sent for commitment fees, and how each business answered. Velora never holds this money: it goes straight to the business."
            />
            <Alert>{error}</Alert>
            {s && (
                <div className="v-kpis adm-kpis">
                    <Stat label="Waiting for owners" value={s.waiting} tone={s.waiting ? "amber" : undefined} note={s.slow ? `${s.slow} over 2 hours` : "None slow"} />
                    <Stat label="Paid, last 30 days" value={s.confirmed_30d} note={kes(s.confirmed_amount_30d)} tone="green" />
                    <Stat label="Not received, 30 days" value={s.rejected_30d} tone={s.rejected_30d ? "red" : undefined} />
                    <Stat
                        label="Owners answer in"
                        value={s.average_minutes_to_answer === null ? "—" : waited(s.average_minutes_to_answer)}
                        note="On average, last 30 days"
                    />
                    <Stat label="Reused codes refused" value={s.reused_codes_30d} tone={s.reused_codes_30d ? "red" : undefined} note="Last 30 days" />
                    <Stat label="Businesses using it" value={s.businesses_using} />
                </div>
            )}

            <div className="v-tabs adm-tabs" role="tablist">
                {TABS.map(([k, label]) => (
                    <button key={k} type="button" role="tab" aria-selected={f.status === k} className={f.status === k ? "active" : ""} onClick={() => set("status", k)}>
                        {label}
                    </button>
                ))}
            </div>
            <div className="v-filters adm-filters">
                <SearchBox value={f.q} onChange={(v) => set("q", v)} placeholder="Search code, business, customer or phone..." />
                {f.business && (
                    <button type="button" className="v-btn v-btn-ghost v-btn-small" onClick={() => set("business", "")}>
                        Show every business
                    </button>
                )}
            </div>

            <Section title="M-Pesa codes" badge={data ? `${data.count}` : undefined}>
                {!data ? (
                    <Spinner />
                ) : data.results.length === 0 ? (
                    <EmptyState art={<MpesaArt />} title="No codes here" text="Codes show up the moment a customer sends one." />
                ) : (
                    <div className="v-table-wrap">
                        <table className="v-table v-table-stack adm-table">
                            <thead>
                                <tr>
                                    <th>Code</th>
                                    <th>Business</th>
                                    <th>Customer</th>
                                    <th className="v-num">Amount</th>
                                    <th>Status</th>
                                    <th>Owner answered</th>
                                    <th>Sent</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.results.map((r) => (
                                    <tr key={r.id}>
                                        <td data-label="Code">
                                            <b className="mp-code">{r.code}</b>
                                            <small>via {VIA[r.channel] || r.channel}</small>
                                        </td>
                                        <td data-label="Business">
                                            <Link to={`/admin/businesses/${r.business.id}`}>{r.business.name}</Link>
                                            <small>
                                                <button type="button" className="adm-link" onClick={() => set("business", String(r.business.id))}>
                                                    Filter
                                                </button>
                                            </small>
                                        </td>
                                        <td data-label="Customer">
                                            {r.customer}
                                            <small>
                                                {r.customer_phone} · {r.service}, {formatDateTime(r.start, "Africa/Nairobi")}
                                            </small>
                                        </td>
                                        <td data-label="Amount" className="v-num">{kes(r.amount)}</td>
                                        <td data-label="Status">
                                            <Pill tone={TONE[r.status] || "grey"}>{r.status === "submitted" ? "Waiting" : r.status_label}</Pill>
                                            {r.note && <small className="adm-warn">{r.note}</small>}
                                        </td>
                                        <td data-label="Owner answered">
                                            {r.reviewed_at ? (
                                                <>
                                                    in {waited(r.minutes_waited)}
                                                    <small>
                                                        on {VIA[r.reviewed_via] || r.reviewed_via || "—"}
                                                        {r.reviewed_by ? ` by ${r.reviewed_by.name}` : ""}
                                                    </small>
                                                </>
                                            ) : (
                                                <Pill tone={r.minutes_waited >= 120 ? "red" : "amber"}>Waiting {waited(r.minutes_waited)}</Pill>
                                            )}
                                        </td>
                                        <td data-label="Sent"><When iso={r.submitted_at} /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Section>

            {data && data.reused.length > 0 && (
                <Section title="Reused codes refused" text="Someone typed an M-Pesa code that was already used. Velora refused it; repeat attempts can mean fraud.">
                    <div className="v-table-wrap">
                        <table className="v-table v-table-stack adm-table">
                            <thead>
                                <tr><th>Code</th><th>Tried at</th><th>Customer</th><th>When</th></tr>
                            </thead>
                            <tbody>
                                {data.reused.map((r, i) => (
                                    <tr key={`${r.code}-${i}`}>
                                        <td data-label="Code"><b className="mp-code">{r.code}</b></td>
                                        <td data-label="Tried at">
                                            <Link to={`/admin/businesses/${r.business.id}`}>{r.business.name}</Link>
                                            {r.original_business && r.original_business !== r.business.id && <small>First used at another business</small>}
                                        </td>
                                        <td data-label="Customer">{r.customer}<small>{r.customer_phone}</small></td>
                                        <td data-label="When"><When iso={r.at} /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>
            )}

            {data && data.by_business.length > 0 && (
                <Section title="By business, last 30 days">
                    <div className="v-table-wrap">
                        <table className="v-table v-table-stack adm-table">
                            <thead>
                                <tr><th>Business</th><th className="v-num">Codes</th><th className="v-num">Paid</th><th className="v-num">Not received</th><th className="v-num">Waiting</th></tr>
                            </thead>
                            <tbody>
                                {data.by_business.map((r) => (
                                    <tr key={r.business.id}>
                                        <td data-label="Business">
                                            <button type="button" className="adm-link" onClick={() => set("business", String(r.business.id))}>{r.business.name}</button>
                                        </td>
                                        <td data-label="Codes" className="v-num">{r.total}</td>
                                        <td data-label="Paid" className="v-num">{r.confirmed}</td>
                                        <td data-label="Not received" className="v-num">
                                            {r.rejected}
                                            {r.total >= 5 && r.rejected * 2 >= r.total && <small><Pill tone="red">High</Pill></small>}
                                        </td>
                                        <td data-label="Waiting" className="v-num">{r.waiting}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>
            )}
        </div>
    );
}
