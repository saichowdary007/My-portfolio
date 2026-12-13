import { ArrowDown, ArrowUpRight, Github } from "lucide-react";
import Sculpture from "./Sculpture";

export default function Hero() {
  return (
    <section className="hero">
      <div className="intro">
        <p className="eyebrow">AI Engineer &amp; Python Developer</p>
        <h1>Sai Kumar<br/>Pakalapati<span>.</span></h1>
        <p className="bio">
          I build AI applications that search private documents, generate questions and respond to voice in real time.
        </p>
        <div className="actions">
          <a className="pill solid" href="#projects">View projects <ArrowDown size={17}/></a>
          <a className="social" href="https://github.com/saichowdary007">
            <Github size={19}/> GitHub <ArrowUpRight size={15}/>
          </a>
        </div>
      </div>
      <Sculpture/>
    </section>
  );
}
