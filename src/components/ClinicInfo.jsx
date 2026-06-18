import { doctorInfo, PHONE_NUMBER, PHONE_DISPLAY } from '../data/doctorInfo';
import Icon from './Icon';
import SectionHeader from './SectionHeader';

export default function ClinicInfo() {
  const { clinic } = doctorInfo;

  const details = [
    { icon: 'location', label: 'Address', value: clinic.address },
    { icon: 'clock', label: 'Working Hours', value: clinic.workingHours },
    { icon: 'calendar', label: 'Consultation Days', value: clinic.consultationDays },
    { icon: 'phone', label: 'Phone', value: PHONE_DISPLAY },
    ...(clinic.email ? [{ icon: 'mail', label: 'Email', value: clinic.email }] : []),
  ];

  return (
    <section id="clinic" className="section-block">
      <div className="section-container">
        <SectionHeader
          label="Visit Us"
          title="Clinic Information"
          description="Visit us at our clinic for expert consultation and care."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-5 lg:gap-6">
          <div className="card-featured lg:col-span-3">
            <h3 className="font-display text-xl font-bold text-primary-dark">{clinic.name}</h3>
            {clinic.role && (
              <p className="mt-1 text-sm font-medium text-slate-500">{clinic.role}</p>
            )}
            <ul className="mt-6 space-y-4">
              {details.map((detail) => (
                <li key={detail.label} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-dark">
                    <Icon name={detail.icon} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {detail.label}
                    </p>
                    {detail.label === 'Phone' ? (
                      <a href={`tel:${PHONE_NUMBER}`} className="break-all text-sm text-navy hover:text-primary-dark sm:text-base">
                        {detail.value}
                      </a>
                    ) : detail.label === 'Email' ? (
                      <a href={`mailto:${detail.value}`} className="break-all text-sm text-navy hover:text-primary-dark sm:text-base">
                        {detail.value}
                      </a>
                    ) : (
                      <p className="break-words text-sm text-navy sm:text-base">{detail.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-center rounded-2xl bg-gradient-dark p-6 text-center text-white shadow-hero lg:col-span-2 lg:p-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
              <Icon name="phone" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold">Need an Appointment?</h3>
            <p className="mt-2 text-sm text-slate-300">
              Call us now to schedule your consultation.
            </p>
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="mt-6 inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-full bg-white font-bold text-primary-dark shadow-lg transition-transform active:scale-95 sm:hover:scale-105"
            >
              <Icon name="phone" />
              Call Now
            </a>
            <p className="mt-3 text-sm text-primary-light">{PHONE_DISPLAY}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
