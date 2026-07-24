import { useState } from "react"
import YouTubePlaylistPlayer from "../components/YouTubePlaylistPlayer"
import { semesters } from "../data/content"
import { getYouTubeResource } from "../utils/youtube"

const subjectResourceButtons = [
  { key: "notes", label: "Notes", primary: true },
  { key: "pyqs", label: "PYQs" },
  { key: "shivani", label: "Shivani" },
  { key: "playlist", label: "Playlist", playable: true },
  { key: "oneShot", label: "One-shot", playable: true },
]

const subjectFilters = [
  { key: "all", label: "All" },
  { key: "ready", label: "Ready" },
  { key: "notes", label: "Notes" },
  { key: "pyqs", label: "PYQs" },
  { key: "shivani", label: "Shivani" },
  { key: "playlist", label: "Playlist" },
]

function ResourceButton({ href, children, primary = false, onPlay }) {
  const isReady = Boolean(href)
  const readyClass = primary
    ? "border-[var(--rx-secondary)] bg-[var(--rx-secondary)] text-[var(--rx-contrast)] hover:bg-[var(--rx-accent)]"
    : "border-[var(--rx-border-strong)] bg-[var(--rx-surface-raised)] text-[var(--rx-text)] hover:border-[var(--rx-secondary)]"
  const disabledClass = "cursor-default border-dashed border-[var(--rx-border)] bg-transparent text-[var(--rx-faint)]"
  const className = `rx-action inline-flex min-h-11 appearance-none items-center justify-center rounded-md border px-3 py-2 text-center text-xs font-bold leading-normal antialiased sm:min-h-9 ${
    isReady ? `cursor-pointer ${readyClass}` : disabledClass
  }`
  const content = isReady ? children : `${children} soon`

  if (!isReady) {
    return (
      <button type="button" className={className}>
        {content}
      </button>
    )
  }

  if (onPlay) {
    return (
      <button
        type="button"
        onClick={onPlay}
        className={className}
      >
        {content}
      </button>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={className}
    >
      {content}
    </a>
  )
}

function getSubjectTitle(name) {
  const match = name.match(/^([A-Z]{2}\d{3}(?:\([A-Z]\))?)\s*-\s*(.+)$/)
  return match ? { code: match[1].trim(), title: match[2].trim() } : { code: "", title: name.trim() }
}

function getSearchText(subjectItem) {
  return [
    subjectItem.name,
    subjectItem.units.join(" "),
    ...subjectResourceButtons
      .filter((resource) => Boolean(subjectItem.links[resource.key]))
      .map((resource) => resource.label),
  ].join(" ").toLowerCase()
}

function hasResource(subjectItem, filterKey) {
  if (filterKey === "all") return true
  if (filterKey === "ready") {
    return subjectResourceButtons.some((resource) => Boolean(subjectItem.links[resource.key]))
  }

  return Boolean(subjectItem.links[filterKey])
}

function readChecklist(key) {
  try {
    if (typeof window === "undefined") return []
    return JSON.parse(window.localStorage.getItem(key)) || []
  } catch {
    return []
  }
}

function UnitChecklist({ units, storageKey }) {
  const [doneUnits, setDoneUnits] = useState(() => readChecklist(storageKey))
  const [isOpen, setIsOpen] = useState(false)

  function toggleUnit(unit) {
    setDoneUnits((current) => {
      const next = current.includes(unit)
        ? current.filter((item) => item !== unit)
        : [...current, unit]

      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next))
      } catch {
        // Progress still works for this page load if storage is unavailable.
      }

      return next
    })
  }

  const completed = doneUnits.filter((unit) => units.includes(unit)).length
  const progress = units.length ? Math.round((completed / units.length) * 100) : 0

  return (
    <div className="mt-3 rounded-md border border-[var(--rx-border)] bg-[var(--rx-surface-deep)] px-3 py-2.5">
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="flex min-h-9 w-full items-center justify-between gap-3 text-left"
        aria-expanded={isOpen}
      >
        <span>
          <span className="block text-[11px] font-black uppercase tracking-[0.14em] text-[var(--rx-accent)]">Study checklist</span>
          <span className="block text-[11px] font-bold text-[var(--rx-faint)]">{completed}/{units.length} done</span>
        </span>
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-[var(--rx-border-strong)] text-xs font-black text-[var(--rx-subtle)]">
          {isOpen ? "^" : "v"}
        </span>
      </button>

      <div className="mt-2 h-1 overflow-hidden rounded-full bg-[var(--rx-surface)]">
        <div
          className="h-full rounded-full bg-[var(--rx-secondary)] transition-[width] duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>

      {isOpen && (
        <div className="mt-2 grid gap-1.5">
          {units.map((unit) => {
            const checked = doneUnits.includes(unit)
            return (
              <label
                key={unit}
                className={`flex min-h-9 items-start gap-2.5 rounded-md border px-2.5 py-1.5 text-xs leading-5 transition-colors duration-150 ${
                  checked
                    ? "border-[var(--rx-border-strong)] text-[var(--rx-faint)]"
                    : "border-[var(--rx-border)] text-[var(--rx-muted)]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleUnit(unit)}
                  className="mt-0.5 h-4 w-4 accent-[var(--rx-secondary)]"
                />
                <span className={checked ? "line-through decoration-[var(--rx-faint)]" : ""}>{unit}</span>
              </label>
            )
          })}
        </div>
      )}
    </div>
  )
}

function SubjectCard({ subjectItem, semesterNumber }) {
  const [activeResource, setActiveResource] = useState(null)
  const storageKey = `revisionx:semester-${semesterNumber}:${subjectItem.name}:playlist-index`
  const checklistKey = `revisionx:semester-${semesterNumber}:${subjectItem.name}:unit-checklist`
  const { code, title } = getSubjectTitle(subjectItem.name)
  const readyResources = subjectResourceButtons.filter((resource) => Boolean(subjectItem.links[resource.key]))

  return (
    <article className="rx-card-hover rounded-xl border border-[var(--rx-border)] bg-[var(--rx-surface)] p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          {code && (
            <p className="mb-3 inline-flex rounded-md border border-[var(--rx-border-strong)] px-2.5 py-1 text-xs font-black text-[var(--rx-accent)]">
              {code}
            </p>
          )}
          <h3 className="text-lg font-black leading-snug text-[var(--rx-text)] sm:text-xl">{title}</h3>
        </div>

        <span className="w-fit rounded-md bg-[var(--rx-surface-deep)] px-2.5 py-1 text-xs font-bold text-[var(--rx-faint)]">
          {readyResources.length}/{subjectResourceButtons.length} ready
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 min-[420px]:grid-cols-3 sm:flex sm:flex-wrap">
        {subjectResourceButtons.map((resource) => {
          const href = subjectItem.links[resource.key]
          const youtubeResource = resource.playable ? getYouTubeResource(href) : null

          return (
            <ResourceButton
              key={resource.key}
              href={href}
              primary={resource.primary}
              onPlay={youtubeResource ? () => setActiveResource(youtubeResource) : undefined}
            >
              {resource.label}
            </ResourceButton>
          )
        })}
      </div>

      <UnitChecklist units={subjectItem.units} storageKey={checklistKey} />

      {activeResource && (
        <YouTubePlaylistPlayer
          key={`${activeResource.type}-${activeResource.playlistId || activeResource.videoId}`}
          resource={activeResource}
          storageKey={storageKey}
          title={subjectItem.name}
        />
      )}

      <div className="mt-5 border-t border-[var(--rx-border)] pt-4">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--rx-accent)]">Important</p>
        <ul className="mt-3 grid gap-2 text-sm text-[var(--rx-subtle)] sm:grid-cols-3">
          {subjectItem.important.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}

function SemesterDetail({ semesterNumber }) {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState("all")
  const semester = semesters.find((item) => item.number === semesterNumber)

  if (!semester) return null

  const normalizedQuery = query.trim().toLowerCase()
  const filteredSubjects = semester.subjects.filter((subjectItem) => {
    return hasResource(subjectItem, filter) && (!normalizedQuery || getSearchText(subjectItem).includes(normalizedQuery))
  })

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <a href="#/semesters" className="text-sm font-black text-[var(--rx-accent)] hover:text-white">Back to semesters</a>

      <div className="mt-8 grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-10">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.26em] text-[var(--rx-secondary)] sm:text-sm">RGPV CSE</p>
          <h1 className="mt-4 text-4xl font-black leading-tight text-[var(--rx-text)] sm:text-5xl">{semester.title}</h1>
          <p className="mt-5 text-base leading-8 text-[var(--rx-muted)] sm:text-lg">{semester.focus}</p>

          <div className="mt-8 grid grid-cols-2 gap-2 min-[420px]:flex min-[420px]:flex-wrap min-[420px]:gap-3">
            <ResourceButton href={semester.links.scheme} primary>Scheme</ResourceButton>
            <ResourceButton href={semester.links.syllabus}>Syllabus</ResourceButton>
            <ResourceButton href={semester.links.notesFolder}>Notes Folder</ResourceButton>
            <ResourceButton href={semester.links.pyqFolder}>PYQ Folder</ResourceButton>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--rx-border)] bg-[var(--rx-surface)] p-5 sm:p-7">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--rx-accent)]">Semester roadmap</p>
          <div className="mt-6 space-y-4">
            {semester.roadmap.map((step, index) => (
              <div key={step} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-[var(--rx-surface-deep)] text-xs font-black text-[var(--rx-accent)]">
                  {index + 1}
                </span>
                <p className="leading-7 text-[var(--rx-muted)]">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 sm:mt-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[var(--rx-secondary)]">Subject resources</p>
            <h2 className="mt-3 text-3xl font-black text-[var(--rx-text)]">Notes, PYQs, Shivani aur playlists</h2>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-[var(--rx-border)] bg-[var(--rx-surface)] p-3 sm:p-4">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search subject, unit or resource..."
            className="min-h-12 w-full rounded-md border border-[var(--rx-border)] bg-[var(--rx-surface-deep)] px-4 text-base text-[var(--rx-text)] outline-none placeholder:text-[var(--rx-faint)] focus:border-[var(--rx-secondary)] sm:text-sm"
          />

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {subjectFilters.map((item) => {
              const active = filter === item.key
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  className={`min-h-11 shrink-0 rounded-md border px-3 text-xs font-black transition-colors duration-150 sm:min-h-9 ${
                    active
                      ? "border-[var(--rx-secondary)] bg-[var(--rx-secondary)] text-[var(--rx-contrast)]"
                      : "border-[var(--rx-border-strong)] text-[var(--rx-subtle)] hover:border-[var(--rx-secondary)] hover:text-[var(--rx-text)]"
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {filteredSubjects.map((subjectItem) => (
            <SubjectCard key={subjectItem.name} subjectItem={subjectItem} semesterNumber={semester.number} />
          ))}
        </div>

        {filteredSubjects.length === 0 && (
          <div className="mt-8 rounded-xl border border-dashed border-[var(--rx-border-strong)] p-6 text-center text-sm text-[var(--rx-subtle)]">
            No subject matched this search.
          </div>
        )}
      </div>
    </section>
  )
}

export default SemesterDetail
