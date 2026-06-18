import { doctorInfo } from '../data/doctorInfo';
import SectionHeader from './SectionHeader';
import Icon from './Icon';

export default function Services() {
  return (
    <section id="services" className="section-block">
      <div className="section-container">
        <SectionHeader
          label="Services"
          title="Our Services"
          description="Comprehensive gastroenterology services tailored to your health needs."
        />

        <div className="mt-10 grid-cards-3">
          {doctorInfo.services.map((service) => (
            <div key={service.title} className="group card-featured">
              <div className="icon-box transition-transform duration-300 group-hover:scale-105">
                <Icon name={service.icon} />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-navy">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
