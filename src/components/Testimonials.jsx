import { doctorInfo } from '../data/doctorInfo';
import Icon, { StarRating } from './Icon';
import SectionHeader from './SectionHeader';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-block section-alt">
      <div className="section-container">
        <SectionHeader
          label="Reviews"
          title="Patient Testimonials"
          description="Hear from patients who have experienced our care firsthand."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {doctorInfo.testimonials.map((testimonial) => (
            <div key={testimonial.name} className="card flex flex-col">
              <div className="text-primary/30">
                <Icon name="quote" />
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <StarRating rating={testimonial.rating} />
                <p className="mt-2 font-display text-sm font-bold text-navy">{testimonial.name}</p>
                <p className="text-xs text-slate-400">{testimonial.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
