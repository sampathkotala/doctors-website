export default function SectionHeader({ label, title, description, center = true, dark = false }) {
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {label && (
        <span
          className={
            dark
              ? 'inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary-light'
              : 'section-eyebrow'
          }
        >
          {label}
        </span>
      )}
      <h2 className={`section-heading ${label ? 'mt-3' : ''} ${dark ? '!text-white' : ''}`}>
        {title}
      </h2>
      {description && (
        <p className={`section-subheading ${dark ? '!text-slate-300' : ''}`}>{description}</p>
      )}
    </div>
  );
}
