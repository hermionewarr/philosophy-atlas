import { useNavigate } from "react-router-dom"
import { philosopherById, philosophers, schools } from "../data/index.ts"
import { useAtlas } from "../state/atlas-context.ts"
import { Portrait } from "../components/Portrait.tsx"

export function SchoolsView() {
  const navigate = useNavigate()
  const { showSchool } = useAtlas()

  return (
    <div className="page-wrap">
      <h1>Schools</h1>
      <p className="lede">
        Each cloud on the map is a school. Zoomed out, you see its three central figures. Zoom in and the rest appear.
        The Eastern school opens into four traditions.
      </p>
      <div className="school-grid">
        {schools.map((school) => {
          const members = philosophers.filter((person) => person.schoolId === school.id)
          const faces = members
            .filter((person) => (school.id === "eastern" ? person.overview : person.rank <= 3))
            .sort((a, b) => a.birth - b.birth)
          return (
            <article key={school.id} className="school-card" style={{ background: `linear-gradient(${school.wash}, #fff 46%)` }}>
              <p className="eyebrow" style={{ color: school.ink }}>
                {school.period}
              </p>
              <h2>{school.name}</h2>
              <p>{school.blurb}</p>
              {school.traditions ? (
                <p className="quiet">Traditions: {school.traditions.map((tradition) => tradition.name).join(", ")}.</p>
              ) : null}
              <div className="faces">
                {faces.map((person) => (
                  <span key={person.id} className="face" style={{ borderColor: school.ring }}>
                    <Portrait id={person.id} name={person.label} wash={school.wash} ink={school.ink} />
                    <small>{philosopherById.get(person.id)?.label}</small>
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  showSchool(school.id)
                  void navigate("/")
                }}
              >
                Show on the map
              </button>
            </article>
          )
        })}
      </div>
    </div>
  )
}
