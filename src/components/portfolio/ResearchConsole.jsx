import HaxExhibit from './HaxExhibit';
import CurriculumExhibit from './CurriculumExhibit';
import UnreelExhibit from './UnreelExhibit';
import curriculum from '../../data/portfolio/curriculum.json';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
const asset=p=>`${base}${p}`;
const projects=[{id:'hax',label:'HAX',description:'Human–AI collaboration',type:'chess'},{id:'curriculum',label:'Computing education',description:'Curricular analysis',type:'matrix'},{id:'unreel',label:'Unreel',description:'Digital wellbeing',type:'phone'}];
function Preview({type}) {
 if(type==='chess')return <div className="rc-preview-chess" aria-hidden="true">{Array.from({length:16},(_,i)=><i key={i}>{i===5?'♘':i===10?'♟':''}</i>)}</div>;
 if(type==='matrix')return <div className="rc-preview-matrix" aria-hidden="true">{curriculum.measurements.filter(r=>r.course==='CS32'&&r.year==='F26'&&r.source==='cor').map(r=><i key={r.topic} style={{opacity:Math.max(.12,r.value)}}/>)}</div>;
 return <div className="rc-preview-phone" aria-hidden="true"><i/><span>Unreel</span><b>03:00</b><small>vibration → sound → puzzle</small></div>;
}
export default function ResearchConsole(){
 return <div className="research-console">
  <a className="rc-skip" href="#workstation">Skip to projects</a>
  <header className="rc-header"><a className="rc-brand" href={asset('/')}>Pranav Gunhal</a><nav aria-label="Research portfolio"><a href="#hax">HAX</a><a href="#curriculum">Computing education</a><a href="#unreel">Unreel</a><a href="#writing-sample">Writing sample</a><a href={asset('/cv.pdf')}>CV ↗</a></nav></header>
  <main>
    <section className="rc-workstation" id="workstation" aria-labelledby="rc-title">
      <div className="rc-identity"><div><p className="rc-selection-date">Selected work · 2026</p><h1 id="rc-title">Research & projects</h1><p>Human–AI interaction, computing education, and digital wellbeing.</p></div></div>
      <div className="rc-launcher" aria-label="Research projects">{projects.map(x=><a className={`rc-entry rc-entry-${x.type}`} key={x.id} href={`#${x.id}`}><Preview type={x.type}/><div><h2>{x.label}</h2><p>{x.description} <span aria-hidden="true">↗</span></p></div></a>)}</div>
      <p className="rc-landing-links"><a href={asset('/#publications')}>Publications</a><a href="#writing-sample">Writing sample</a><a href={asset('/cv.pdf')}>CV</a></p>
      <noscript><p className="rc-note">The chart and phone controls need JavaScript. Papers, research data, and the writing sample remain available below.</p></noscript>
    </section>
    <section id="hax" className="rc-exhibit rc-exhibit-hax" aria-labelledby="hax-title"><header className="rc-exhibit-header"><div><p className="rc-section-context">Human-AI Experience Lab · UC Santa Barbara</p><h2 id="hax-title">Human–AI collaboration</h2></div></header><HaxExhibit/></section>
    <section id="curriculum" className="rc-exhibit rc-exhibit-curriculum" aria-labelledby="curriculum-title"><header className="rc-exhibit-header"><div><p className="rc-section-context">Computing education · CCSC + ITiCSE</p><h2 id="curriculum-title">Computer Science Transfer Pathways</h2></div></header><CurriculumExhibit/></section>
    <section id="unreel" className="rc-exhibit rc-exhibit-unreel" aria-labelledby="unreel-title"><header className="rc-exhibit-header"><div><p className="rc-section-context">Digital wellbeing · iOS</p><h2 id="unreel-title">Unreel</h2></div></header><UnreelExhibit/></section>
    <section id="writing-sample" className="rc-writing" aria-labelledby="writing-title"><div><h2 id="writing-title">Writing sample</h2><h3><a href={asset('/portfolio/ccsc-curricular-gaps.pdf')}>Identifying Curricular Gaps in California’s Computer Science Transfer Pathways ↗</a></h3><p>Submitted to CCSC Southwest 2027 · I led the research and writing.</p><a href={asset('/portfolio/ccsc-curricular-gaps.pdf')} download>Download PDF · 18 pages</a></div></section>
    <footer className="rc-footer"><a href={asset('/')}>Main academic website</a><a href={asset('/portfolio/data/provenance.json')}>Research sources</a><span>Updated December 2026</span></footer>
  </main>
 </div>;
}
