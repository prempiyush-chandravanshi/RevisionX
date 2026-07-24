function Footer() {
  return (
    <footer className="border-t border-[var(--rx-border)] bg-[var(--rx-footer)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="text-lg font-semibold">Revision X</p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--rx-subtle)]">
            RGPV CSE students ke liye syllabus, scheme, notes, lectures, PYQs, roadmaps aur skills ka one stop solution.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-[var(--rx-subtle)]">
          <a href="#/home" className="hover:text-white">Home</a>
          <a href="#/semesters" className="hover:text-white">Semesters</a>
          <a href="#/skills" className="hover:text-white">Skills</a>
          <a href="#/about" className="hover:text-white">About</a>
          <a href="#/support" className="hover:text-white">Support</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
