"use server";

import { getCloudflareContext } from "@opennextjs/cloudflare";

export type ErrorCode = "name" | "email" | "kind" | "message";

export interface InquiryState {
  status: "idle" | "sent" | "invalid" | "failed";
  /** error codes, worded by the form in the page language */
  errors?: Partial<Record<"name" | "email" | "message" | "kind", ErrorCode>>;
  /** what was typed, handed back so a form that did not send keeps it */
  values?: Partial<Record<"name" | "email" | "when" | "place" | "message" | "kind" | "site" | "budget", string>>;
}

/** the structured Email Service binding — see wrangler.jsonc `send_email` */
interface SendEmailBinding {
  send(message: {
    to: string | string[];
    from: string;
    subject: string;
    text?: string;
    html?: string;
    replyTo?: string;
  }): Promise<{ messageId: string }>;
}

const KINDS = {
  photo: "photo / film",
  web: "website / app / software",
  both: "website + photos",
} as const;

const BUDGETS = {
  u500: "under 500 €",
  mid: "500–1,500 €",
  o1500: "over 1,500 €",
  unsure: "not sure yet",
} as const;

const PHOTO_BUDGETS = {
  p150: "under 150 €",
  p500: "150–500 €",
  p1500: "500–1,500 €",
  po1500: "over 1,500 €",
  unsure: "not sure yet",
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** the address the Worker sends *as*. Must be on a Cloudflare Email Routing
    domain — that is what makes the send free to a verified destination. */
const FROM = "inquiry@kestrra.com";

export async function sendInquiry(
  _prev: InquiryState,
  form: FormData
): Promise<InquiryState> {
  // honeypot — bots fill it, humans never see it. Named so that no browser's
  // autofill takes it for a real field (a field called "company" was being
  // filled with people's employer, and their inquiry dropped in silence).
  if ((form.get("kx_check") as string)?.length) {
    console.warn("inquiry: check field filled, dropped as a bot");
    return { status: "sent" };
  }

  const name = ((form.get("name") as string) ?? "").trim();
  const email = ((form.get("email") as string) ?? "").trim();
  const when = ((form.get("when") as string) ?? "").trim();
  const place = ((form.get("place") as string) ?? "").trim();
  const message = ((form.get("message") as string) ?? "").trim();
  const kindRaw = ((form.get("kind") as string) ?? "").trim();
  const site = clean(((form.get("site") as string) ?? "").trim());
  const budgetRaw = ((form.get("budget") as string) ?? "").trim();
  // only a bracket that belongs to the chosen kind counts (a hidden choice can stay checked)
  const brackets: Record<string, string> = kindRaw === "photo" ? PHOTO_BUDGETS : BUDGETS;
  const budget = Object.hasOwn(brackets, budgetRaw) ? budgetRaw : "";
  const lang = form.get("lang") === "sr" ? "sr" : "en";

  const errors: InquiryState["errors"] = {};
  if (name.length < 2) errors.name = "name";
  if (!EMAIL_RE.test(email)) errors.email = "email";
  if (!Object.hasOwn(KINDS, kindRaw)) errors.kind = "kind";
  if (message.length < 10) errors.message = "message";
  const values = { name, email, when, place, message, kind: kindRaw, site, budget };
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  // header injection: a newline in a field would otherwise reach the subject
  const subject = `Inquiry (${KINDS[kindRaw as keyof typeof KINDS]}): ${clean(name)}${when ? ` · ${clean(when)}` : ""}`;
  // null drops the line; "" is a deliberate blank one, so `filter(Boolean)`
  // would flatten the mail into a single paragraph
  const body = [
    `From: ${name} <${email}>`,
    `Language: ${lang}`,
    `Kind: ${KINDS[kindRaw as keyof typeof KINDS]}`,
    when ? `When: ${when}` : null,
    place ? `Where: ${place}` : null,
    site ? `Current site: ${site}` : null,
    budget ? `Budget: ${brackets[budget]}` : null,
    "",
    message,
    "",
    "Sent from kestrra.com/inquiry",
  ]
    .filter((l): l is string => l !== null)
    .join("\n");

  if (await viaBinding({ subject, body, email })) return { status: "sent" };
  if (await viaResend({ subject, body, email })) return { status: "sent" };
  return { status: "failed", values };
}

/**
 * Cloudflare Email Service.
 *
 * Free on the Workers free plan for as long as every recipient is a *verified
 * destination address* on the account — which INQUIRY_TO is. Sends to
 * verified destinations do not touch the Email Sending quota, and no third
 * party ever holds the mail. The one rule is that FROM must be on a domain
 * with Email Routing enabled, hence @kestrra.com.
 */
async function viaBinding(m: {
  subject: string;
  body: string;
  email: string;
}): Promise<boolean> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    const binding = (env as unknown as { SEND_EMAIL?: SendEmailBinding })
      .SEND_EMAIL;
    const to = (env as unknown as { INQUIRY_TO?: string }).INQUIRY_TO;
    if (!binding || !to) return false;

    await binding.send({
      from: FROM,
      to,
      replyTo: m.email, // hitting reply answers the client, not the site
      subject: m.subject,
      text: m.body,
    });
    return true;
  } catch (e) {
    console.error("inquiry: send_email failed", e);
    return false;
  }
}

/** optional second transport. Unset in production; here so a transport
    outage is one secret away from being routed around. */
async function viaResend(m: {
  subject: string;
  body: string;
  email: string;
}): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO;
  if (!key || !to) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.INQUIRY_FROM ?? `Kestrra <${FROM}>`,
        to: [to],
        reply_to: m.email,
        subject: m.subject,
        text: m.body,
      }),
    });
    if (!res.ok) console.error("inquiry: resend failed", res.status);
    return res.ok;
  } catch (e) {
    console.error("inquiry: resend threw", e);
    return false;
  }
}

/** one line, no control characters — anything header-bound is sanitised */
function clean(s: string): string {
  return s.replace(/[\r\n\t]+/g, " ").slice(0, 120).trim();
}
