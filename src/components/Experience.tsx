const roles = [
  ["Marsh", "AI Engineer", "Nov 2025 – Present", "Phoenix, AZ",
    "I build internal search tools that answer questions from company documents and databases. I also automate financial report summaries."],
  ["Verizon", "AI Engineer", "Oct 2025 – Nov 2025", "Irving, TX",
    "I built agents for recurring project management tasks, monitored how often workflows succeeded and taught engineering interns to deploy their own agents."],
  ["Voxglobaltech", "Gen AI Engineer", "Jul 2025 – Oct 2025", "Dallas, TX",
    "I built a pipeline that generated and validated over 50,000 multiple-choice questions using local language models."],
  ["Vensolutions", "Python Developer", "Jun 2024 – Jun 2025", "Dallas, TX",
    "I developed Python services and built DocuQuery-AI, an open-source tool for searching private documents."],
];

export default function Experience() {
  return (
    <section className="split" id="experience">
      <h2>Experience</h2>
      <div>
        {roles.map(([company, role, dates, location, summary]) => (
          <article key={company}>
            <small>{dates} · {location}</small>
            <h3>{company} <em>/ {role}</em></h3>
            <p>{summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
