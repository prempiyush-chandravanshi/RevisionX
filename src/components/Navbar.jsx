const links = [
  { label: "Home", href: "#/home", route: "/home" },
  { label: "Semesters", href: "#/semesters", route: "/semesters" },
  { label: "Skills", href: "#/skills", route: "/skills" },
  { label: "About", href: "#/about", route: "/about" },
  { label: "Support", href: "#/support", route: "/support" },
]

function Navbar({ route }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--rx-border)] bg-[var(--rx-surface-deep)]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#/home" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-md border border-[color-mix(in_srgb,var(--rx-accent)_40%,transparent)] bg-[var(--rx-surface-raised)] text-sm font-black text-[var(--rx-accent)]">
            RX
          </span>
          <span className="text-lg font-black tracking-wide sm:text-xl">Revision X</span>
        </a>

        <nav className="order-3 flex w-full gap-1 overflow-x-auto border-t border-[var(--rx-border)] pt-3 text-sm text-[var(--rx-muted)] sm:order-none sm:w-auto sm:border-0 sm:pt-0">
          {links.map((link) => {
            const active = route === link.route || (link.route === "/semesters" && route.startsWith("/semester/"))
            return (
              <a
                key={link.label}
                href={link.href}
                className={`rx-action shrink-0 rounded-md px-3 py-2 ${
                  active ? "bg-[var(--rx-accent)] text-[var(--rx-contrast)]" : "hover:bg-[color-mix(in_srgb,var(--rx-text)_10%,transparent)] hover:text-white"
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <a
          href="#/semesters"
          className="rx-action rounded-md bg-[var(--rx-secondary)] px-4 py-2.5 text-sm font-black text-[var(--rx-contrast)] hover:bg-[var(--rx-accent)]"
        >
          Get Started
        </a>
      </div>
    </header>
  )
}

export default Navbar
