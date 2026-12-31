'use client';
import { useState } from 'react';
import data from '../../data/portfolio/curriculum.json';
import faculty from '../../data/portfolio/faculty.json';
const sources={description:'Description',slo:'Learning outcomes',cor:'Full course outline'};
const sets={retained:'Retained','F24_only':'F24 only','F26_only':'F26 only'};
export default function CurriculumExhibit() {
  const [view,setView]=useState('coverage');
  const [course,setCourse]=useState('CS32');
  const [year,setYear]=useState('F26');
  const [source,setSource]=useState('cor');
  const [topic,setTopic]=useState(null);
  const [example,setExample]=useState(0);
  const rows=data.measurements.filter(r=>r.course===course&&r.year===year&&r.source===source).sort((a,b)=>a.value-b.value);
  const stat=data.summary.find(r=>r.course===course&&r.year===year&&r.source===source);
  const availability=data.availability.find(r=>r.course===course&&r.year===year);
  const chosen=rows.find(r=>r.topic===topic)||rows[0];
  const evidence=data.measurements.filter(r=>r.course===course&&r.year===year&&r.topic===chosen.topic);
  const f=faculty.examples[example];
  return <>
    <div className="rc-subnav" aria-label="Computing education studies"><button type="button" aria-pressed={view==='coverage'} onClick={()=>setView('coverage')}>A / CCSC · documented coverage</button><button type="button" aria-pressed={view==='faculty'} onClick={()=>setView('faculty')}>B / ITiCSE · faculty review</button></div>
    {view==='coverage'?<div className="rc-instrument rc-curriculum-instrument">
      <div className="rc-controls"><label>UCSB course<select value={course} onChange={e=>{setCourse(e.target.value);setTopic(null)}}>{['CS16','CS24','CS32'].map(c=><option key={c}>{c}</option>)}</select></label><label>Syllabus<select value={year} onChange={e=>setYear(e.target.value)}><option value="F24">Fall 2024</option><option value="F26">Fall 2026</option></select></label><label>Document source<select value={source} onChange={e=>setSource(e.target.value)}>{Object.entries(sources).map(([id,label])=><option value={id} key={id}>{label}</option>)}</select></label></div>
      <div className="rc-coverage-stats" aria-live="polite"><div><b>{(stat.value*100).toFixed(1)}<small>%</small></b><span>mean documented coverage</span></div><p>{stat.n} of {availability.recorded} articulation records · {stat.topics} topics<br/>{availability.recorded-availability.analyzed} records excluded for incomplete documents<br/>95% CI {(stat.low*100).toFixed(1)}–{(stat.high*100).toFixed(1)}%<br/><span className="rc-note">Precomputed college-cluster bootstrap</span></p></div>
      <div className="rc-coverage-grid"><div className="rc-topic-list" role="group" aria-label="Topic coverage, select a row to compare sources">{rows.map(r=><button type="button" key={r.topic} className={chosen.topic===r.topic?'active':''} onClick={()=>setTopic(r.topic)} aria-pressed={chosen.topic===r.topic}><span>{r.name}</span><i aria-hidden="true"><em style={{width:`${100*r.value}%`}}/></i><b>{(r.value*100).toFixed(1)}%</b></button>)}</div>
      <aside className="rc-topic-inspector"><div className="rc-panel-label">SOURCE COMPARISON</div><h3>{chosen.name}</h3><p className="rc-note">{sets[data.topics.find(t=>t.id===chosen.topic)?.set]}</p>{evidence.map(r=><div className="rc-source-row" key={r.source}><span>{sources[r.source]}</span><b>{r.matched} / {r.n}</b><meter min="0" max="1" value={r.value}>{(r.value*100).toFixed(1)}%</meter></div>)}<p className="rc-note">A match is documented keyword evidence. No match can mean missing documentation or terminology that the matcher missed; it is not evidence that a student was never taught the topic.</p><a href="/portfolio/ccsc-curricular-gaps.pdf">Inspect the manuscript</a></aside></div>
      <p className="rc-note">{data.source}. Year-specific articulation cohorts; changing the syllabus also changes the associated cohort. The manuscript separately reports common-cohort comparisons. Historical course outlines were not consistently available.</p>
    </div>:<div className="rc-instrument rc-faculty-instrument">
      <div className="rc-controls"><label>Saved course comparison<select value={example} onChange={e=>setExample(Number(e.target.value))}>{faculty.examples.map((r,i)=><option key={r.key} value={i}>{r.institution} · {r.course} → {r.target}</option>)}</select></label></div>
      <div className="rc-faculty-columns"><article><div className="rc-panel-label">COMMUNITY COLLEGE</div><h3>{f.institution}</h3><p><b>{f.course} · {f.title}</b></p><div className="rc-document">{f.description}</div></article><article><div className="rc-panel-label">RECEIVING COURSE</div><h3>UCSB {f.target}</h3><div className="rc-document">{f.targetDescription}…</div></article></div>
      <div className="rc-recommendation" aria-live="polite"><div><span className="rc-panel-label">SAVED CIC RECOMMENDATION</span><h3>{f.recommendation?'Candidate for faculty review':'No positive recommendation'}</h3></div><p>Model score <b>{f.score.toFixed(3)}</b><br/>Historical pair: {f.historicalMatch?'articulated':'not labelled equivalent'}</p></div>
      <p className="rc-note">{faculty.source} A score is a saved model output, not an automatic articulation decision.</p>
      <div className="rc-small-metrics"><span><b>{faculty.metrics.courses}</b> courses</span><span><b>{faculty.metrics.colleges}</b> colleges</span><span><b>{faculty.metrics.pooledF1.toFixed(3)}</b> pooled F1</span><span><b>{faculty.metrics.withinDistributionF1.toFixed(3)}</b> within-distribution F1</span></div><p className="rc-note">Benchmark scope from the updated CV. These aggregate F1 values are not computed from the five displayed examples.</p>
    </div>}
    <details className="rc-methods"><summary>My role, papers & reproducibility</summary><p>I led both investigations: problem formulation, computational implementation, analysis, and manuscript writing. CCSC examines documented topic coverage and curriculum change. ITiCSE predicts course equivalencies from historical articulation decisions; these are separate research questions.</p><p><b>CCSC:</b> submitted to CCSC Southwest 2027. <b>ITiCSE:</b> manuscript in preparation for submission to ACM ITiCSE 2027, as stated in my updated CV.</p><p><a href="/portfolio/ccsc-curricular-gaps.pdf">CCSC writing sample</a> · <a href="/portfolio/data/curriculum.json">Coverage data</a> · <a href="/portfolio/data/faculty.json">Saved faculty-review examples</a></p><p>The explorer displays 432 topic/source measurements exported from the frozen research release. Source means are reproduced exactly before JSON export; no statistical model is run in the browser.</p></details>
  </>;
}
