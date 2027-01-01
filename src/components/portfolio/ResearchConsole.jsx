'use client';
import { useEffect, useRef, useState } from 'react';
import curriculum from '../../data/portfolio/curriculum.json';
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const asset = path => `${base}${path}`;
const projects = [
  { id: 'unreel', verb: 'Intervene', name: '01 / Unreel', summary: 'Software interrupts habitual scrolling.' },
  { id: 'hax', verb: 'Collaborate', name: '02 / Human–AI chess', summary: 'People and AI share decisions.' },
  { id: 'articulation', verb: 'Recommend', name: '03 / Course articulation', summary: 'Faculty review model predictions.' },
];
const stages = [
  { name: 'None', title: 'No intervention', text: 'The app tracks Reels use without interrupting. Messaging and other activities remain available.' },
  { name: 'Vibration', title: 'A vibration cue', text: 'After three minutes of continuous Reels use, the phone vibrates. The user can choose to stop scrolling.' },
  { name: 'Sound', title: 'Sound joins the vibration', text: 'If scrolling continues for another five seconds, the app adds an audible cue.' },
  { name: 'Puzzle', title: 'A puzzle interrupts scrolling', text: 'After another ten seconds, an arithmetic puzzle must be resolved to end the intervention.' },
];
export default function ResearchConsole() {
  const [selected, setSelected] = useState('unreel');
  const [ready, setReady] = useState(false);
  const [stage, setStage] = useState(0);
  const tabs = useRef([]);
  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.slice(1);
      const id = hash === 'chess' ? 'hax' : hash === 'transfer' ? 'articulation' : hash;
      if (projects.some(project => project.id === id)) setSelected(id);
    };
    sync(); setReady(true);
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  function choose(id) {
    setSelected(id);
    window.history.replaceState(null, '', `#${id}`);
  }
  function navigate(event, index) {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % projects.length;
    if (event.key === 'ArrowLeft') next = (index + projects.length - 1) % projects.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = projects.length - 1;
    if (next !== undefined) { event.preventDefault(); choose(projects[next].id); tabs.current[next]?.focus(); }
  }
  const visible = id => !ready || selected === id;
  return <div className="portfolio-simple"><main>
    <a href={asset('/')}>Pranav Gunhal</a><span className="site-label"> / Selected work</span>
    <h1>Who makes the decision?</h1>
    <p>Three projects about how software and people share responsibility: interrupting a habit, collaborating in chess, and supporting faculty decisions.</p>
    <p className="soft">Explore a project, or go straight to the <a href="#writing">writing sample</a>.</p>
    <div className="project-selector" role={ready ? 'tablist' : undefined} aria-label="Selected work">
      {projects.map((project, index) => <a key={project.id} id={`tab-${project.id}`} ref={element => { tabs.current[index] = element; }} href={`#${project.id}`} role={ready ? 'tab' : undefined} aria-selected={ready ? selected === project.id : undefined} aria-controls={ready ? project.id : undefined} tabIndex={ready && selected !== project.id ? -1 : 0} onClick={event => { event.preventDefault(); choose(project.id); }} onKeyDown={event => navigate(event, index)}>
        <span className="project-verb">{project.verb}</span><span className="project-subtitle">{project.name}</span><span className="project-summary">{project.summary}</span>
      </a>)}
    </div>
    <section id="unreel" role={ready ? 'tabpanel' : undefined} aria-labelledby="tab-unreel" tabIndex={0} hidden={!visible('unreel')}>
      <h2>Intervene</h2><p className="project-subtitle">01 / Unreel</p>
      <p>I built an iOS app that detects Instagram Reels and progressively interrupts extended scrolling. Messaging stays usable; the user can stop before the next intervention.</p>
      <div className="unreel-exhibit">
        <figure><a href={asset('/portfolio/unreel-interface.png')}><img src={asset('/portfolio/unreel-interface.png')} alt="Original Unreel home and intervention settings screens, showing example usage" width="1036" height="854" /></a><figcaption>Original app screens; the usage values shown are examples.</figcaption></figure>
        <div className="intervention">
          <fieldset><legend>Intervention sequence</legend><div className="stage-options">{stages.map((item, index) => <label key={item.name}><input type="radio" name="intervention" disabled={!ready} checked={stage === index} onChange={() => setStage(index)} /><span>{item.name}</span></label>)}</div></fieldset>
          <div className="stage-description" aria-live="polite" aria-atomic="true"><p className="soft">{stage + 1} / 4</p><h3>{stages[stage].title}</h3><p>{stages[stage].text}</p></div>
          <noscript><p>The sequence progresses from no intervention to vibration, then sound, then a puzzle if scrolling continues.</p></noscript><p className="caption">Manual illustration of the intervention sequence, not elapsed time. Sound and vibration are described visually.</p>
        </div>
      </div>
      <p>I designed the interventions and ran a feasibility study with five people over 1–2 days each, comparing session logs with interviews. Eleven of 16 logged sessions ended during vibration or sound, before the puzzle.</p>
      <p>Some participants moved to short videos in other apps. Interrupting a recorded Instagram session did not necessarily reduce overall viewing.</p>
      <p className="resource-links"><a href={asset('/portfolio/unreel-poster.pdf')}>Research poster</a><a href="https://github.com/pgunhal/unreel">Earlier prototype & code</a></p>
      <details><summary>Implementation</summary><p>A ReplayKit extension captures screen frames, and a Core ML classifier detects Reels activity. The app then schedules progressive interventions.</p><a href={asset('/portfolio/unreel-system.png')}><img src={asset('/portfolio/unreel-system.png')} alt="Unreel architecture linking the ReplayKit extension, classifier, and intervention app" width="2112" height="872" /></a><p><a href={asset('/portfolio/data/unreel.json')}>Pilot aggregates and intervention documentation</a></p></details>
    </section>
    <section id="hax" role={ready ? 'tabpanel' : undefined} aria-labelledby="tab-hax" tabIndex={0} hidden={!visible('hax')}>
      <h2>Collaborate</h2><p className="project-subtitle">02 / Human–AI chess</p>
      <p>In hand-and-brain chess, one partner selects a piece and the other chooses its move. Human and AI partners can switch these responsibilities; our team studied when people choose to switch.</p>
      <figure><a href={asset('/portfolio/hax-role-switching.png')}><img src={asset('/portfolio/hax-role-switching.png')} alt="Human and AI alternate between selecting a piece and choosing its move, with role switches across turns" width="1179" height="399" /></a><figcaption>The published study’s role-allocation task. Open the figure for a closer view.</figcaption></figure>
      <p>I contributed behavioral, video, and chess-feature modeling to investigate role-switching decisions. The study covered 1,100+ decisions from 21 participants. Its behavioral model achieved 0.56 PR-AUC, compared with a random baseline of 0.39—a measure of how well it identified switching decisions across prediction thresholds.</p>
      <p>In a separate, ongoing project, I design and benchmark a Socratic chess tutor: can an AI question a learner’s reasoning without giving away an unmentioned move?</p>
      <p className="resource-links"><a href="https://arxiv.org/abs/2509.20666">Paper · accepted to ACM IUI 2027</a><a href={asset('/portfolio/data/hax.json')}>Modeling notes and tutor benchmarks</a></p>
    </section>
    <section id="articulation" role={ready ? 'tabpanel' : undefined} aria-labelledby="tab-articulation" tabIndex={0} hidden={!visible('articulation')}>
      <h2>Recommend</h2><p className="project-subtitle">03 / Course articulation</p>
      <p>Articulation determines which community college courses count toward a university degree. I study what course documents reveal about these matches and build models to support faculty review. Faculty retain the final decision.</p>
      <p>I led the research and writing for a study of documented curricular coverage. One comparison asks how much of UCSB’s Fall 2026 CS 32 syllabus appears in the documents of 35 articulated community college courses.</p>
      <figure className="coverage-figure"><figcaption>Mean documented coverage of 26 CS 32 topics</figcaption><div className="coverage-bars">{curriculum.summary.filter(row => row.course === 'CS32' && row.year === 'F26').map(row => <div key={row.source} className="coverage-row"><span>{{description:'Descriptions',slo:'Learning outcomes',cor:'Course outlines'}[row.source]}</span><span className="coverage-track"><i style={{width:`${row.value * 100}%`}} /></span><span>{(row.value * 100).toFixed(1)}%</span></div>)}</div><p className="caption">Coverage measures what documents say, not what students were taught. Each document type is assessed separately.</p></figure>
      <p>Full course outlines expose more of the documented curriculum than brief descriptions. The <a href={asset('/portfolio/ccsc-topic-coverage.png')}>full topic-level figure</a> also compares coverage of retained, removed, and newly introduced syllabus topics.</p>
      <p>In related work, I led research, implementation, analysis, and writing for a model that predicts course equivalencies using 628 courses from 116 colleges. Its pooled F1 is 0.872, balancing precision and recall for predicted matches. The model recommends candidates for review; it does not award transfer credit. I am revising this manuscript for ITiCSE 2027.</p>
      <p className="resource-links"><a href={asset('/portfolio/ccsc-curricular-gaps.pdf')}>CCSC manuscript</a><a href={asset('/portfolio/data/curriculum.json')}>Coverage data</a><a href={asset('/portfolio/data/faculty.json')}>Articulation model results</a></p>
    </section>
    <section id="writing" aria-labelledby="writing-title"><h2 id="writing-title">Writing sample</h2><p><a href={asset('/portfolio/ccsc-curricular-gaps.pdf')}>Identifying Curricular Gaps in California’s CS Transfer Pathways</a></p><p>I led the research and writing. Submitted to CCSC Southwest 2027 · 18 pages.</p><p><a href={asset('/cv.pdf')}>CV</a></p></section>
  </main></div>;
}
