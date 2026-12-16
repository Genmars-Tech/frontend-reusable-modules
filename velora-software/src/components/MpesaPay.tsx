import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Clock, Copy, Hourglass, Smartphone, XCircle } from "lucide-react";
import { getManagedBooking, sendMpesaCode } from "../lib/api/bookings";
import { handleApiError } from "../lib/api/handleErrors";
import { copyText, toast } from "../lib/dialogs";
import { formatMoney, formatTime, type ClockFormat } from "../lib/format";
import { findMpesaCode } from "../lib/mpesa";
import type { MpesaDetails, PublicBooking } from "../types/bookings";

function minutesLeft(iso: string | null) {
    if (!iso) return null;
    return Math.max(0, Math.round((new Date(iso).getTime() - Date.now()) / 60000));
}

function CopyRow({ label, value, big }: { label: string; value: string; big?: boolean }) {
    return (
        <div className={`mp-row${big ? " is-big" : ""}`}>
            <span className="mp-row-label">{label}</span>
            <strong className="mp-row-value">{value}</strong>
            <button
                type="button"
                className="mp-copy"
                aria-label={`Copy ${label.toLowerCase()}`}
                onClick={async () => {
                    if (await copyText(value, `Copy the ${label.toLowerCase()}`)) toast(`${label} copied`);
                }}
            >
                <Copy size={14} /> Copy
            </button>
        </div>
    );
}

/** The M-Pesa steps for this business: till, paybill or send money. */
function MpesaSteps({ mpesa, amount, customerName }: { mpesa: MpesaDetails; amount: string; customerName?: string }) {
    const whole = String(Math.round(Number(amount)));
    const menu =
        mpesa.method === "paybill"
            ? "Lipa na M-Pesa › Pay Bill"
            : mpesa.method === "phone"
              ? "Send Money"
              : "Lipa na M-Pesa › Buy Goods and Services";
    return (
        <div className="mp-steps">
            <ol>
                <li>
                    Open <strong>M-Pesa</strong> and choose <strong>{menu}</strong>.
                </li>
                <li className="mp-rows">
                    <CopyRow
                        label={mpesa.method === "paybill" ? "Business number" : mpesa.method === "phone" ? "Phone number" : "Till number"}
                        value={mpesa.number}
                        big
                    />
                    {mpesa.method === "paybill" && <CopyRow label="Account number" value={mpesa.account || customerName || "Your name"} />}
                    <CopyRow label="Amount (KES)" value={whole} />
                </li>
                <li>
                    {mpesa.name ? (
                        <>
                            Check the name shows <strong>{mpesa.name}</strong>, then enter your PIN.
                        </>
                    ) : (
                        "Check the name, then enter your PIN."
                    )}
                </li>
                <li>Copy the code at the start of your M-Pesa message and send it below.</li>
            </ol>
        </div>
    );
}

interface Props {
    booking: PublicBooking;
    onUpdated: (booking: PublicBooking) => void;
    timeZone?: string;
    clock?: ClockFormat;
    /** Smaller card for the manage page. */
    compact?: boolean;
}

/**
 * Commitment fee for a held booking: how to pay the business's M-Pesa, a box for the code,
 * then "waiting for the business to check" until they tap Paid or Not received.
 */
