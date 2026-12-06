import Reveal from './Reveal'

const highlights = [
  { label: 'Education', value: 'ICT Mahidol — Software Engineering Track (Year 4) · Expected May 2027' },
  { label: 'Focus', value: 'Full Stack Web · Software Engineer' },
  { label: 'Interests', value: 'Backend Development · Software Automation' },
  { label: 'Currently', value: 'Available from January 2027' },
]

export default function About() {
  return <section id="about" className="about-section section-space">
    <Reveal className="shell about-layout"><div className="about-sidebar"><p className="eyebrow"><span>04 /</span> Who I am</p><h2>About<br /><em>me.</em></h2><div className="about-mark" aria-hidden="true"><span>SU</span><svg viewBox="0 0 200 200" fill="none"><circle cx="100" cy="100" r="78" /><ellipse cx="100" cy="100" rx="96" ry="34" transform="rotate(-35 100 100)" /><path d="M100 0V28M100 172V200M0 100H28M172 100H200" /></svg></div></div>
      <div className="about-content"><div className="about-prose">
        <p>I'm <strong>Sorayut Udomkitkoson</strong>, a fourth-year ICT student at Mahidol University specializing in Software Engineering. I enjoy backend and full-stack software development. Through academic and personal projects, I’ve worked with Python, JavaScript, Node.js, Express.js, and relational databases to build practical applications.</p>
        <p>My projects include a <span>full-stack e-commerce platform</span> with authentication and admin systems, a <span>Flutter-based fitness app</span>, and a <span>Python-based voice authentication system</span> involving signal processing.</p>
        <p>Beyond university projects, I’ve developed a desktop automation application used by more than 50 people and explored AI-assisted development through Roblox games involving client-server systems, persistent data, and virtual economies.</p>
        <p>I also completed an IT Support internship at LINE BK, gaining practical experience in computer setup automation, troubleshooting, and IT operations.</p>
        <p>I’m looking for opportunities to contribute to real software projects, improve my engineering skills, and learn from experienced developers.</p>
      </div><dl className="about-facts">{highlights.map(item => <div key={item.label}><dt className="eyebrow">{item.label}</dt><dd>{item.value}</dd></div>)}</dl></div>
    </Reveal>
  </section>
}
