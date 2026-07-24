import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Semesters from "./pages/Semesters"
import SemesterDetail from "./pages/SemesterDetail"
import Skills from "./pages/Skills"
import About from "./pages/About"
import SupportSection from "./components/SupportSection"

function getRoute() {
  return window.location.hash.replace("#", "") || "/home"
}

function App() {
  const [route, setRoute] = useState(getRoute())

  useEffect(() => {
    const handleRouteChange = () => setRoute(getRoute())
    window.addEventListener("hashchange", handleRouteChange)
    return () => window.removeEventListener("hashchange", handleRouteChange)
  }, [])

  const semesterMatch = route.match(/^\/semester\/([1-8])$/)

  return (
    <div className="min-h-screen bg-[var(--rx-bg)] text-[var(--rx-text)] selection:bg-[var(--rx-accent)] selection:text-[var(--rx-contrast)]">
      <Navbar route={route} />
      <main>
        {route === "/home" && <Home />}
        {route === "/semesters" && <Semesters />}
        {semesterMatch && <SemesterDetail semesterNumber={Number(semesterMatch[1])} />}
        {route === "/skills" && <Skills />}
        {route === "/about" && <About />}
        {route === "/support" && <SupportSection />}
        {!["/home", "/semesters", "/skills", "/about", "/support"].includes(route) && !semesterMatch && <Home />}
      </main>
      <Footer />
    </div>
  )
}

export default App
