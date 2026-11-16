import { publications, experience } from './content';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const asset = (path) => `${basePath}${path}`;
const navigation = [
  ['updates', 'Updates'],
  ['publications', 'Publications'],
  ['education', 'Education'],
  ['experience', 'Experience'],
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
          <p>My research explores how intelligent systems model human behavior and help people understand, evaluate, and control algorithmic decisions in learning environments.</p>
        </div>

        <section id="updates">
          <h2>Updates</h2>
          <ul className="updates">
            <li><span className="update-date">2026:</span> Our paper, <a href={publications[0].url}>“Understanding Role Switching in Human–AI Collaboration through Multimodal Behavioral Signals,”</a> was accepted to ACM IUI 2027.</li>
            <li><span className="update-date">July 2026:</span> Gave a talk on “Benchmarking Attribution Faithfulness in LLMs for PII Detection” and presented the poster “Unreel – A Progressive Intervention System for Instagram Reels Scrolling” at the RIT Research Symposium. <a href={asset('/images/reu_pres.jpeg')}>Photo</a></li>
            <li><span className="update-date">June 2026:</span> Joined Rochester Institute of Technology as an REU researcher with Prof. Zhe Yu, studying the faithfulness of language model explanations.</li>
            <li><span className="update-date">March 2026:</span> Annika Damstedt and I presented “ML-Driven Course Articulation for California Community Colleges” at CCSC Southwest and received <strong>3rd Place, Best Poster Award.</strong> <a href={asset('/images/ccsc.JPG')}>Photo</a></li>
            <li><span className="update-date">March 2026:</span> Our paper, <a href={publications[1].url}>“Tracing the Computer System Supply Chain,”</a> appeared at HotEthics.</li>
            <li><span className="update-date">August 2025:</span> Received <strong>Best Paper Presentation</strong> at KEIS for my work on AI-driven Kannada pronunciation feedback. <a href={asset('/images/keis.JPG')}>Photo</a></li>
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

        <section id="education">
          <h2>Education</h2>
          <p><strong>University of California, Santa Barbara</strong><br />B.S. in Computer Science, Minor in Education Studies<br /><span className="muted">2024 – June 2027 (expected)</span></p>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          <ul className="plain-list">
            {experience.map(item => <li key={item.title}><strong>{item.affiliation ? `${item.organization} · ${item.title}` : item.organization}</strong><br />{item.affiliation || item.title} <span className="muted">· {item.period}</span></li>)}
          </ul>
        </section>

        <section id="miscellaneous">
          <h2>Miscellaneous</h2>
          <p>In my free time, I enjoy sketching, planning hackathons, and chairing Model UN committees. You can find my art at <a href="https://narasimhasniche.weebly.com/">Narasimha’s Niche</a> (<a href="https://www.instagram.com/narasimhasniche/">@narasimhasniche</a>).</p>
        </section>

        <footer>© 2026 Pranav Gunhal · Updated November 2026</footer>
      </main>
    </>
  );
}
