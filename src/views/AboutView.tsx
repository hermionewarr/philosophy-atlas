import { portraits } from "../data/portraits.ts"
import { philosophers } from "../data/index.ts"

export function AboutView() {
  const credits = Object.entries(portraits)
  const missing = philosophers.filter((person) => !portraits[person.id]).length

  return (
    <div className="page-wrap about">
      <h1>About this atlas</h1>
      <p className="lede">
        A map of influential philosophers, drawn as schools you can move through. It is a starting place, not a complete history.
      </p>
      <h2>How the map works</h2>
      <p>
        Zoomed out, each school shows three central figures, and a +N badge counts who is still tucked inside the cloud.
        Zoom in and the cloud grows. Click a school's name to see all of its people in the order they were born. Lines
        are influences that can be defended from one person in
        this atlas to another. Where a connection is real but not to a single figure here, it is mentioned in the text
        instead of drawn. Schopenhauer's reading of the Upanishads is one of those.
      </p>
      <h2>Who is included</h2>
      <p>
        The Western schools follow a familiar path from the Greek naturalists through medieval, early modern, and later
        European and American philosophy. To their right sit four Asian schools, Indian, Buddhist, Confucian, and
        Daoist, each with a small set of Indian, Chinese, and Japanese thinkers so those traditions are on the same
        map. Many important people are not here. Dates that are traditional
        or disputed, including the Buddha, Laozi, Patanjali, and Shankara, are labeled as such.
      </p>
      <h2>Portraits</h2>
      <p>
        Paintings and sculptures are used only when Wikimedia Commons marks the file as public domain or CC0. {missing}{" "}
        {missing === 1 ? "person has" : "people have"} a monogram because no such image was found. Credits:
      </p>
      {credits.length === 0 ? (
        <p className="quiet">Portrait credits will appear here once images are saved in this project.</p>
      ) : (
        <ul className="credits">
          {credits.map(([id, credit]) => {
            const person = philosophers.find((item) => item.id === id)
            return (
              <li key={id}>
                <strong>{person?.name ?? id}.</strong> {credit.title}. {credit.artist}. {credit.license}.{" "}
                <a href={credit.source} target="_blank" rel="noreferrer">
                  Wikimedia Commons
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
