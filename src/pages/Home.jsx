import { useMemo, useState } from "react"
import SupportSection from "../components/SupportSection"
import { latestResources, semesters, skillTracks } from "../data/content"

function buildSearchResults() {
  const semesterResults = semesters.flatMap((semester) => [
    {
      title: semester.title,
      type: "Semester",
      description: semester.focus,
      href: `#/semester/${semester.number}`,
      keywords: `${semester.title} ${semester.focus} scheme syllabus notes pyq roadmap`,
    },
    ...semester.subjects.map((subject) => ({
      title: subject.name,
      type: `Sem ${semester.number}`,
      description: `${subject.units.join(", ")} resources, notes, PYQs and playlist.`,
      href: `#/semester/${semester.number}`,
      keywords: `${subject.name} ${subject.units.join(" ")} notes syllabus pyq playlist one shot sem ${semester.number}`,
    })),
  ])

  const skillResults = skillTracks.map((track) => ({
    title: track.title,
    type: "Skill",
    description: track.description,
    href: "#/skills",
    keywords: `${track.title} ${track.topics.join(" ")} ${Object.keys(track.links).join(" ")}`,
  }))

  return [...semesterResults, ...skillResults]
}

function Home() {
  const [query, setQuery] = useState("")
  const allResults = useMemo(() => buildSearchResults(), [])
  const normalizedQuery = query.trim().toLowerCase()
  const results = normalizedQuery
    ? allResults.filter((result) => result.keywords.toLowerCase().includes(normalizedQuery)).slice(0, 6)
    : []

  return (
    <div className="bg-[var(--rx-bg)]">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-4xl">
          <p className="mb-6 text-xs font-black uppercase tracking-[0.26em] text-[var(--rx-accent)] sm:text-sm">Built by an RGPV Student, for RGPV Students</p>
          <h1 className="max-w-4xl text-4xl font-black leading-[1.05] text-[var(--rx-text)] sm:text-6xl lg:text-7xl">
            One Place for Every RGPV CSE Student
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-8 text-[var(--rx-muted)] sm:text-xl">
            Notes, Syllabus, PYQs, Coding Resources, Roadmaps & Best YouTube Lectures - all in one place.
Revision X is built for RGPV students who want quick access to reliable study resources without wasting hours searching online.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#/semesters" className="rx-action rounded-md bg-[var(--rx-secondary)] px-6 py-3.5 text-center text-sm font-black text-[var(--rx-contrast)] hover:bg-[var(--rx-accent)]">
              Explore Semesters
            </a>
            <a href="#/skills" className="rx-action rounded-md border border-[var(--rx-border-strong)] px-6 py-3.5 text-center text-sm font-black text-[var(--rx-text)] hover:border-[var(--rx-secondary)] hover:text-[var(--rx-secondary)]">
              Start Coding Skills
            </a>
          </div>

          <div className="mt-8 rounded-xl border border-[var(--rx-border)] bg-[var(--rx-surface)] p-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search DBMS notes, sem 4 PYQ, DSA playlist..."
                className="min-h-12 flex-1 rounded-md border border-[var(--rx-border)] bg-[var(--rx-surface-deep)] px-4 text-sm text-[var(--rx-text)] outline-none placeholder:text-[var(--rx-faint)] focus:border-[var(--rx-accent)]"
              />
              <button type="button" className="rx-action rounded-md bg-[var(--rx-accent)] px-5 py-3 text-sm font-black text-[var(--rx-contrast)]">
                {results.length ? `${results.length} found` : "Search"}
              </button>
            </div>

            {results.length > 0 && (
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {results.map((result) => (
                  <a key={`${result.type}-${result.title}`} href={result.href} className="rx-card-hover rounded-md border border-[var(--rx-border)] bg-[var(--rx-surface-deep)] p-4 hover:border-[var(--rx-accent)]">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--rx-secondary)]">{result.type}</p>
                    <h2 className="mt-2 font-black text-[var(--rx-text)]">{result.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-[var(--rx-subtle)]">{result.description}</p>
                  </a>
                ))}
              </div>
            )}

            {normalizedQuery && results.length === 0 && (
              <div className="mt-3 rounded-md border border-dashed border-[var(--rx-border-strong)] p-4 text-center text-sm text-[var(--rx-subtle)]">
                No result found. Try subject code, semester number, notes, PYQ, or playlist.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--rx-border)] bg-[var(--rx-surface)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[var(--rx-secondary)] sm:text-sm">Why Revision X</p>
            <h2 className="mt-4 text-3xl font-black text-[var(--rx-text)] sm:text-4xl">RGPV notes download nhi ho rhe ?<br/><br/>koi baat nhi why fear when Revision X is here </h2>
          </div>
          <div className="space-y-6 text-base leading-8 text-[var(--rx-muted)]">
            <p>
              Pehle bahut students random websites se notes download karte the. Jab woh sites kaam nahi karti, semester preparation ruk jati hai. Revision X ka goal hai ki RGPV CSE branch ka clean, updated aur organized resource system ban sake.
            </p>
            <p>
              Yahan har semester ke liye scheme, syllabus, subject-wise notes, PYQs, YouTube lecture playlists aur roadmap sab kuchh milega.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-[var(--rx-secondary)] sm:text-sm">Latest resources</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {latestResources.map((resource) => (
              <a key={resource.title} href={resource.href} className="rx-card-hover rounded-xl border border-[var(--rx-border)] bg-[var(--rx-surface)] p-5 hover:border-[var(--rx-accent)]">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--rx-accent)]">{resource.type}</p>
                <h3 className="mt-3 text-lg font-black">{resource.title}</h3>
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {["RGPV CSE focused", "Semester wise roadmap", "Best teacher playlists"].map((item) => (
            <div key={item} className="border-l border-[color-mix(in_srgb,var(--rx-accent)_50%,transparent)] pl-5">
              <h3 className="text-xl font-bold">{item}</h3>
              <p className="mt-3 leading-7 text-[var(--rx-subtle)]">
                Clean navigation, actual academic flow, aur resources ko subject ke hisab se arrange karne ke liye ready structure.
              </p>
            </div>
          ))}
        </div>
      </section>

      <SupportSection />
    </div>
  )
}

export default Home
