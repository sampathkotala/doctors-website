import { doctorInfo, PHONE_NUMBER, PHONE_DISPLAY } from '../data/doctorInfo';
import Icon, { BookAppointmentButton } from './Icon';
import SectionHeader from './SectionHeader';

export default function Contact() {
  const { clinic } = doctorInfo;

  return (
    <section id="contact" className="section-block">
      <div className="section-container">
        <SectionHeader
          label="Contact"
          title="Get In Touch"
          description="Reach out to book an appointment or ask any questions about our services."
        />

        <div className="mx-auto mt-10 max-w-2xl">
          <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card">
            <div className="bg-gradient-brand px-6 py-8 text-center text-white">
              <p className="text-sm opacity-90">Call us directly to book</p>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="mt-2 block font-display text-3xl font-bold tracking-wide hover:underline sm:text-4xl"
              >
                {PHONE_DISPLAY}
              </a>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-dark">
                  <Icon name="location" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Address</p>
                  <p className="mt-1 break-words text-sm text-navy sm:text-base">{clinic.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-dark">
                  <Icon name="clock" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Hours</p>
                  <p className="mt-1 text-sm text-navy sm:text-base">{clinic.workingHours}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{clinic.consultationDays}</p>
                </div>
              </div>

              <BookAppointmentButton size="large" className="w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
