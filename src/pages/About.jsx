function About() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-4xl">
        <p className="text-xs font-black uppercase tracking-[0.26em] text-[var(--rx-accent)] sm:text-sm">
          About
        </p>

        <h1 className="mt-4 text-4xl font-black text-[var(--rx-text)] sm:text-5xl">
          The mission behind Revision X is simple.
        </h1>

        <p className="mt-6 text-base leading-8 text-[var(--rx-muted)] sm:text-lg">
          Revision X is built to help RGPV CSE students access notes, syllabus,
          schemes, PYQs, lectures, coding resources, and roadmaps in one
          organized place without wasting time searching across multiple
          platforms.
        </p>

        <p className="mt-5 text-base leading-8 text-[var(--rx-subtle)]">
          The internet already has thousands of resources. The goal of Revision
          X is to organize the useful ones in a clean, simple, and
          distraction-free way.
        </p>
      </div>

      <div className="mt-14 grid gap-10 border-y border-[var(--rx-border)] py-12 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">
            Built around the RGPV ecosystem
          </h2>

          <p className="mt-4 leading-8 text-[var(--rx-subtle)]">
            Content will be structured semester-wise according to the RGPV
            syllabus and exam pattern so students can quickly find relevant
            study material and preparation resources.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold">What’s coming next</h2>

          <p className="mt-4 leading-8 text-[var(--rx-subtle)]">
            Subject-wise notes, official scheme PDFs, curated lecture playlists,
            coding tracks, placement preparation resources, revision pages, and
            community-driven updates.
          </p>
        </div>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-[var(--rx-border)] p-6">
          <h3 className="text-lg font-bold">Organized Resources</h3>

          <p className="mt-3 leading-7 text-[var(--rx-subtle)]">
            Notes, PYQs, lectures, and important links arranged in a clean and
            structured format.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--rx-border)] p-6">
          <h3 className="text-lg font-bold">Student First</h3>

          <p className="mt-3 leading-7 text-[var(--rx-subtle)]">
            No unnecessary clutter — only practical and useful resources that
            actually help students learn and revise better.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--rx-border)] p-6">
          <h3 className="text-lg font-bold">Beyond Academics</h3>

          <p className="mt-3 leading-7 text-[var(--rx-subtle)]">
            Along with academics, Revision X also aims to support coding,
            placements, and long-term skill development.
          </p>
        </div>
      </div>

      <div className="mt-14 rounded-3xl border border-[var(--rx-border)] bg-[var(--rx-card)] p-8">
        <p className="text-lg font-semibold text-[var(--rx-text)] sm:text-xl">
          “Less searching. More studying.”
        </p>

        <p className="mt-4 leading-8 text-[var(--rx-subtle)]">
          The purpose of Revision X is simple — save students time and make
          learning more accessible, organized, and efficient.
        </p>
      </div>
    </section>
  )
}

export default About