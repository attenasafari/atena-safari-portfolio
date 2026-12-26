import type { MessagingChapter } from "@/data/cases";

export function MessagingTone({ chapter }: { chapter: MessagingChapter }) {
  return (
    <section id="messaging-tone" aria-labelledby="messaging-tone-heading" className="mt-12 space-y-6">
      <div>
        <h2 id="messaging-tone-heading" className="font-display text-3xl text-[var(--navy)]">
          Messaging and tone
        </h2>
        <p className="mt-2 max-w-2xl text-[var(--ink-muted)]">{chapter.intro}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-[1.35rem] bg-[var(--bg-warm)] p-5">
          <h3 className="font-display text-2xl text-[var(--navy)]">Method</h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--ink-muted)]">
            {chapter.method.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-[1.35rem] bg-[var(--bg-warm)] p-5">
          <h3 className="font-display text-2xl text-[var(--navy)]">Design principles</h3>
          <ul className="mt-3 space-y-3">
            {chapter.principles.map((principle) => (
              <li key={principle.title}>
                <p className="text-sm font-semibold text-[var(--navy)]">{principle.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-[var(--ink-muted)]">{principle.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <h3 className="font-display text-2xl text-[var(--navy)]">Before and after copy</h3>
        {chapter.examplesNote ? <p className="mt-1 text-sm text-[var(--ink-muted)]">{chapter.examplesNote}</p> : null}
        <ul className="mt-4 grid gap-4">
          {chapter.examples.map((example) => (
            <li key={example.label} className="overflow-hidden rounded-[1.35rem] bg-[var(--bg-warm)]">
              <p className="px-4 py-3 text-sm font-semibold text-[var(--navy)]">{example.label}</p>
              <div className="grid sm:grid-cols-2">
                <div className="px-4 pb-4">
                  <p className="text-sm text-[var(--ink-soft)]">Before</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">“{example.before}”</p>
                </div>
                <div className="bg-[#e7f4f1] px-4 pb-4 pt-0 sm:pt-0">
                  <p className="text-sm text-[var(--ink-soft)]">After</p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--navy)]">“{example.after}”</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
