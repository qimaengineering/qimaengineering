interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="bg-gradient-hero text-primary-foreground">
      <div className="container-tight py-20 md:py-28">
        {eyebrow && (
          <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent-soft">
            {eyebrow}
          </p>
        )}
        <h1 className="text-balance text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lg text-primary-foreground/75">{description}</p>
        )}
      </div>
    </section>
  );
}
