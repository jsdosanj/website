# Security, legal and compliance audit — jasvant.me

Date: December 19, 2026. Scope: the 46 checks from the security, legal and
compliance checklists, run against this repository and a local production
build (`next build && next start`).

**What the site is, which decides most answers:** a static-first personal
portfolio on Cloudflare Workers. It has no accounts, logins, database,
payments, subscriptions, GraphQL, JWTs, WebSockets, XML parsing or user
uploads. The only input it accepts is the contact form, a Server Action that
relays to FormSubmit.

Status key: **Pass** = checked and fine. **N/A** = the feature the check is
about does not exist here. **Fixed** = changed in this branch. **Action** =
needs the owner (outside the code or a judgement call).

## How it was checked

- Code review of every route, `app/contact/actions.ts`, `next.config.ts`,
  `app/layout.tsx` and `scripts/`.
- `npm audit` (prod and dev): 0 vulnerabilities.
- Headless Chromium over 15 pages: recorded every network request, cookie,
  `<img>` alt, form label and control name.
- axe-core 4 (WCAG 2.0/2.1/2.2 A and AA plus best practices) over 15 pages
  in light and dark mode.
- The repo's own audits: `scripts/audit/contrast.cjs` (light and
  `AUDIT_THEME=dark`), `hit-targets.cjs`, `text-scaling.cjs`, `motion.cjs`.

## Security (20)

| # | Check | Status | Notes |
|---|---|---|---|
| 1 | HTTP/2 Rapid Reset | N/A (platform) | HTTP/2 terminates at Cloudflare's edge, which is patched (CVE-2023-44487). |
| 2 | 52-char username (bcrypt 72-byte truncation) | N/A | No accounts or passwords. |
| 3 | SAML bypass | N/A | No SSO. |
| 4 | nOAuth email spoof | N/A | No OAuth sign-in. |
| 5 | GraphQL aliases | N/A | No GraphQL. |
| 6 | 2FA code replay | N/A | No 2FA. |
| 7 | ReDoS regex | Pass | One regex touches user input (email check in `actions.ts`). Input is cut to 160 chars first, so worst-case backtracking is tiny. |
| 8 | JWT alg confusion | N/A | No JWTs. |
| 9 | Request smuggling | N/A (platform) | Cloudflare's edge normalises requests; the worker has no proxy hop of its own. |
| 10 | Cache poisoning | Pass | Responses don't vary on unkeyed headers (no `X-Forwarded-Host` use, no middleware). |
| 11 | Spoofed IP header | Pass | Nothing reads `X-Forwarded-For` or `CF-Connecting-IP`. |
| 12 | Views bypass RLS | N/A | No database. |
| 13 | `Math.random` tokens | Pass | No `Math.random` anywhere in app code; no tokens are issued. |
| 14 | Timing attack | N/A | No secret comparison. |
| 15 | Padding oracle | N/A | No encryption or decryption of user data. |
| 16 | Prototype pollution | Pass | The form reads four named fields with `FormData.get`; nothing merges user objects. |
| 17 | Template injection | Pass | React escapes output. `dangerouslySetInnerHTML` is used only for `JSON.stringify` JSON-LD and the fixed theme script. |
| 18 | XXE file read | N/A | No XML is parsed. The RSS feed is generated at build time. |
| 19 | WebSocket hijack | N/A | No WebSockets. |
| 20 | Unicode lookalikes ("ＳＰＯＴＩＦＹ") | N/A | No usernames or unique handles. |

Headers in place on every response (from `next.config.ts`): HSTS,
Content-Security-Policy, `X-Frame-Options: DENY`, `X-Content-Type-Options:
nosniff`, Referrer-Policy, Permissions-Policy, Cross-Origin-Opener-Policy; no
`X-Powered-By`.

### Security actions for the owner

1. **Set the `CONTACT_ENDPOINT` secret, then remove the fallback address.**
   `app/contact/actions.ts` falls back to a base64-encoded personal email
   address when `CONTACT_ENDPOINT` is unset. The repo is public, so that
   address is readable by anyone (base64 is encoding, not encryption) and it
   is in git history. Run `npx wrangler secret put CONTACT_ENDPOINT` with
   FormSubmit's random-string alias URL (FormSubmit offers one after the first
   confirmed submission), confirm the form still delivers, then delete
   `FALLBACK_TO`. Not changed in this branch because I can't see whether the
   secret is set in Cloudflare, and removing the fallback without it would
   break the form.
