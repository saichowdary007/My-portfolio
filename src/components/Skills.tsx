const groups = [
  ["AI & retrieval", "LangChain, Ollama, Whisper, Gemini, FAISS, Jupyter Notebook"],
  ["Backend & data", "Python, FastAPI, WebSockets, SQL, MySQL, MongoDB"],
  ["Frontend", "React, Next.js, Tailwind CSS"],
  ["Infrastructure & tools", "AWS, Docker, Git, GitHub Actions, VS Code, PyCharm"],
];

export default function Skills() {
  return (
    <section className="split" id="skills">
      <h2>Skills</h2>
      <div>
        {groups.map(([label, tools]) => (
          <article key={label}><h3>{label}</h3><p>{tools}</p></article>
        ))}
      </div>
    </section>
  );
}
