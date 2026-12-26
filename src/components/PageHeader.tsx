type PageHeaderProps = {
  title: string;
  description: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="mx-auto w-full max-w-[var(--content-max)] px-[var(--page-pad)] pb-8 pt-6 sm:pt-10">
      <h1 className="display max-w-3xl text-5xl text-[var(--navy)] sm:text-6xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--ink-muted)]">{description}</p>
    </header>
  );
}
