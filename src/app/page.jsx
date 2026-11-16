import { research, publications, manuscripts, presentations, experience } from './content';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const asset = (path) => `${basePath}${path}`;
const navigation = [
  ['about', 'About'],
  ['research', 'Research'],
  ['publications', 'Publications'],
  ['teaching', 'Teaching'],
  ['experience', 'Experience'],
];

function Authors({ names }) {
  return <p className="authors">{names.split(/(Pranav Gunhal|Gunhal, P\.)/).map((part, index) => (
    part === 'Pranav Gunhal' || part === 'Gunhal, P.'
      ? <strong key={index}>{part}</strong>
      : <span key={index}>{part}</span>
  ))}</p>;
}

function Citation({ item }) {
  return (
    <li className="citation">
      {item.year && <span className="citation-year">{item.year}</span>}
      <div>
        <h3>{item.title}</h3>
        <Authors names={item.authors} />
        <p className="venue">{item.venue || item.status}{item.venue && item.year ? `, ${item.year}.` : '.'}</p>
        {item.award && <p className="award">{item.award}</p>}
      </div>
    </li>
  );
}

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="site-name" href="#about">Pranav Gunhal</a>
          <nav aria-label="Main navigation">
            {navigation.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
            <a className="cv-link" href={asset('/cv.pdf')} target="_blank" rel="noreferrer">CV <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>

      <div className="site-layout">
        <aside className="profile" aria-label="Profile and contact">
          <img className="portrait" src={asset('/images/pranav.png')} alt="Pranav Gunhal" width="200" height="200" />
          <h2>Pranav Gunhal</h2>
          <p className="profile-role">Undergraduate researcher</p>
          <p className="profile-affiliation">Computer Science<br /> University of California,<br /> Santa Barbara</p>
          <p className="location">Santa Barbara, CA</p>
          <ul className="profile-links">
            <li><a href="mailto:pgunhal@ucsb.edu">Email <span>pgunhal@ucsb.edu</span></a></li>
            <li><a href="https://github.com/pgunhal">GitHub <span aria-hidden="true">↗</span></a></li>
            <li><a href="https://linkedin.com/in/pranav-gunhal">LinkedIn <span aria-hidden="true">↗</span></a></li>
            <li><a href={asset('/cv.pdf')} target="_blank" rel="noreferrer">Curriculum vitae <span>PDF ↗</span></a></li>
          </ul>
          <p className="sidebar-note">Human–AI interaction<br />Intelligent user interfaces<br />Social computing</p>
        </aside>

        <main id="main-content">
          <section id="about" className="about-section">
            <p className="eyebrow">Computer science · Human-centered AI</p>
            <h1>About me</h1>
            <p>I’m Pranav, a computer science undergraduate at UC Santa Barbara with a minor in Education Studies. My research lies at the intersection of <strong>human–AI interaction, intelligent user interfaces, and social computing.</strong></p>
            <p>I study how intelligent systems can model human behavior and help people understand, evaluate, and control algorithmic decisions, particularly in learning environments. I combine behavioral modeling, machine learning, and human-centered methods to study how people understand, evaluate, and exercise control over intelligent systems in learning and decision-making contexts.</p>
            <p>At UCSB, I work with the Human-AI Experience Lab on human–AI collaboration and chess tutoring, and with <a href="https://nabeel-nasir.github.io/">Prof. Nabeel Nasir</a> and Prof. Phill Conrad on community college transfer pathways. I also spent summer 2026 as an REU researcher at Rochester Institute of Technology, advised by Prof. Zhe Yu.</p>
            <p className="contact-note">I’m happy to connect about research, education, and human-centered AI. <a href="mailto:pgunhal@ucsb.edu">Get in touch <span aria-hidden="true">↗</span></a></p>
          </section>

          <section id="education">
            <h2>Education</h2>
            <div className="dated-entry">
              <div><h3>University of California, Santa Barbara</h3><p>B.S. in Computer Science · Minor in Education Studies</p><p className="muted">GPA: 3.96 / 4.00</p></div>
              <p className="entry-date">2024 – June 2027 <span>(expected)</span></p>
            </div>
          </section>

          <section id="research">
            <div className="section-heading"><h2>Research</h2><span>Interests & ongoing work</span></div>
            <p className="section-intro">My work asks how we can make intelligent systems more understandable, responsive, and useful to the people they support.</p>
            <div className="research-index" aria-label="Research topics">
              <a href="#human-ai">Human–AI interaction</a><a href="#transfer">AI in education</a><a href="#faithfulness">Explainable AI</a><a href="#social-computing">Social computing</a>
            </div>
            {research.map(item => (
              <article className="research-entry" id={item.id} key={item.id}>
                <p className="research-area">{item.area}</p>
                <h3>{item.title}</h3>
                <p className="entry-meta">{item.affiliation}<span>{item.period}</span></p>
                <p>{item.description}</p>
                <p className="methods">{item.methods}</p>
              </article>
            ))}
          </section>

          <section id="publications">
            <h2>Publications</h2>
            <ol className="citation-list">{publications.map(item => <Citation item={item} key={item.title} />)}</ol>
            <h3 className="subsection-heading">Manuscripts & works in progress</h3>
            <ol className="citation-list manuscripts">{manuscripts.map(item => <Citation item={item} key={item.title} />)}</ol>
          </section>

          <section id="presentations">
            <h2>Posters & presentations</h2>
            <ol className="citation-list">{presentations.map(item => <Citation item={item} key={item.title} />)}</ol>
          </section>

          <section id="teaching">
            <h2>Teaching & educational tools</h2>
            <div className="dated-entry">
              <div><h3>Kannada Kali Learning Platform</h3><p className="muted">Bay Area Kannada Kali · Cupertino, CA</p></div>
              <p className="entry-date">Jan. 2024 – Sept. 2026</p>
            </div>
            <p>I built and iteratively redesigned a Kannada learning platform for 400+ students, growing it from a reading tool into a system for guided practice, comprehension assessment, retries, and longitudinal progress tracking.</p>
            <p>The platform supports student and teacher workflows, personalized question banks, difficulty-aware assignments, and gradebook analytics. I also developed real-time pronunciation feedback using streaming speech recognition, phoneme- and suffix-aware features, and a lightweight MLP, achieving RMSE = 0.121 and end-to-end pronunciation feedback in under 600 ms.</p>
            <p>My broader interest is in educational tools that support meaningful feedback and help students retain agency in their learning.</p>
          </section>

          <section id="experience">
            <h2>Technical experience</h2>
            {experience.map(item => <article className="experience-entry" key={item.title}>
              <div className="dated-entry"><div><h3>{item.title}</h3><p className="muted">{item.organization}</p></div><p className="entry-date">{item.period}</p></div>
              <p>{item.description}</p>
            </article>)}
          </section>

          <section id="service">
            <h2>Leadership & service</h2>
            <article className="experience-entry">
              <div className="dated-entry"><div><h3>President, SBHacks</h3><p className="muted">UC Santa Barbara</p></div><p className="entry-date">Sept. 2024 – Present</p></div>
              <p>I lead UCSB’s 24-hour collegiate hackathon for 400+ participants, overseeing teams across logistics, sponsorships, marketing, design, and technical operations. I manage partnerships and fundraising, securing approximately $40,000 in sponsorships.</p>
            </article>
            <article className="experience-entry">
              <div className="dated-entry"><div><h3>Secretary–General & Chair, Model United Nations</h3><p className="muted">Model United Nations at UCSB · Future We Want MUN</p></div><p className="entry-date">Jan. 2023 – Present</p></div>
              <p>I have chaired 10+ committees on technology policy, AI, education, and digital wellbeing, led workshops at the United Nations headquarters, and helped organize GauchoMUN and SBIMUN conferences.</p>
            </article>
          </section>

          <section id="personal" className="personal-section">
            <div><h2>Beyond research</h2><p>Outside my research, I enjoy building community through hackathons and Model UN. I also make art and share it on <a href="https://narasimhasniche.weebly.com">Narasimha’s Niche <span aria-hidden="true">↗</span></a>.</p></div>
            <img src={asset('/images/leisure.png')} alt="Pranav outside of work" width="180" height="140" loading="lazy" />
          </section>

          <footer><p>© 2026 Pranav Gunhal <span>Last updated November 2026</span></p><a href="#about">Back to top ↑</a></footer>
        </main>
      </div>
    </>
  );
}
