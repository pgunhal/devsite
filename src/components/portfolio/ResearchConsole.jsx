'use client';
import { useEffect, useRef, useState } from 'react';
import CourseReview from './CourseReview';
import HaxPipeline from './HaxPipeline';
import UnreelArtifact from './UnreelArtifact';
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const asset = path => `${base}${path}`;
const projects = [
  { id: 'unreel', verb: 'Intervene', name: 'Unreel' },
  { id: 'hax', verb: 'Collaborate', name: 'HAX' },
  { id: 'articulation', verb: 'Recommend', name: 'Computing education' },
];
export default function ResearchConsole() {
  const [selected, setSelected] = useState('unreel');
  const [ready, setReady] = useState(false);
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
    <header className="portfolio-nav"><a href={asset('/')}>Pranav Gunhal</a><nav aria-label="Portfolio navigation"><a href={asset('/portfolio/ccsc-curricular-gaps.pdf')}>Writing Sample</a><a href={asset('/cv.pdf')}>CV</a></nav></header>
    <h1 className="sr-only">Pranav Gunhal · UCSC portfolio</h1>
    <div className="project-selector" role={ready ? 'tablist' : undefined} aria-label="Selected work">
      {projects.map((project, index) => <a key={project.id} id={`tab-${project.id}`} ref={element => { tabs.current[index] = element; }} href={`#${project.id}`} role={ready ? 'tab' : undefined} aria-selected={ready ? selected === project.id : undefined} aria-controls={ready ? project.id : undefined} tabIndex={ready && selected !== project.id ? -1 : 0} onClick={event => { event.preventDefault(); choose(project.id); }} onKeyDown={event => navigate(event, index)}>
        <span className="project-verb">{project.verb}</span><span className="project-subtitle">{project.name}</span>
      </a>)}
    </div>
    <section id="unreel" role={ready ? 'tabpanel' : undefined} aria-labelledby="tab-unreel" tabIndex={0} hidden={!visible('unreel')}><UnreelArtifact active={selected==='unreel'}/></section>
    <section id="hax" role={ready ? 'tabpanel' : undefined} aria-labelledby="tab-hax" tabIndex={0} hidden={!visible('hax')}><HaxPipeline/></section>
    <section id="articulation" role={ready ? 'tabpanel' : undefined} aria-labelledby="tab-articulation" tabIndex={0} hidden={!visible('articulation')}><CourseReview/></section>
  </main></div>;
}