2. **Rate-limit the form.** It has a honeypot and server-side length and
   format checks, but no rate limit. Add a Cloudflare WAF rate-limiting rule
   on `POST /contact` (for example 5 per minute per IP), or Cloudflare
   Turnstile.
3. **Consider a nonce-based CSP.** `script-src` allows `'unsafe-inline'`,
   which Next.js needs without nonces. Low risk here because nothing renders
   user input as HTML, but a nonce would tighten it.

## Legal (6)

| # | Check | Status | Notes |
|---|---|---|---|
| 1 | COPPA (signup never asks age) | Pass | No signup. The new privacy policy says the site is not directed at under-13s and how to get a child's message deleted. |
| 2 | Google Fonts from Google's servers (GDPR, LG München 2022) | Pass | Fonts are self-hosted by `next/font`; the browser check recorded zero third-party requests. |
| 3 | Session replay (CIPA wiretap claims) | Pass | No session replay, analytics or tracking scripts. |
| 4 | CAN-SPAM | N/A | No marketing email is sent. |
| 5 | Subscription renewal terms (California ARL) | N/A | Nothing is sold. |
| 6 | No registered DMCA agent | N/A | The site hosts no user-uploaded content, so the §512(c) safe harbour doesn't apply. Register an agent ($6, copyright.gov) only if that changes. |

## Compliance (20)

| # | Check | Status | Notes |
|---|---|---|---|
| 1 | Privacy policy | **Fixed** | New `/privacy`, linked in the footer and next to the contact form's submit button. |
| 2 | Terms & conditions | N/A | Not needed for a portfolio with no service, accounts or sales (owner's choice). Content-use terms already live at `/ai-policy`. |
| 3 | Cookie policy | Pass | No cookies; covered in the privacy policy. |
| 4 | Cookie consent | Pass | No cookies or tracking, so no banner is needed. The theme choice in local storage is user-requested and stays on the device. |
| 5 | Refund policy | N/A | Nothing is sold. |
| 6 | Form consent | **Fixed** | A notice above the submit button says how the details are used and links the privacy policy. |
| 7 | Only necessary data | Pass | Name, email, message; company optional. |
| 8 | Analytics tracking | Pass | None loaded. |
| 9 | Third-party embeds | Pass | None. Zero third-party requests on all 15 pages tested. |
| 10 | Accessibility | **Fixed** | axe found 2 issues; both fixed (below). Contrast, hit-target, text-scaling and motion audits pass in light and dark. |
| 11 | Alt text | Pass | No `<img>` without alt. |
| 12 | Colour contrast | Pass | 0 failures in light and dark mode. |
| 13 | Keyboard-friendly forms | Pass | Native inputs, visible labels, `role="alert"` errors, focus styles. |
| 14 | Clear button labels | Pass | No unnamed buttons or links. The new theme switch says its current state and what it switches to. |
| 15 | Remove fake reviews | **Action** | Three recommendations in `data/recommendations.ts` (Tiffany Calverley, Kate Cescon, Kevin P. Thompson) link to LinkedIn profiles. Confirm each is quoted word for word from a real recommendation. |
| 16 | Unsupported claims | **Action** | Confirm you can back these: "3 million unique visits a month" / "more than 140 countries" (`data/products.ts`, `data/seva.ts`, `data/experience.ts`, `data/caseStudies.ts`, `data/resume.ts`); "largest open-source multilingual dataset in the Sikh community" (`data/resume.ts`, verbatim from the PDF résumé). Keep the analytics screenshots or dataset comparisons on file. |
| 17 | Business details | Pass | A personal site, not a business. No phone or email is published; the contact form is the way in. |
| 18 | Image copyright | **Action** | Confirm you own or licensed the photos and logos in `public/` (portraits, project screenshots, organisation logos). |
| 19 | Applicable local laws | Pass | Covered by the privacy policy (GDPR/UK GDPR and CCPA rights, honoured for everyone). |
| 20 | Other legal risks | Note | The PDF résumé still contains your phone and email, by your choice. It is linked from `/resume`, so those details remain one click away. |

### Accessibility fixes in this branch

- **Links distinguishable without colour** (axe `link-in-text-block`): three
  inline links (`/about` → Products, `/products` → Contact, essay byline) were
  only underlined on hover. They are now always underlined.
- **Heading order** (axe `heading-order`): the value cards on `/seva` jumped
  from h1 to h3; they are now h2 with the same styling.
