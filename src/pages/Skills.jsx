import { useState } from "react"
import YouTubePlaylistPlayer from "../components/YouTubePlaylistPlayer"
import { skillTracks } from "../data/content"
import { getYouTubeResource } from "../utils/youtube"

const skillFilters = [
  { key: "all", label: "All" },
  { key: "playlist", label: "Playlist ready" },
  { key: "practice", label: "Practice ready" },
  { key: "placement", label: "Placement" },
]

function labelFromKey(key) {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (letter) => letter.toUpperCase())
}

function readChecklist(key) {
  try {
    if (typeof window === "undefined") return []
    return JSON.parse(window.localStorage.getItem(key)) || []
  } catch {
    return []
  }
}

function getTrackSearchText(track) {
  return `${track.title} ${track.description} ${track.topics.join(" ")} ${Object.keys(track.links).join(" ")}`.toLowerCase()
}

function hasTrackFilter(track, filter) {
  if (filter === "all") return true
  if (filter === "playlist") return Boolean(track.links.playlist)
  if (filter === "practice") return Boolean(track.links.practice || track.links.practiceSet || track.links.dsaSheet || track.links.mocks)
  if (filter === "placement") {
    return /dsa|aptitude|interview|hiring|tcs|placement/i.test(`${track.title} ${track.description} ${track.topics.join(" ")}`)
  }

  return true
}

function SkillButton({ href, children, onPlay }) {
  const isReady = Boolean(href)
  const className = `rx-action inline-flex min-h-11 appearance-none items-center justify-center rounded-md border px-3 py-2 text-xs font-bold leading-normal antialiased sm:min-h-9 ${
    isReady
      ? "cursor-pointer border-[var(--rx-border-strong)] bg-[var(--rx-surface-raised)] text-[var(--rx-text)] hover:border-[var(--rx-secondary)]"
      : "cursor-default border-dashed border-[var(--rx-border)] bg-transparent text-[var(--rx-faint)]"
  }`
  const content = isReady ? children : `${children} soon`

  if (!href) {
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
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {content}
    </a>
  )
}

