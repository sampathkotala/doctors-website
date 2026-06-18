import { doctorInfo, navLinks, PHONE_NUMBER, PHONE_DISPLAY } from '../data/doctorInfo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-slate-400">
      <div className="section-container py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-xs font-bold text-white">
                GG
              </div>
              <div>
                <p className="font-display font-bold text-white">{doctorInfo.siteName}</p>
                <p className="text-xs text-slate-500">{doctorInfo.name}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              {doctorInfo.qualification}. Committed to your digestive health and well-being.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">Quick Links</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm transition-colors hover:text-primary-light">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href={`tel:${PHONE_NUMBER}`} className="font-medium text-white hover:text-primary-light">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="break-words">{doctorInfo.clinic.address}</li>
              <li>{doctorInfo.clinic.workingHours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8 text-center text-xs text-slate-500">
          <p>
            &copy; {currentYear} {doctorInfo.siteName}. All rights reserved.
          </p>
          <p className="mt-2">
            Designed and developed by{' '}
            <span className="text-slate-400">Sampath Kotala</span>
            {' · '}
            <a href="tel:+917901438449" className="transition-colors hover:text-primary-light">
              Ph: 79014 38449
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
