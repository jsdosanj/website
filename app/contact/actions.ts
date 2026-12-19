'use server';

/**
 * Contact form delivery.
 *
 * The Astro version posted straight from the browser to FormSubmit, with the
 * destination address base64'd in a `data-` attribute and decoded by an inline
 * script. That worked, but it put the endpoint and the address in the page
 * source, needed JavaScript to submit at all, and gave the page no way to
 * validate or rate-limit anything.
 *
 * Now the form posts to this Server Action and the message is sent
 * server-side through Resend: no address reaches the browser, submission works
 * with JavaScript disabled, and validation runs somewhere it can't be edited.
 *
 * Both the destination and the key are Worker secrets, never in the repo:
 *   CONTACT_TO      the inbox the messages go to
 *   RESEND_API_KEY  a Resend key with sending access to dosanjhlabs.com
 * Set them with `npx wrangler secret put <NAME>` or in the Cloudflare
 * dashboard (Workers → website → Settings → Variables and Secrets).
 * Nothing in this file is bundled for the client.
 */

/** A verified Resend sending domain. The visitor's address goes in Reply-To. */
const FROM = 'jasvant.me contact form <contact@dosanjhlabs.com>';

export type ContactState = { ok: boolean; error?: string };

/** Fields a person fills in. Anything else in the payload is ignored. */
const MAX = { name: 120, email: 160, company: 160, message: 4000 } as const;

function field(data: FormData, key: keyof typeof MAX): string {
  const raw = data.get(key);
  return typeof raw === 'string' ? raw.trim().slice(0, MAX[key]) : '';
}

export async function sendMessage(_prev: ContactState, data: FormData): Promise<ContactState> {
  // Honeypot: a real person never fills a field they cannot see. Report
  // success so a bot has nothing to tune against.
  if ((data.get('_honey') as string | null)?.trim()) return { ok: true };

  const name = field(data, 'name');
  const email = field(data, 'email');
  const company = field(data, 'company');
  const message = field(data, 'message');

  if (!name || !email || !message) {
    return { ok: false, error: 'Name, email, and message are all needed.' };
  }
  // Deliberately permissive: the only thing worth rejecting here is an address
  // that cannot possibly be deliverable. Anything stricter turns away valid
  // addresses, and the reply itself is the real validation.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { ok: false, error: 'That email address doesn’t look right.' };
  }

  const to = process.env.CONTACT_TO;
  const key = process.env.RESEND_API_KEY;
  if (!to || !key) {
    console.error('contact form: CONTACT_TO or RESEND_API_KEY is not set');
    return {
      ok: false,
      error: 'The message couldn’t be sent just now. Please try again, or reach me on LinkedIn.',
    };
  }


  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      cache: 'no-store',
      body: JSON.stringify({
        from: FROM,
        to: [to],
        reply_to: email,
        // A name can't carry a line break into the subject.
        subject: `New message from ${name.replace(/[\r\n]+/g, ' ')} via jasvant.me`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Company: ${company || 'none given'}`,
          '',
          message,
        ].join('\n'),
      }),
    });
    if (!res.ok) throw new Error(`relay responded ${res.status}`);
  } catch {
    return {
      ok: false,
      error: 'The message couldn’t be sent just now. Please try again, or reach me on LinkedIn.',
    };
  }

  return { ok: true };
}
