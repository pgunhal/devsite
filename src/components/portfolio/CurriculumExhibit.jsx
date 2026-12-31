'use client';
import { useState } from 'react';
import data from '../../data/portfolio/curriculum.json';
import faculty from '../../data/portfolio/faculty.json';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
const sources={description:'Description',slo:'Learning outcomes',cor:'Full course outline'};
export default function CurriculumExhibit() {
  const [course,setCourse]=useState('CS32');
  const [year,setYear]=useState('F26');
  const [source,setSource]=useState('cor');
  const [expanded,setExpanded]=useState(false);
  const [example,setExample]=useState(0);
  const rows=data.measurements.filter(r=>r.course===course&&r.year===year&&r.source===source).sort((a,b)=>a.value-b.value||a.name.localeCompare(b.name));
  const stat=data.summary.find(r=>r.course===course&&r.year===year&&r.source===source);
  const availability=data.availability.find(r=>r.course===course&&r.year===year);
  const shown=expanded?rows:[...rows.slice(0,4),...rows.slice(-4)];
  const f=faculty.examples[example];
  return <>
    <p>CCSC examines how documented course content varies across articulation agreements and syllabus versions.</p>
    <div className="rc-instrument rc-curriculum-instrument">
      <div className="rc-controls"><label>UCSB course<select aria-label="UCSB course" value={course} onChange={e=>{setCourse(e.target.value);setExpanded(false)}}>{['CS16','CS24','CS32'].map(c=><option key={c}>{c}</option>)}</select></label><label>Syllabus<select aria-label="Syllabus" value={year} onChange={e=>{setYear(e.target.value);setExpanded(false)}}><option value="F24">Fall 2024</option><option value="F26">Fall 2026</option></select></label><label>Document source<select aria-label="Document source" value={source} onChange={e=>setSource(e.target.value)}>{Object.entries(sources).map(([id,label])=><option value={id} key={id}>{label}</option>)}</select></label></div>
      <div className="rc-coverage-summary" aria-live="polite"><p><strong>{(stat.value*100).toFixed(1)}%</strong> mean documented coverage across all {stat.topics} topics</p><span>{stat.n} / {availability.recorded} records with complete documents · 95% CI {(stat.low*100).toFixed(1)}–{(stat.high*100).toFixed(1)}%</span></div>
      <ul className="rc-compact-chart" aria-label={`${sources[source]} topic coverage for ${course}, ${year}`}>
        {shown.map(r=><li key={r.topic}><span>{r.name}</span><i aria-hidden="true"><em style={{width:`${r.value*100}%`}}/></i><b title={`${r.matched} of ${r.n} articulated courses`}>{(r.value*100).toFixed(1)}%</b></li>)}
      </ul>
      <div className="rc-chart-footer"><p className="rc-note">{expanded?`All ${rows.length} topics.`:'Four lowest- and four highest-coverage topics in the current selection.'}</p><button type="button" className="rc-text-button" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded?'Show fewer topics':`Show all ${rows.length} topics`}</button></div>
    </div>
    <p className="rc-note">Coverage measures documented keyword matches, not what students were taught. Incomplete records are excluded; syllabus versions use their associated articulation cohorts.</p>
    <p className="rc-contribution"><strong>My role:</strong> I led the research, implementation, analyses, and writing for the CCSC and ITiCSE investigations.</p>
    <p className="rc-project-links"><a href={`${base}/portfolio/ccsc-curricular-gaps.pdf`}>CCSC manuscript · submitted to Southwest 2027 ↗</a><a href={`${base}/portfolio/data/curriculum.json`}>Full coverage data</a></p>
    <details className="rc-faculty-details"><summary>ITiCSE · course articulation prediction</summary><p>This related study predicts course equivalencies from historical articulation decisions. The example below is a saved faculty-review comparison.</p>
      <div className="rc-controls"><label>Course comparison<select aria-label="Course comparison" value={example} onChange={e=>setExample(Number(e.target.value))}>{faculty.examples.map((r,i)=><option key={r.key} value={i}>{r.institution} · {r.course} → {r.target}</option>)}</select></label></div>
      <div className="rc-faculty-columns"><article><h4>{f.institution} · {f.course}</h4><p>{f.title}</p><div className="rc-document">{f.description}</div></article><article><h4>UCSB {f.target}</h4><div className="rc-document">{f.targetDescription}…</div></article></div>
      <p className="rc-faculty-result" aria-live="polite"><strong>{f.recommendation?'Candidate for faculty review':'No positive recommendation'}</strong> · score {f.score.toFixed(3)} · historical pair: {f.historicalMatch?'articulated':'not labelled equivalent'}</p>
      <p className="rc-note">{faculty.source}</p><p>{faculty.metrics.courses} courses from {faculty.metrics.colleges} colleges. Pooled F1 {faculty.metrics.pooledF1.toFixed(3)}; within-distribution F1 {faculty.metrics.withinDistributionF1.toFixed(3)}. These benchmark values are not calculated from the displayed examples.</p><p className="rc-note">Manuscript in preparation for ACM ITiCSE 2027.</p><a href={`${base}/portfolio/data/faculty.json`}>Saved comparisons and sources</a>
    </details>
  </>;
}
