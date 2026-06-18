import { doctorInfo } from '../data/doctorInfo';
import Icon from './Icon';
import SectionHeader from './SectionHeader';

export default function About() {
  return (
    <section id="about" className="section-block section-alt">
      <div className="section-container">
        <SectionHeader
          label="About"
          title="About the Doctor"
          description="Get to know the expertise and dedication behind your care."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-5 lg:gap-6">
          <div className="card-featured lg:col-span-2">
            <h3 className="font-display text-lg font-bold text-navy">Biography</h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {doctorInfo.biography}
            </p>
          </div>

          <div className="grid gap-5 lg:col-span-3 lg:grid-cols-2">
            <div className="card">
              <h3 className="font-display text-lg font-bold text-navy">Education</h3>
              <ul className="mt-4 space-y-3">
                {doctorInfo.education.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon name="check" />
                    </span>
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h3 className="font-display text-lg font-bold text-navy">Training Institutes</h3>
              <ul className="mt-4 space-y-3">
                {doctorInfo.certifications.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon name="check" />
                    </span>
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="card">
            <h3 className="font-display text-lg font-bold text-navy">Areas of Expertise</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {doctorInfo.expertise.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary-dark sm:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="font-display text-lg font-bold text-navy">Languages Spoken</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {doctorInfo.languages.map((lang) => (
                <span
                  key={lang}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
                >
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
