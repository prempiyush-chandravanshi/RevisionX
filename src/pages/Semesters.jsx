import { semesters } from "../data/content"
import SupportSection from "../components/SupportSection"

function Semesters() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-black uppercase tracking-[0.26em] text-[var(--rx-accent)] sm:text-sm">CSE Semesters</p>
        <h1 className="mt-4 text-4xl font-black text-[var(--rx-text)] sm:text-5xl">CSE 1st Sem to CSE 8th Sem</h1>
        <p className="mt-5 text-base leading-8 text-[var(--rx-muted)] sm:text-lg">
          Har semester ke andar scheme, syllabus, notes, PYQs, lectures, one shot sab available hai !
        </p>
        <p className="mt-3 text-base leading-8 text-[var(--rx-muted)] sm:text-lg">
          Kuch missing ho ya suggestion dena ho, support section se reach out kar sakte ho.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {semesters.map((semester) => (
          <a
            key={semester.number}
            href={`#/semester/${semester.number}`}
            className="rx-card-hover group rounded-xl border border-[var(--rx-border)] bg-[var(--rx-surface)] p-5 hover:border-[color-mix(in_srgb,var(--rx-accent)_70%,transparent)]"
          >
            <p className="text-sm font-black text-[var(--rx-accent)]">Semester {semester.number}</p>
            <h2 className="mt-3 text-xl font-black text-[var(--rx-text)]">{semester.title}</h2>
            <p className="mt-4 text-sm leading-6 text-[var(--rx-subtle)] sm:min-h-24">{semester.focus}</p>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-[var(--rx-secondary)]">
              {semester.subjects.length} subjects
            </p>
            <span className="mt-6 inline-block text-sm font-black text-[var(--rx-text)] group-hover:text-[var(--rx-accent)]">Open semester</span>
          </a>
        ))}
      </div>

      <SupportSection compact />
    </section>
  )
}

export default Semesters
