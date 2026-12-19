import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { pageGraph, pageMetadata, type PageDescriptor } from '@/lib/site-metadata';

const page: PageDescriptor = {
  path: '/privacy',
  title: 'Privacy Policy',
  description:
    'What jasvant.me collects (only what you type into the contact form), where it goes, and how to have it deleted. No cookies, no tracking, no ads.',
  keywords: ['privacy policy', 'contact form privacy', 'no cookies', 'no tracking', 'data deletion'],
};

export const metadata = pageMetadata(page);

const lastUpdated = 'December 19, 2026';

/** Plain-language sections, in the order a reader is likely to ask the questions. */
const sections: { title: string; body: string[] }[] = [
  {
    title: 'The short version',
    body: [
      'This is a personal portfolio. It has no accounts, no ads, no analytics, no tracking pixels and no cookies. The only personal information it collects is what you choose to type into the contact form.',
    ],
  },
  {
    title: 'The contact form',
    body: [
      'If you send a message, the form collects your name, your email address, your company if you give one, and your message. I use them only to read and reply to your message. I do not add you to a mailing list, sell or share your details, or use them for marketing.',
      'The form is sent from this site’s server through Resend (resend.com), an email delivery service, which delivers it to my inbox as an email. Resend handles it under its own privacy terms. Your message then sits in my email account like any other email.',
    ],
  },
  {
    title: 'Hosting and logs',
    body: [
      'The site is hosted on Cloudflare. Like any web host, Cloudflare processes technical data such as your IP address and browser type to deliver pages and block attacks. I do not use that data to identify you, and I do not run any analytics of my own.',
    ],
  },
  {
    title: 'Cookies and storage',
    body: [
      'The site sets no cookies. If you pick light or dark mode with the theme switch, that choice is saved in your own browser (local storage, key “theme”) so the site remembers it. It never leaves your device. Clearing your browser data removes it.',
      'Fonts and images are served from this site, so loading a page does not contact Google or any other third party.',
    ],
  },
  {
    title: 'Children',
    body: [
      'This site is not directed at children under 13, and I do not knowingly collect information from them. If you believe a child has sent me a message, tell me and I will delete it.',
    ],
  },
  {
    title: 'How long I keep messages',
    body: [
      'I keep contact messages only as long as they are useful for the conversation, and I delete them on request.',
    ],
  },
  {
    title: 'Your choices',
    body: [
      'You can ask me what I hold about you, ask me to correct it, or ask me to delete it. Depending on where you live (for example under the GDPR in the EU and UK, or the CCPA in California) you may have further rights, and you can complain to your local data-protection authority. I will honour these requests wherever you live.',
    ],
  },
  {
    title: 'Changes',
    body: [
      'If this policy changes, I will update it here and change the date at the top.',
    ],
  },
];

export default function Privacy() {
  return (
    <>
      <JsonLd data={pageGraph(page)} />

      <section className="pt-36 sm:pt-48 pb-8">
        <div className="container-x max-w-3xl">
          <p className="eyebrow">Privacy</p>
          <h1 className="mt-4 type-display-2 text-navy-900">Privacy Policy</h1>
          <p className="mt-4 type-mono-sm text-ink-500">Last updated {lastUpdated}</p>
        </div>
      </section>

      <section className="container-x max-w-3xl mt-8 mb-8">
        <div className="grid gap-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="type-title-4 text-navy-900">{s.title}</h2>
              {s.body.map((p) => (
                <p key={p.slice(0, 32)} className="mt-3 type-body leading-relaxed text-ink-700">
                  {p}
                </p>
              ))}
            </div>
          ))}
          <div>
            <h2 className="type-title-4 text-navy-900">Contact</h2>
            <p className="mt-3 type-body leading-relaxed text-ink-700">
              For any privacy question or request, including deletion, use the{' '}
              <Link href="/contact" className="text-navy-700 underline underline-offset-4">
                contact form
              </Link>{' '}
              and say what you would like me to do.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
