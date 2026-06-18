import { PHONE_NUMBER, PHONE_DISPLAY } from '../data/doctorInfo';
import Icon from './Icon';

export default function FloatingCallButton() {
  return (
    <a
      href={`tel:${PHONE_NUMBER}`}
      className="fixed right-4 z-40 flex min-h-[52px] animate-pulse-soft items-center gap-2 rounded-full bg-gradient-brand px-5 py-3 text-sm font-semibold text-white shadow-glow transition-transform active:scale-95 lg:hidden"
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom, 1rem))' }}
      aria-label={`Call to book appointment: ${PHONE_DISPLAY}`}
    >
      <Icon name="phone" />
      <span>Call Now</span>
    </a>
  );
}
