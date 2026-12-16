import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { AlertTriangle, Check, Copy, Smartphone, X } from "lucide-react";
import { decideCommitment, getCommitments } from "../../lib/api/bookings";
import { handleApiError } from "../../lib/api/handleErrors";
import { confirmDialog, copyText, toast } from "../../lib/dialogs";
import { formatMoney, formatWhen } from "../../lib/format";
import type { Commitment, CommitmentWithBooking } from "../../types/bookings";

const CHANGED = "velora:mpesa-changed";

function ago(iso: string) {
    const minutes = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.round(minutes / 60);
    return hours < 24 ? `${hours} h ago` : `${Math.round(hours / 24)} d ago`;
}

const VIA: Record<string, string> = { web: "booking page", whatsapp: "WhatsApp", telegram: "Telegram" };

/** Ask, then send the owner's answer. Resolves the updated code, or null when they backed out or it failed. */
async function decide(business: number, claim: Commitment, customer: string, paid: boolean): Promise<Commitment | null> {
    if (!paid) {
        const ok = await confirmDialog({
            title: "Payment not in your M-Pesa?",
            message: `${customer}'s booking will not be set and the slot opens up again. We will tell ${customer.split(" ")[0]} that ${claim.code} was not found.`,
            confirmLabel: "Not received",
            tone: "danger",
        });
        if (!ok) return null;
    }
    try {
        const updated = await decideCommitment(business, claim.id, paid);
        toast(paid ? `Paid. ${customer}'s booking is confirmed.` : `Marked as not received. ${customer} has been told.`);
        window.dispatchEvent(new Event(CHANGED));
        return updated;
    } catch (err) {
        toast(handleApiError(err).message, "error");
        window.dispatchEvent(new Event(CHANGED));
        return null;
    }
}

/** The code, amount and the two answers, for one M-Pesa payment to check. */
export function MpesaCheckCard({
    businessId,
    claim,
    customer,
    detail,
    onDecided,
}: {
    businessId: number;
    claim: Commitment;
    customer: string;
    detail?: ReactNode;
    onDecided: (claim: Commitment) => void;
}) {
    const [busy, setBusy] = useState(false);
    const answer = async (paid: boolean) => {
        setBusy(true);
        const updated = await decide(businessId, claim, customer, paid);
        setBusy(false);
        if (updated) onDecided(updated);
    };
    const short = claim.amount_in_message && Number(claim.amount_in_message) < Number(claim.amount);
    return (
        <div className="mpc-card">
            <div className="mpc-code">
                <small>M-Pesa code</small>
                <strong>{claim.code}</strong>
                <button
                    type="button"
                    className="mp-copy"
                    aria-label="Copy the M-Pesa code"
                    onClick={async () => {
                        if (await copyText(claim.code, "Copy the M-Pesa code")) toast("Code copied");
                    }}
                >
                    <Copy size={13} /> Copy
                </button>
            </div>
            <div className="mpc-info">
                <strong>
                    {formatMoney(claim.amount)} from {customer}
                </strong>
                {detail}
                <span className="v-muted">
                    Sent {ago(claim.submitted_at)}
                    {claim.channel ? ` via ${VIA[claim.channel] || claim.channel}` : ""}
                </span>
                {(claim.note || short) && (
                    <span className="mpc-warn">
                        <AlertTriangle size={14} /> {claim.note || "The pasted M-Pesa message shows less than the fee."}
                    </span>
                )}
            </div>
            {claim.status === "submitted" ? (
                <div className="mpc-actions">
                    <button className="v-btn v-btn-small mpc-paid" disabled={busy} onClick={() => answer(true)}>
                        <Check size={16} /> Paid
                    </button>
                    <button className="v-btn v-btn-small v-btn-ghost mpc-not" disabled={busy} onClick={() => answer(false)}>
                        <X size={16} /> Not received
                    </button>
                </div>
            ) : (
                <span className={`mpc-result is-${claim.status}`}>
                    {claim.status === "confirmed" ? <Check size={15} /> : <X size={15} />} {claim.status_label}
                </span>
            )}
        </div>
    );
}

/**
 * "Check your M-Pesa" at the top of every dashboard page while customers wait for an answer,
 * so the owner can act straight from the alert link. Reports the count for the sidebar badge.
 */
export default function MpesaChecks({
    business,
    timeZone,
    onCount,
}: {
    business: { id: number; slug: string };
    timeZone: string;
    onCount?: (count: number) => void;
}) {
    const [rows, setRows] = useState<CommitmentWithBooking[]>([]);

    const load = useCallback(() => {
        getCommitments(business.id, "submitted")
            .then((res) => {
                setRows(res.results);
                onCount?.(res.waiting);
            })
            .catch(() => undefined);
    }, [business.id, onCount]);

    useEffect(() => {
        load();
        const timer = window.setInterval(load, 30_000);
        window.addEventListener(CHANGED, load);
        window.addEventListener("focus", load);
        return () => {
            window.clearInterval(timer);
            window.removeEventListener(CHANGED, load);
            window.removeEventListener("focus", load);
        };
    }, [load]);

    if (!rows.length) return null;

    return (
        <section className="mpc-panel" aria-label="M-Pesa payments to check">
            <header>
                <span className="mp-badge"><Smartphone size={16} /> M-Pesa</span>
                <div>
                    <h2>
                        {rows.length === 1 ? "1 payment to check" : `${rows.length} payments to check`}
                    </h2>
                    <p>
                        Find each code in your M-Pesa messages. Tap <strong>Paid</strong> to confirm the booking, or{" "}
                        <strong>Not received</strong> to let it go. The customer is told straight away.
                    </p>
                </div>
            </header>
            <div className="mpc-list">
                {rows.map((row) => (
                    <MpesaCheckCard
                        key={row.id}
                        businessId={business.id}
                        claim={row}
                        customer={row.booking.customer_name}
                        detail={
                            <span>
                                {row.booking.service_name}
                                {row.booking.staff_name ? ` with ${row.booking.staff_name}` : ""} ·{" "}
                                <Link to={`/dashboard/${business.slug}/bookings?booking=${row.booking.id}`}>{formatWhen(row.booking.start, timeZone)}</Link>
                                {row.booking.customer_phone ? ` · ${row.booking.customer_phone}` : ""}
                            </span>
                        }
                        onDecided={() => setRows((list) => list.filter((r) => r.id !== row.id))}
                    />
                ))}
            </div>
        </section>
    );
}
