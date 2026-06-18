import { doctorInfo } from '../data/doctorInfo';
import Icon from './Icon';
import SectionHeader from './SectionHeader';

export default function Experience() {
  const { experience, publications } = doctorInfo;

  const stats = [
    { value: '3', label: 'Medical Degrees' },
    { value: `${experience.workHistory.length}`, label: 'Clinical Roles' },
    { value: `${publications.length}`, label: 'Publications' },
    { value: `${experience.totalYears}+`, label: 'Years in Medicine' },
  ];

  return (
    <section id="experience" className="section-block">
      <div className="section-container">
        <SectionHeader
          label="Experience"
          title="Professional Journey"
          description="Academic training and clinical roles at premier institutes across India."
        />

        <div className="mt-10 grid-stats">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <p className="font-display text-3xl font-extrabold text-gradient sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="card">
            <h3 className="font-display text-lg font-bold text-navy">Work History</h3>
            <ul className="mt-5 space-y-3">
              {experience.workHistory.map((job) => (
                <li
                  key={`${job.institution}-${job.period}`}
                  className="rounded-xl border border-slate-100 bg-slate-50/80 p-4"
                >
                  <p className="font-semibold text-navy">{job.role}</p>
                  <p className="mt-0.5 text-sm text-slate-600">{job.department}</p>
                  <p className="mt-1 text-sm font-medium text-primary-dark">{job.institution}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                    <Icon name="calendar" className="h-4 w-4 flex-shrink-0" />
                    {job.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <div className="card-featured">
              <h3 className="font-display text-lg font-bold text-navy">Current Practice</h3>
              <ul className="mt-4 space-y-3">
                {experience.currentPractice.map((practice) => (
                  <li
                    key={practice.name}
                    className="rounded-xl border border-primary/10 bg-primary/5 p-4"
                  >
                    <p className="font-semibold text-navy">{practice.name}</p>
                    <p className="mt-1 text-sm text-slate-600">{practice.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h3 className="font-display text-lg font-bold text-navy">Institutions</h3>
              <ul className="mt-4 space-y-2">
                {experience.institutions.map((institution) => (
                  <li key={institution} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="mt-0.5 text-primary">
                      <Icon name="location" />
                    </span>
                    <span className="min-w-0 break-words">{institution}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-5 card">
          <h3 className="font-display text-lg font-bold text-navy">Publications</h3>
          <ul className="mt-5 space-y-4">
            {publications.map((pub) => (
              <li key={pub.title} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                <span
                  className={`inline-block rounded-full px-3 py-0.5 text-xs font-semibold ${
                    pub.status === 'Published'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {pub.status}
                </span>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-800">{pub.title}</p>
                <p className="mt-1 text-xs italic text-slate-500">{pub.journal}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
