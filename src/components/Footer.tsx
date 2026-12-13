import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2>Get in touch<span>.</span></h2>
        <a className="email" href="mailto:saikpakalapati@gmail.com">saikpakalapati@gmail.com <ArrowUpRight/></a>
        <div className="bottom">
          <a href="https://github.com/saichowdary007">GitHub</a>
          <a href="https://leetcode.com/u/saipakalapati/">LeetCode</a>
          <a href="tel:+19405369375">Phone</a>
          <a href="#top" aria-label="Back to top"><ArrowUp/></a>
        </div>
      </div>
    </footer>
  );
}