export default function MpesaPay({ booking, onUpdated, timeZone, clock, compact }: Props) {
    const [code, setCode] = useState("");
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);
    const [, tick] = useState(0);
    const claim = booking.commitment;
    const waiting = booking.status === "held" && claim?.status === "submitted";
    const needsCode = booking.status === "held" && !waiting && Number(booking.deposit_amount) > 0;
    const left = minutesLeft(booking.hold_expires_at);
    const business = booking.business_name;

    // Count the minutes down, and watch for the business's answer while it is being checked.
    useEffect(() => {
        if (!needsCode && !waiting) return;
        const timer = window.setInterval(() => tick((n) => n + 1), 30000);
        return () => window.clearInterval(timer);
    }, [needsCode, waiting]);

    useEffect(() => {
        if (!waiting) return;
        const timer = window.setInterval(async () => {
            try {
                const next = await getManagedBooking(booking.manage_token);
                if (next.status !== booking.status || next.commitment?.status !== claim?.status) onUpdated(next);
            } catch {
                /* try again on the next tick */
            }
        }, 15000);
        return () => window.clearInterval(timer);
    }, [waiting, booking.manage_token, booking.status, claim?.status, onUpdated]);

    const found = findMpesaCode(code);

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setError("");
        if (!found) {
            setError("That does not look like an M-Pesa code. It has 10 letters and numbers, like SLK4H7R2TQ.");
            return;
        }
        setSending(true);
        try {
            // Send the whole text: a pasted M-Pesa message lets the business see the amount too.
            onUpdated(await sendMpesaCode(booking.manage_token, code.trim()));
            setCode("");
        } catch (err) {
            setError(handleApiError(err).message);
        } finally {
            setSending(false);
        }
    };

    if (claim?.status === "confirmed") {
        return (
            <div className={`mp-card is-done${compact ? " is-compact" : ""}`}>
                <CheckCircle2 size={22} />
                <div>
                    <strong>Commitment fee received</strong>
                    <p>
                        {business} confirmed your {formatMoney(claim.amount)} payment (M-Pesa {claim.code}).
                    </p>
                </div>
            </div>
        );
    }

    if (claim?.status === "rejected") {
        return (
            <div className={`mp-card is-rejected${compact ? " is-compact" : ""}`}>
                <XCircle size={22} />
                <div>
                    <strong>Payment not found</strong>
                    <p>
                        {business} could not find a payment with the M-Pesa code {claim.code}, so this booking was not set.
                        If you did pay, contact them with your M-Pesa message.
                    </p>
                </div>
            </div>
        );
    }

    if (waiting && claim) {
        return (
            <div className={`mp-card is-waiting${compact ? " is-compact" : ""}`} role="status">
                <span className="mp-pulse" aria-hidden="true"><Hourglass size={20} /></span>
                <div>
                    <strong>Code sent. {business} is checking their M-Pesa</strong>
                    <p>
                        M-Pesa code <span className="mp-code">{claim.code}</span> for {formatMoney(claim.amount)}. Your slot is held
                        meanwhile. This page updates by itself, and we will message you as soon as they confirm.
                    </p>
                </div>
            </div>
        );
    }

    if (!needsCode) return null;

    return (
        <section className={`mp-card is-pay${compact ? " is-compact" : ""}`} aria-label="Pay the commitment fee">
            <header className="mp-head">
                <span className="mp-badge"><Smartphone size={18} /> M-Pesa</span>
                <div>
                    <h3>Pay {formatMoney(booking.deposit_amount)} to confirm</h3>
                    <p>
                        {business} asks for a commitment fee before setting your booking. You pay them directly;
                        it counts towards your visit.
                    </p>
                </div>
            </header>
            {left !== null && (
                <p className={`mp-timer${left <= 5 ? " is-urgent" : ""}`}>
                    <Clock size={14} />
                    {left > 0
                        ? `Pay and send the code within ${left} min (by ${formatTime(booking.hold_expires_at!, timeZone, clock)}), or the slot is released.`
                        : "The time to pay has passed. If the slot was released, please book again."}
                </p>
            )}
            {booking.mpesa ? (
                <MpesaSteps mpesa={booking.mpesa} amount={booking.deposit_amount} customerName={booking.customer_name} />
            ) : (
                <p className="v-hint">{business} will tell you where to pay.</p>
            )}
            <form className="mp-form" onSubmit={submit}>
                <label htmlFor="mpesa-code">M-Pesa code</label>
                <div className="mp-input">
                    <input
                        id="mpesa-code"
                        value={code}
                        onChange={(e) => {
                            setCode(e.target.value);
                            setError("");
                        }}
                        placeholder="e.g. SLK4H7R2TQ, or paste the whole message"
                        autoComplete="off"
                        autoCapitalize="characters"
                        spellCheck={false}
                        aria-invalid={Boolean(error)}
                        aria-describedby="mpesa-code-help"
                    />
                    <button className="v-btn" disabled={sending || !code.trim()}>
                        {sending ? "Sending..." : "Send code"}
                    </button>
                </div>
                {error ? (
                    <p className="mp-error" role="alert">{error}</p>
                ) : (
                    <p className="mp-help" id="mpesa-code-help">
                        {found && found !== code.trim().toUpperCase() ? (
                            <>We found the code <span className="mp-code">{found}</span> in your message.</>
                        ) : (
                            `${business} checks it against their M-Pesa messages, then confirms your booking.`
                        )}
                    </p>
                )}
            </form>
        </section>
    );
}
