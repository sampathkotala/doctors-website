import { doctorInfo } from '../data/doctorInfo';
import Icon from './Icon';
import SectionHeader from './SectionHeader';

export default function WhyChoose() {
  return (
    <section id="why-choose" className="section-block section-alt">
      <div className="section-container">
        <SectionHeader
          label="Why Us"
          title="Why Choose This Doctor"
          description="Trusted care built on experience, compassion, and modern medicine."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {doctorInfo.whyChoose.map((item) => (
            <div
              key={item.title}
              className="card flex items-start gap-4 sm:flex-col sm:items-center sm:text-center"
            >
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary-dark sm:mx-auto sm:h-14 sm:w-14">
                <Icon name={item.icon} />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-sm font-bold text-navy sm:text-base">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500 sm:text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
