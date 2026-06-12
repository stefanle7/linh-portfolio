const groups = [
  {
    title: 'Marketing & Strategy',
    items: ['Campaign Strategy', 'Integrated Marketing (IMC)', 'Market Research', 'Consumer Insights', 'Competitive Positioning', 'KPI Tracking'],
  },
  {
    title: 'Content & Creative',
    items: ['Copywriting', 'Social Media', 'Content Creation', 'Brand Storytelling', 'Photography', 'Graphic Design'],
  },
  {
    title: 'Tools & Platforms',
    items: ['Canva', 'Adobe Lightroom', 'Campaign Monitor', 'Squarespace', 'Instagram / Meta', 'LinkedIn', 'R'],
  },
]

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">What I Bring</p>
          <h2>Skills &amp; <em>Tools</em></h2>
          <p>A mix of strategy, content, and the tools I use to get both done.</p>
        </div>
        <div className="skill-groups">
          {groups.map((g) => (
            <div className="skill-col" key={g.title}>
              <h3>{g.title}</h3>
              <div className="tags">
                {g.items.map((it) => (
                  <span className="tag" key={it}>{it}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
