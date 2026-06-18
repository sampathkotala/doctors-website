import { doctorInfo } from '../data/doctorInfo';
import { BookAppointmentButton } from './Icon';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-mesh-light pt-16 lg:pt-20">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(244,250,250,0.8))]" />

      <div className="section-container relative pb-14 pt-8 sm:pb-20 sm:pt-12 lg:pb-28 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <span className="section-eyebrow">Trusted Gastro & Liver Care</span>

            <h1
              className="mt-4 font-display font-extrabold leading-[1.1] tracking-tight text-navy"
              style={{ fontSize: 'clamp(1.75rem, 5.5vw, 3.25rem)' }}
            >
              {doctorInfo.name}
            </h1>

            <p className="mt-3 text-base font-semibold text-primary-dark sm:text-lg">
              {doctorInfo.qualification}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card">
                <p className="font-display text-2xl font-bold text-primary-dark">
                  {doctorInfo.experienceYears}+
                </p>
                <p className="text-xs text-slate-500">Years Experience</p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card">
                <p className="font-display text-2xl font-bold text-primary-dark">DM</p>
                <p className="text-xs text-slate-500">SGPGI Trained</p>
              </div>
            </div>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base lg:mx-0">
              {doctorInfo.intro}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <BookAppointmentButton size="large" className="w-full sm:w-auto" />
              <a href="#about" className="btn-secondary w-full sm:w-auto">
                Learn More
              </a>
            </div>
          </div>

          <div className="order-1 flex justify-center lg:order-2">
            <div className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[400px]">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-brand opacity-20 blur-2xl" />
              <div className="absolute -right-3 -top-3 h-24 w-24 rounded-full border-4 border-primary/20" />
              <div className="absolute -bottom-3 -left-3 h-16 w-16 rounded-2xl bg-secondary/10" />

              <div className="relative overflow-hidden rounded-[1.75rem] border-4 border-white shadow-hero">
                <img
                  src={doctorInfo.photo}
                  alt={`${doctorInfo.name} – Professional Photo`}
                  className="aspect-square w-full object-cover object-top"
                  loading="eager"
                />
              </div>

              <div className="absolute -bottom-4 left-4 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card sm:-bottom-5 sm:left-6 sm:px-5">
                <p className="font-display text-xl font-bold text-primary-dark sm:text-2xl">
                  {doctorInfo.heroBadge.value}
                </p>
                <p className="text-[11px] font-medium text-slate-500 sm:text-xs">
                  {doctorInfo.heroBadge.label}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
