import { ArrowUpRight, Plus } from "lucide-react";

const projects = [
  {
    title: "Question Bank Generator",
    category: "Local LLMs",
    summary: "Generated and validated 50,000+ multiple-choice questions from PDFs.",
    detail: "The pipeline splits PDFs from S3 into pages, runs OCR and generates questions locally with Ollama. It removes semantic duplicates and checks answers with gpt-oss-20b before sending them to a React review queue.",
    tech: "Python, FastAPI, Docker, Ollama, AWS S3, MongoDB, React",
  },
  {
    title: "DocuQuery-AI",
    category: "Document retrieval",
    summary: "Answers questions about private documents with citations to the source.",
    detail: "The search engine breaks documents into passages and filters them by metadata before retrieval. Separate FAISS indexes and role-based access keep each workspace’s documents isolated.",
    tech: "FastAPI, LangChain, FAISS, Next.js, Docker",
  },
  {
    title: "Real-Time Voice Agent",
    category: "Voice AI",
    summary: "Responds in under 250 ms and lets speakers interrupt mid-answer.",
    detail: "The agent streams partial transcripts from Whisper to Gemini while coordinating speech synthesis. Connection checks and automatic retries keep conversations going through brief disconnects.",
    tech: "FastAPI, WebSockets, Docker, Whisper, Gemini",
  },
  {
    title: "AutoPR-SummarizeCode",
    category: "Developer tools",
    summary: "Cut review time by about 30% with automated pull request summaries.",
    detail: "A GitHub App reads each diff and posts a summary of potential risks, breaking changes and affected tests. Teams can configure prompts and automatic labels per repository.",
    tech: "FastAPI, PyGithub, Next.js, Docker, GitHub Actions",
  },
  {
    title: "Personal AI Assistant Dashboard",
    category: "Productivity",
    summary: "Combines chat, summaries, email, coding help and translation in one workspace.",
    detail: "A plugin architecture connects five tools to shared conversation threads. WebSockets stream responses, queues handle rate limits and users can export transcripts.",
    tech: "Next.js, Tailwind CSS, FastAPI, WebSockets",
  },
];

function Mark({ index }: { index: number }) {
  return (
    <svg className="mark" viewBox="-50 -50 100 100" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => (
        <rect key={i} x="-29" y="-14" width="58" height="28" rx={[2, 14, 14, 0, 8][index]}
          transform={`rotate(${i * [5, 10, 2, 7, 10][index]}) translate(0 ${[i-9, 11, (i-9)*2, 0, 4][index]})`}/>
      ))}
    </svg>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="heading">
        <h2>Selected projects<sup>{String(projects.length).padStart(2, "0")}</sup></h2>
        <a className="social" href="https://github.com/saichowdary007">GitHub profile <ArrowUpRight size={16}/></a>
      </div>
      {projects.map((project, index) => (
        <details key={project.title}>
          <summary>
            <Mark index={index}/>
            <span>
              <small>{project.category} · 2025</small>
              <strong>{project.title}</strong>
              <span className="summary">{project.summary}</span>
            </span>
            <Plus aria-hidden="true"/>
          </summary>
          <div className="detail">
            <p>{project.detail}</p>
            <p>{project.tech}</p>
          </div>
        </details>
      ))}
    </section>
  );
}