function SkillProgress({ track }) {
  const storageKey = `revisionx:skill:${track.title}:topics`
  const [doneTopics, setDoneTopics] = useState(() => readChecklist(storageKey))

  function toggleTopic(topic) {
    setDoneTopics((current) => {
      const next = current.includes(topic)
        ? current.filter((item) => item !== topic)
        : [...current, topic]

      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next))
      } catch {
        // Progress still works for this page load if storage is unavailable.
      }

      return next
    })
  }

  const completed = doneTopics.filter((topic) => track.topics.includes(topic)).length
  const progress = track.topics.length ? Math.round((completed / track.topics.length) * 100) : 0

  return (
    <div className="mt-6 rounded-md border border-[var(--rx-border)] bg-[var(--rx-surface-deep)] p-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--rx-accent)]">Track progress</p>
        <p className="text-xs font-bold text-[var(--rx-faint)]">{completed}/{track.topics.length} done</p>
      </div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-[var(--rx-surface)]">
        <div
          className="h-full rounded-full bg-[var(--rx-secondary)] transition-[width] duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-3 grid gap-2 min-[420px]:grid-cols-2">
        {track.topics.map((topic) => {
          const checked = doneTopics.includes(topic)

          return (
            <label
              key={topic}
              className={`flex min-h-10 items-center gap-2 rounded-md border px-3 py-2 text-xs font-bold transition-colors duration-150 ${
                checked
                  ? "border-[var(--rx-border-strong)] text-[var(--rx-faint)]"
                  : "border-[var(--rx-border)] text-[var(--rx-muted)]"
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleTopic(topic)}
                className="h-4 w-4 accent-[var(--rx-secondary)]"
              />
              <span className={checked ? "line-through decoration-[var(--rx-faint)]" : ""}>{topic}</span>
            </label>
          )
        })}
      </div>
    </div>
  )
}

function SkillTrackCard({ track }) {
  const [activeResource, setActiveResource] = useState(null)
  const storageKey = `revisionx:${track.title}:playlist-index`
  const readyResources = Object.values(track.links).filter(Boolean).length
  const totalResources = Object.keys(track.links).length

  return (
    <article className="rx-card-hover rounded-xl border border-[var(--rx-border)] bg-[var(--rx-surface)] p-5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <h2 className="text-2xl font-bold">{track.title}</h2>
        <span className="w-fit rounded-md bg-[var(--rx-surface-deep)] px-2.5 py-1 text-xs font-bold text-[var(--rx-faint)]">
          {readyResources}/{totalResources} ready
        </span>
      </div>
      <p className="mt-3 leading-7 text-[var(--rx-subtle)]">{track.description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {track.topics.map((topic) => (
          <span key={topic} className="rounded-md bg-[var(--rx-surface-deep)] px-3 py-2 text-sm text-[var(--rx-muted)]">
            {topic}
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {Object.entries(track.links).map(([key, href]) => {
          const resource = getYouTubeResource(href)

          return (
            <SkillButton key={key} href={href} onPlay={resource ? () => setActiveResource(resource) : undefined}>
              {labelFromKey(key)}
            </SkillButton>
          )
        })}
      </div>
      <SkillProgress track={track} />
      {activeResource ? (
        <YouTubePlaylistPlayer
          key={`${activeResource.type}-${activeResource.playlistId || activeResource.videoId}`}
          resource={activeResource}
          storageKey={storageKey}
          title={track.title}
        />
      ) : null}
    </article>
  )
}

function Skills() {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState("all")
  const normalizedQuery = query.trim().toLowerCase()
  const filteredTracks = skillTracks.filter((track) => {
    return hasTrackFilter(track, filter) && (!normalizedQuery || getTrackSearchText(track).includes(normalizedQuery))
  })
  const readyPlaylists = skillTracks.filter((track) => Boolean(track.links.playlist)).length

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-black uppercase tracking-[0.26em] text-[var(--rx-accent)] sm:text-sm">Skills</p>
        <h1 className="mt-4 text-4xl font-black text-[var(--rx-text)] sm:text-5xl">Coding & Skills Section</h1>
        <p className="mt-5 text-base leading-8 text-[var(--rx-muted)] sm:text-lg">
          Web development, DSA, DevOps, AI/Data aur placement prep YouTube playlists aur roadmaps are here....
        </p>
      </div>

      <div className="mt-10 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--rx-border)] bg-[var(--rx-surface)] p-4">
          <p className="text-2xl font-black text-[var(--rx-text)]">{skillTracks.length}</p>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-[var(--rx-faint)]">Skill tracks</p>
        </div>
        <div className="rounded-xl border border-[var(--rx-border)] bg-[var(--rx-surface)] p-4">
          <p className="text-2xl font-black text-[var(--rx-text)]">{readyPlaylists}</p>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-[var(--rx-faint)]">Playlists ready</p>
        </div>
        <div className="rounded-xl border border-[var(--rx-border)] bg-[var(--rx-surface)] p-4">
          <p className="text-2xl font-black text-[var(--rx-text)]">Local</p>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-[var(--rx-faint)]">Progress saved</p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-[var(--rx-border)] bg-[var(--rx-surface)] p-3 sm:p-4">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search DSA, aptitude, Docker, React..."
          className="min-h-12 w-full rounded-md border border-[var(--rx-border)] bg-[var(--rx-surface-deep)] px-4 text-base text-[var(--rx-text)] outline-none placeholder:text-[var(--rx-faint)] focus:border-[var(--rx-secondary)] sm:text-sm"
        />

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {skillFilters.map((item) => {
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

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {filteredTracks.map((track) => (
          <SkillTrackCard key={track.title} track={track} />
        ))}
      </div>

      {filteredTracks.length === 0 && (
        <div className="mt-8 rounded-xl border border-dashed border-[var(--rx-border-strong)] p-6 text-center text-sm text-[var(--rx-subtle)]">
          No skill track matched this search.
        </div>
      )}
    </section>
  )
}

export default Skills
