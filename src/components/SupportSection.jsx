import { useState } from "react"
import { supportDetails } from "../data/content"

const quickCards = [
  {
    title: "Reach out",
    description: "Resource upload, correction, collaboration ya feedback ke liye contact karo.",
    label: "Contact",
    href: supportDetails.email ? `mailto:${supportDetails.email}?subject=Revision%20X%20feedback` : "",
  },
  {
    title: "Follow on Instagram",
    description: "Updates, new uploads aur quick announcements ke liye Instagram par connect karo.",
    label: "Follow",
    href: supportDetails.instagram,
  },
]

const suggestionTypes = ["Missing resource", "Wrong link", "New playlist", "Feature idea"]

function SupportLink({ href, children }) {
  if (!href) {
    return (
      <button
        type="button"
        className="cursor-default rounded-md border border-[var(--rx-border-strong)] px-4 py-2.5 text-sm font-black text-[var(--rx-faint)]"
      >
        Coming soon
      </button>
    )
  }

  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
      className="inline-flex rounded-md bg-[var(--rx-secondary)] px-4 py-2.5 text-center text-sm font-black text-[var(--rx-contrast)] transition-colors duration-150 hover:bg-[var(--rx-accent)]"
    >
      {children}
    </a>
  )
}

function SuggestionBox() {
  const [type, setType] = useState(suggestionTypes[0])
  const [message, setMessage] = useState("")
  const [contact, setContact] = useState("")
  const canSend = Boolean(supportDetails.email && message.trim())

  function handleSubmit(event) {
    event.preventDefault()
    if (!canSend) return

    const body = [
      `Type: ${type}`,
      "",
      "Suggestion / missing resource:",
      message.trim(),
      "",
      contact.trim() ? `Student contact: ${contact.trim()}` : "Student contact: Not shared",
    ].join("\n")

    window.location.href = `mailto:${supportDetails.email}?subject=${encodeURIComponent("Revision X suggestion")}&body=${encodeURIComponent(body)}`
  }

  return (
    <article className="rounded-xl border border-[var(--rx-border)] bg-[var(--rx-surface-deep)] p-5">
      <h3 className="text-lg font-black text-[var(--rx-text)]">Suggestion box</h3>
      <p className="mt-3 text-sm leading-6 text-[var(--rx-subtle)]">
        Missing notes, wrong link, playlist ya feature idea yahin type karo.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 grid gap-3">
        <select
          value={type}
          onChange={(event) => setType(event.target.value)}
          className="min-h-11 rounded-md border border-[var(--rx-border)] bg-[var(--rx-surface)] px-3 text-sm text-[var(--rx-text)] outline-none focus:border-[var(--rx-accent)]"
        >
          {suggestionTypes.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={5}
          placeholder="Example: Sem 4 DBMS notes link missing hai..."
          className="min-h-32 resize-y rounded-md border border-[var(--rx-border)] bg-[var(--rx-surface)] px-3 py-3 text-sm leading-6 text-[var(--rx-text)] outline-none placeholder:text-[var(--rx-faint)] focus:border-[var(--rx-accent)]"
        />

        <input
          value={contact}
          onChange={(event) => setContact(event.target.value)}
          placeholder="Your email / Instagram (optional)"
          className="min-h-11 rounded-md border border-[var(--rx-border)] bg-[var(--rx-surface)] px-3 text-sm text-[var(--rx-text)] outline-none placeholder:text-[var(--rx-faint)] focus:border-[var(--rx-accent)]"
        />

        <button
          type="submit"
          disabled={!canSend}
          className={`rx-action rounded-md px-4 py-2.5 text-sm font-black ${
            canSend
              ? "bg-[var(--rx-secondary)] text-[var(--rx-contrast)] hover:bg-[var(--rx-accent)]"
              : "cursor-default border border-[var(--rx-border-strong)] text-[var(--rx-faint)]"
          }`}
        >
          {supportDetails.email ? "Send to email" : "Add email to activate"}
        </button>
      </form>
    </article>
  )
}

function SupportSection({ compact = false }) {
  return (
    <section id="support" className={compact ? "mt-10" : "border-t border-[var(--rx-border)] bg-[var(--rx-surface)]"}>
      <div className={compact ? "" : "mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"}>
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[var(--rx-secondary)] sm:text-sm">Support & Feedback</p>
            <h2 className="mt-4 text-3xl font-black text-[var(--rx-text)] sm:text-4xl">Suggestion box aur reach out</h2>
            <p className="mt-4 text-sm leading-7 text-[var(--rx-muted)]">
              Revision X students ke help se better hota rahega. Missing resource, feedback, ya support ke liye yahan se connect kar sakte ho.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <SuggestionBox />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {quickCards.map((card) => (
                <article key={card.title} className="rx-card-hover rounded-xl border border-[var(--rx-border)] bg-[var(--rx-surface-deep)] p-5">
                  <h3 className="text-lg font-black text-[var(--rx-text)]">{card.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--rx-subtle)]">{card.description}</p>
                  <div className="mt-5">
                    <SupportLink href={card.href}>{card.label}</SupportLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SupportSection
