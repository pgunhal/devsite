'use client';
import { useEffect, useRef, useState } from 'react';
import HaxExhibit from './HaxExhibit';
import CurriculumExhibit from './CurriculumExhibit';
import UnreelExhibit from './UnreelExhibit';
import curriculum from '../../data/portfolio/curriculum.json';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
const asset=p=>`${base}${p}`;
const exhibits=[{id:'hax',number:'01',label:'Human–AI collaboration',verb:'Inspect a decision',type:'chess'},{id:'curriculum',number:'02',label:'Computing education',verb:'Compare the evidence',type:'matrix'},{id:'unreel',number:'03',label:'Digital wellbeing',verb:'Experience an intervention',type:'phone'}];
function Preview({type}) {
 if(type==='chess')return <div className="rc-preview-chess" aria-hidden="true">{Array.from({length:16},(_,i)=><i key={i}>{i===5?'♘':i===10?'♟':''}</i>)}</div>;
 if(type==='matrix')return <div className="rc-preview-matrix" aria-hidden="true">{curriculum.measurements.filter(r=>r.course==='CS32'&&r.year==='F26'&&r.source==='cor').map(r=><i key={r.topic} style={{opacity:Math.max(.12,r.value)}}/>)}</div>;
 return <div className="rc-preview-phone" aria-hidden="true"><i/><span>Unreel</span><b>03:00</b><small>vibration → sound → puzzle</small></div>;
}
export default function ResearchConsole(){
 const [command,setCommand]=useState('');const [message,setMessage]=useState('');const input=useRef(null);
 useEffect(()=>{const fn=e=>{if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)){e.preventDefault();input.current?.focus()}};document.addEventListener('keydown',fn);return()=>document.removeEventListener('keydown',fn)},[]);
 function run(e){e.preventDefault();const c=command.trim().toLowerCase();const target=({projects:'workstation','open hax':'hax','open curriculum':'curriculum','open unreel':'unreel',papers:'writing-sample',help:'workstation'})[c];if(target){document.getElementById(target)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});setMessage(`Opened ${target==='workstation'?'projects':target}.`)}else setMessage('Commands: projects · open hax · open curriculum · open unreel · papers');}
 return <div className="research-console">
  <a className="rc-skip" href="#workstation">Skip to projects</a>
  <header className="rc-header"><a className="rc-brand" href={asset('/')}>PG <span>/ research console</span></a><nav aria-label="Research portfolio"><a href="#hax">01 HAX</a><a href="#curriculum">02 Education</a><a href="#unreel">03 Unreel</a><a href="#writing-sample">Writing sample</a><a href={asset('/cv.pdf')}>CV ↗</a></nav></header>
  <main>
    <section className="rc-workstation" id="workstation" aria-labelledby="rc-title">
      <div className="rc-identity"><div><p className="rc-kicker">UCSC COMPUTATIONAL MEDIA / PhD PORTFOLIO</p><h1 id="rc-title">Pranav Gunhal</h1><p>Three research exhibits. Methods, working interactions, and the evidence behind them.</p></div><div className="rc-identity-meta"><span>UC Santa Barbara</span><span>Human–AI interaction</span><a href="mailto:pgunhal@ucsb.edu">pgunhal@ucsb.edu ↗</a></div></div>
      <div className="rc-launcher" aria-label="Open a research exhibit">{exhibits.map(x=><a className={`rc-entry rc-entry-${x.type}`} key={x.id} href={`#${x.id}`}><span className="rc-entry-no">{x.number} / EXHIBIT</span><Preview type={x.type}/><div><h2>{x.label}</h2><p>{x.verb} <span aria-hidden="true">↗</span></p></div></a>)}</div>
      <div className="rc-console-bar"><form onSubmit={run}><label htmlFor="rc-command">&gt;</label><input id="rc-command" ref={input} value={command} onChange={e=>setCommand(e.target.value)} placeholder="open hax" autoComplete="off" spellCheck="false" aria-describedby="rc-command-hint"/><button type="submit">Run ↵</button></form><span id="rc-command-hint">Optional command line <kbd>/</kbd></span><a href="#writing-sample">CCSC writing sample →</a></div><p className="rc-command-output" role="status">{message}</p>
      <noscript><p className="rc-note">Interactive controls need JavaScript. The study descriptions, original materials, writing sample, and downloadable data remain available below.</p></noscript>
    </section>
    <section id="hax" className="rc-exhibit rc-exhibit-hax" aria-labelledby="hax-title"><header className="rc-exhibit-header"><div className="rc-section-no">01</div><div><p className="rc-kicker">HUMAN-AI EXPERIENCE LAB / TWO DISTINCT STUDIES</p><h2 id="hax-title">Who makes the next decision?</h2><p>Hand-and-brain role switching, exploratory models, and saved Socratic tutor trials.</p></div><a href="https://arxiv.org/abs/2509.20666">IUI 2027 paper ↗</a></header><HaxExhibit/></section>
    <section id="curriculum" className="rc-exhibit rc-exhibit-curriculum" aria-labelledby="curriculum-title"><header className="rc-exhibit-header"><div className="rc-section-no">02</div><div><p className="rc-kicker">COMPUTING EDUCATION / CCSC + ITiCSE</p><h2 id="curriculum-title">What does an equivalency leave out?</h2><p>Inspect documented topic coverage, then review a separate articulation prediction.</p></div></header><CurriculumExhibit/></section>
    <section id="unreel" className="rc-exhibit rc-exhibit-unreel" aria-labelledby="unreel-title"><header className="rc-exhibit-header"><div className="rc-section-no">03</div><div><p className="rc-kicker">UNREEL / NATIVE iOS INTERVENTION STUDY</p><h2 id="unreel-title">When does a nudge become friction?</h2><p>Step through the intervention. Compare logged behavior with interview evidence.</p></div><a href={asset('/portfolio/unreel-poster.pdf')}>Research poster ↗</a></header><UnreelExhibit/></section>
    <section id="writing-sample" className="rc-writing" aria-labelledby="writing-title"><div><p className="rc-kicker">WRITING SAMPLE / SUBMITTED TO CCSC SOUTHWEST 2027</p><h2 id="writing-title">Identifying Curricular Gaps in California’s Computer Science Transfer Pathways</h2><p>I led the research, implementation, analyses, and manuscript writing. The study examines 485 articulation records across three lower-division courses. The supplied anonymized manuscript is preserved unchanged.</p><p><a className="rc-primary-link" href={asset('/portfolio/ccsc-curricular-gaps.pdf')}>Read writing sample · 18 pages ↗</a></p><a href={asset('/portfolio/ccsc-curricular-gaps.pdf')} download>Download PDF</a></div><a className="rc-writing-figure" href={asset('/portfolio/ccsc-topic-coverage.png')}><img src={asset('/portfolio/ccsc-topic-coverage.png')} alt="CCSC manuscript Figure 1: documented topic coverage across retained and changed syllabus topics" loading="lazy"/></a></section>
    <footer className="rc-footer"><a href={asset('/')}>← Main academic website</a><span>3 interactive exhibits · 3 still figures + video cover · 51 seconds of video</span><a href={asset('/portfolio/data/provenance.json')}>Sources & export provenance ↗</a><span>Updated December 2026</span></footer>
  </main>
 </div>;
}
