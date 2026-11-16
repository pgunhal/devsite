import { publications, experience } from './content';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const asset = (path) => `${basePath}${path}`;
const navigation = [
  ['updates', 'Updates'],
  ['publications', 'Publications'],
  ['teaching', 'Teaching'],
  ['education', 'Education'],
  ['experience', 'Experience'],
  ['service', 'Service'],
];

function Authors({ names }) {
  return <p className="authors">{names.split(/(Pranav Gunhal|Gunhal, P\.)/).map((part, index) => (
    part === 'Pranav Gunhal' || part === 'Gunhal, P.'
      ? <strong key={index}>{part}</strong>
      : <span key={index}>{part}</span>
  ))}</p>;
}

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <nav aria-label="Main navigation">
          {navigation.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          <a href="https://github.com/pgunhal">GitHub</a>
        </nav>
      </header>

      <main id="main-content" className="page">
        <header className="profile" id="about">
          <div>
            <h1>Pranav Gunhal</h1>
            <p>Computer Science & Education Studies<br />University of California, Santa Barbara</p>
            <p className="contact"><a href="mailto:pgunhal@ucsb.edu">pgunhal@ucsb.edu</a><br /><a href={asset('/cv.pdf')}>CV</a><span aria-hidden="true"> · </span><a href="https://linkedin.com/in/pranav-gunhal">LinkedIn</a></p>
          </div>
          <img className="portrait" src={asset('/images/pranav.png')} alt="Pranav Gunhal" width="150" height="170" />
        </header>

        <div className="about">
          <p>I study computer science and education at UC Santa Barbara. I am interested in the intersection of <strong>human-AI interaction, intelligent user interfaces, and social computing.</strong></p>
          <p>I study how intelligent systems model human behavior and help people understand, evaluate, and control algorithmic decisions in learning environments.</p>
        </div>

        <section id="updates">
          <h2>Updates</h2>
          <ul className="updates">
            <li><span className="update-date">2026:</span> Our paper, <a href={publications[0].url}>“Understanding Role Switching in Human–AI Collaboration through Multimodal Behavioral Signals,”</a> is part of ACM IUI 2027.</li>
            <li><span className="update-date">2026:</span> Presented work on LLM attribution faithfulness and Unreel at the RIT Research Symposium.</li>
            <li><span className="update-date">June 2026:</span> Joined Rochester Institute of Technology as an REU researcher with Prof. Zhe Yu, studying the faithfulness of language model explanations.</li>
            <li><span className="update-date">March 2026:</span> Annika Damstedt and I presented “ML-Driven Course Articulation for California Community Colleges” at CCSC Southwest and received <strong>3rd Place, Best Poster Award.</strong></li>
            <li><span className="update-date">2026:</span> Our paper, <a href={publications[1].url}>“Tracing the Computer System Supply Chain,”</a> appeared at HotEthics.</li>
            <li><span className="update-date">2025:</span> Received <strong>Best Paper Presentation</strong> at KEIS for my work on AI-driven Kannada pronunciation feedback.</li>
          </ul>
        </section>

        <section id="publications">
          <h2>Publications</h2>
          <ul className="publications">
            {publications.map(item => <li key={item.title}>
              <a className="paper-title" href={item.url}>{item.title}</a>
              <Authors names={item.authors} />
              <p className="venue">{item.venue}, {item.year}.</p>
            </li>)}
          </ul>
        </section>

        <section id="teaching">
          <h2>Teaching & educational tools</h2>
          <h3>Bay Area Kannada Kali</h3>
          <p>Built a Kannada learning platform for 400+ students, supporting guided reading, comprehension practice, pronunciation feedback, and teacher gradebook analytics. <span className="muted">2024–2026.</span></p>
        </section>

        <section id="education">
          <h2>Education</h2>
          <p><strong>University of California, Santa Barbara</strong><br />B.S. in Computer Science, Minor in Education Studies<br /><span className="muted">2024 – June 2027 (expected)</span></p>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          <ul className="plain-list">
            {experience.map(item => <li key={item.title}><strong>{item.organization}</strong><br />{item.title} <span className="muted">· {item.period}</span></li>)}
          </ul>
        </section>

        <section id="service">
          <h2>Service</h2>
          <ul>
            <li><strong>President, SBHacks.</strong> Organizing UCSB’s 24-hour hackathon for 400+ participants. <span className="muted">2024–present.</span></li>
            <li><strong>Secretary–General & Chair, Model United Nations.</strong> UCSB and Future We Want MUN. <span className="muted">2023–present.</span></li>
          </ul>
        </section>

        <section id="miscellaneous">
          <h2>Miscellaneous</h2>
          <p>Outside research, I enjoy art, hackathons, and Model UN. You can find my art at <a href="https://narasimhasniche.weebly.com">Narasimha’s Niche</a>.</p>
        </section>

        <footer>© 2026 Pranav Gunhal · Updated November 2026</footer>
      </main>
    </>
  );
}
