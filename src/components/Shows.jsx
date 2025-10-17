import './Section.css'

const shows = [
  ["Southwest Flow Festival", "Gateway Ranch, AZ", "9/19/2025"],
  ["Create Infinite Elements", "Catoosa Event Center, TN", "8/9/2025"],
  ["Vibe Fest", "Hudson Valley Resort, NY", "8/1/2025"],
  ["Lighthouse Gathering", "Lighthouse, NY", "7/31/2025"],
  ["RE:Vibe Coconino Afterparty", "Humankind Center, AZ", "7/20/2025"],
  ["Special Guest Tuesday", "Humankind Center, AZ", "7/15/2025"],
  ["Portal Takeover", "Meow Wolf, CO", "6/19/2025"],
  ["Opener for Akal Dub", "Yucca North, AZ", "4/5/2025"],
  ["Grizzly Get Down", "Yucca North, AZ", "3/15/2025"],
  ["Aquarian Visions", "Harmony Village, AZ", "2/16/2025"],
  ["Woodland Wobble", "Yucca North, AZ", "12/14/2024"],
]

export default function Shows() {
  return (
    <section className="section">
      <h2>Shows & Festivals</h2>
      <ul>
        {shows.map(([title, location, date]) => (
          <li key={title}>
            <strong>{title}</strong> — {location} ({date})
          </li>
        ))}
      </ul>
    </section>
  )
}
