'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { nav, site } from '@/data/site';

/**
 * Site navigation. This is the one place translucent material is used: per the
 * HIG, glass belongs to the functional layer floating above content, never to
 * the content layer itself.
 *
 * Every control carries the 44pt minimum target and a press state.
 */
export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) => {
    const current = pathname.replace(/\/$/, '') || '/';
    const target = href.replace(/\/$/, '') || '/';
    return target === current || (href !== '/' && current.startsWith(target));
  };

  // Route change closes the menu — without this it would stay open behind the
  // new page after a client-side navigation.
  useEffect(() => setOpen(false), [pathname]);

  // The scroll edge only matters once content is passing under the nav, and
  // it fades toward the page colour, so it stays off over the dark hero band.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector('.hero-dark')?.getBoundingClientRect();
      setScrolled(window.scrollY > 24 && !(hero && hero.top < 96 && hero.bottom > 0));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!menuRef.current?.contains(t) && !toggleRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className={`scroll-edge ${scrolled ? 'is-active' : ''}`} aria-hidden="true" />
      <nav className="container-x mt-4" aria-label="Main navigation">
        <div className="glass rounded-full pl-3 pr-2.5 sm:pl-4 py-2 flex items-center justify-between">
          <Link
            href="/"
            className="group flex items-center min-h-11 gap-3 min-w-0 btn-press"
            aria-label="Jasvant Dosanjh, home"
          >
            <Logo emblemSize={34} className="gap-2.5" />
          </Link>

          <ul className="hidden lg:flex items-center gap-0.5" role="list">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={[
                    'inline-flex items-center min-h-11 px-3 rounded-full whitespace-nowrap type-subhead font-medium tracking-tight transition-colors btn-press',
                    isActive(item.href)
                      ? 'text-white bg-white/10'
                      : 'text-white/75 hover:text-white hover:bg-white/[0.06]',
                  ].join(' ')}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle />
            <Link
              href="/resume"
              className="hidden xl:inline-flex items-center min-h-11 gap-1.5 rounded-full border border-white/20 px-4 type-footnote font-medium text-white/80 hover:text-white hover:border-white/40 transition-colors btn-press"
            >
              Résumé
            </Link>
            <Link
              href="/contact"
              data-magnetic="0.25"
              className="hidden sm:inline-flex items-center min-h-11 gap-2 rounded-full bg-kesari-400 text-navy-950 px-4 type-footnote font-semibold hover:bg-kesari-300 transition-colors btn-press"
            >
              Let’s talk
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden grid place-items-center h-11 w-11 rounded-full text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <line x1="3" y1="7" x2="21" y2="7" className={`burger-bar ${open ? 'is-open-top' : ''}`} />
                <line x1="3" y1="12" x2="21" y2="12" className={`burger-bar ${open ? 'is-open-mid' : ''}`} />
                <line x1="3" y1="17" x2="21" y2="17" className={`burger-bar ${open ? 'is-open-bottom' : ''}`} />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={menuRef}
          id="mobile-menu"
          className={`lg:hidden mobile-menu mt-2 glass rounded-[1.75rem] p-2 ${open ? 'is-open' : ''}`}
          {...(!open ? { inert: '' as unknown as boolean } : {})}
        >
          <ul className="flex flex-col" role="list">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={[
                    'flex items-center min-h-11 px-4 rounded-[1.25rem] type-subhead font-medium transition-colors btn-press',
                    isActive(item.href) ? 'text-white bg-white/10' : 'text-white/80 hover:bg-white/10',
                  ].join(' ')}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="p-2">
              <Link
                href="/contact"
                className="flex items-center justify-center min-h-11 rounded-xl bg-kesari-400 text-navy-950 px-4 font-medium btn-press"
              >
                Let’s talk
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export { site };
