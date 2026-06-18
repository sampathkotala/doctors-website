import { useState, useEffect } from 'react';
import { doctorInfo, navLinks, PHONE_NUMBER } from '../data/doctorInfo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || isOpen
            ? 'border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-lg'
            : 'bg-transparent'
        }`}
      >
        <nav
          className="section-container flex h-16 items-center justify-between lg:h-[4.5rem]"
          aria-label="Main navigation"
        >
          <a href="#home" className="group flex min-w-0 items-center gap-3" onClick={closeMenu}>
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-xs font-bold text-white shadow-md transition-transform group-hover:scale-105">
              GG
            </div>
            <div className="min-w-0">
              <span className="block truncate font-display text-sm font-bold leading-tight text-navy sm:text-base">
                {doctorInfo.siteName}
              </span>
              <span className="hidden text-[11px] text-slate-500 sm:block">Visakhapatnam</span>
            </div>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <a href={`tel:${PHONE_NUMBER}`} className="btn-primary">
              Book Appointment
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-slate-200 text-navy lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-40 lg:hidden ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!isOpen}
      >
        <div
          className={`absolute inset-0 bg-navy/60 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={closeMenu}
        />

        <div
          className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5">
            <span className="font-display font-bold text-navy">Menu</span>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-50"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-4">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="flex min-h-[48px] items-center rounded-xl px-4 font-medium text-slate-700 hover:bg-primary/5 hover:text-primary-dark"
                    onClick={closeMenu}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-slate-100 p-4 pb-safe">
            <a href={`tel:${PHONE_NUMBER}`} className="btn-primary w-full" onClick={closeMenu}>
              Book Appointment
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
