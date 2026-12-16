/** M-Pesa codes: 10 letters and numbers, starting with a letter (SLK4H7R2TQ). Also found inside a pasted message. */
const CODE_RE = /(?<![A-Z0-9])([A-Z][A-Z0-9]{9})(?![A-Z0-9])/g;

export function findMpesaCode(text: string): string {
    const upper = text.toUpperCase();
    for (const match of upper.matchAll(CODE_RE)) {
        const code = match[1];
        if (/\d/.test(code) && (code.match(/[A-Z]/g) || []).length >= 2) return code;
    }
    return "";
}

export const MPESA_METHOD_LABEL = {
    till: "Till",
    paybill: "Paybill",
    phone: "Send Money",
} as const;
