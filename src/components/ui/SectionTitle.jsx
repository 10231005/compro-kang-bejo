import ScrollReveal from './ScrollReveal';

export default function SectionTitle({
  badge,
  title,
  subtitle,
  center = true,
  light = false,
  delay = 0,
}) {
  return (
    <ScrollReveal delay={delay} className={`mb-12 ${center ? 'text-center' : ''}`}>
      {badge && (
        <span className={`inline-flex items-center gap-1.5 text-xs font-heading font-semibold px-3 py-1.5 rounded-full uppercase tracking-widest mb-4
          ${light ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
          {badge}
        </span>
      )}
      <h2 className={`font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight mb-4
        ${light ? 'text-white' : 'text-charcoal'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`font-body text-lg max-w-2xl leading-relaxed ${center ? 'mx-auto' : ''}
          ${light ? 'text-white/70' : 'text-charcoal/60'}`}>
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
