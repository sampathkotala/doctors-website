import { doctorInfo } from '../data/doctorInfo';
import SectionHeader from './SectionHeader';

function TimelineCard({ item }) {
  return (
    <div className="w-full rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm md:p-5">
      <h3 className="font-display text-base font-bold md:text-lg">{item.title}</h3>
      <p className="mt-1.5 break-words text-sm leading-relaxed text-slate-300">{item.institution}</p>
    </div>
  );
}

function YearBadge({ year }) {
  return (
    <span className="inline-flex min-w-[3.5rem] items-center justify-center rounded-full bg-gradient-brand px-3 py-1.5 text-xs font-bold tracking-wide text-white shadow-glow">
      {year}
    </span>
  );
}

export default function EducationTimeline() {
  return (
    <section id="education" className="section-block bg-gradient-dark text-white">
      <div className="section-container">
        <SectionHeader
          label="Qualifications"
          title="Education Timeline"
          description="A journey of academic excellence and specialized medical training."
          dark
        />

        <div className="mx-auto mt-10 max-w-3xl">
          {/* Mobile: badge left, card right — no overlap */}
          <div className="relative space-y-5 md:hidden">
            <div className="absolute bottom-2 left-[27px] top-2 w-0.5 bg-gradient-to-b from-primary-light to-secondary" />

            {doctorInfo.timeline.map((item) => (
              <div key={item.title} className="relative flex items-start gap-4">
                <div className="relative z-10 flex-shrink-0 pt-4">
                  <YearBadge year={item.year} />
                </div>
                <div className="min-w-0 flex-1">
                  <TimelineCard item={item} />
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: alternating left/right cards, year on center line */}
          <div className="relative hidden md:block">
            <div className="absolute bottom-0 left-1/2 top-0 w-0.5 -translate-x-px bg-gradient-to-b from-primary-light to-secondary" />

            <div className="space-y-8">
              {doctorInfo.timeline.map((item, index) => {
                const isLeft = index % 2 === 0;

                return (
                  <div
                    key={item.title}
                    className="grid grid-cols-[1fr_auto_1fr] items-center gap-6"
                  >
                    <div className={`flex ${isLeft ? 'justify-end pr-6' : 'justify-end pr-6'}`}>
                      {isLeft && <TimelineCard item={item} />}
                    </div>

                    <div className="relative z-10 flex justify-center px-1">
                      <YearBadge year={item.year} />
                    </div>

                    <div className={`flex ${!isLeft ? 'justify-start pl-6' : 'justify-start pl-6'}`}>
                      {!isLeft && <TimelineCard item={item} />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
