'use client';
import { useEffect, useRef, useState } from 'react';
import data from '../../data/portfolio/course-evidence.json';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
function DocumentText({ document, spans, selected, label }) {
  const region=useRef(null);
  const text=Array.from(document.text);
  const marks=spans.filter(s=>s.document===document.id);
  const cuts=[...new Set([0,text.length,...marks.flatMap(s=>[s.start,s.end])])].sort((a,b)=>a-b);
  useEffect(()=>{
    const container=region.current;
    const match=container?.querySelector('[data-selected="true"]');
    if(container)container.scrollTop=match?Math.max(0,match.getBoundingClientRect().top-container.getBoundingClientRect().top+container.scrollTop-70):0;
  },[selected,document.id]);
  return <div className="source-document" ref={region} tabIndex={0} role="region" aria-label={label}>
    {cuts.slice(0,-1).map((start,index)=>{
      const end=cuts[index+1],hits=marks.filter(s=>s.start<end&&s.end>start);
      const active=hits.some(s=>s.topic===selected);
      return hits.length?<mark key={start} data-selected={active?'true':undefined} title={[...new Set(hits.map(s=>s.name))].join('; ')}>{text.slice(start,end).join('')}</mark>:<span key={start}>{text.slice(start,end).join('')}</span>;
    })}
  </div>;
}
export default function CourseReview(){
 const [courseId,setCourse]=useState('CS24');
 const [exampleId,setExample]=useState(data.courses.find(c=>c.id==='CS24').examples[0].id);
 const [topicId,setTopic]=useState('');
 const course=data.courses.find(c=>c.id===courseId);
 const example=course.examples.find(e=>e.id===exampleId)||course.examples[0];
 const initial=example.matches.find(m=>m.spans.length)?.topic||course.topics[0].id;
 const topic=course.topics.find(t=>t.id===topicId)||course.topics.find(t=>t.id===initial);
 const match=example.matches.find(m=>m.topic===topic.id);
 const allSpans=example.matches.flatMap(m=>m.spans.map(s=>({...s,topic:m.topic,name:course.topics.find(t=>t.id===m.topic).name})));
 const syllabusSpans=topic.syllabusEvidence.map(s=>({...s,topic:topic.id,name:topic.name}));
 const syllabusDoc=course.syllabi.find(s=>s.id===syllabusSpans[0]?.document)||course.syllabi[0];
 function changeCourse(id){const c=data.courses.find(c=>c.id===id);setCourse(id);setExample(c.examples[0].id);setTopic('');}
 return <div className="course-review">
  <div className="review-controls"><label>UCSB course<select aria-label="UCSB course" value={course.id} onChange={e=>changeCourse(e.target.value)}>{data.courses.map(c=><option key={c.id} value={c.id}>{c.id.replace('CS','CMPSC ')} · Fall 2026</option>)}</select></label><label>Community college course<select aria-label="Community college course" value={example.id} onChange={e=>{setExample(e.target.value);setTopic('');}}>{course.examples.map(e=><option key={e.id} value={e.id}>{e.college} · {e.code}</option>)}</select></label></div>
  <label className="topic-select">Inspect a syllabus topic<select aria-label="Inspect a syllabus topic" value={topic.id} onChange={e=>setTopic(e.target.value)}>{course.topics.map(t=><option key={t.id} value={t.id}>{t.name}{example.matches.find(m=>m.topic===t.id).spans.length?' — match':' — no saved match'}</option>)}</select></label>
  <p className="caption" role="status">{match.spans.length?<>“{match.spans[0].text}” is the saved outline match for {topic.name.toLowerCase()}.</>:<>No lexical match was saved for {topic.name.toLowerCase()} in this outline. This does not establish that the topic was not taught.</>}</p>
  <div className="document-pair"><div><h3>{course.id.replace('CS','CMPSC ')} syllabus</h3><DocumentText document={syllabusDoc} spans={syllabusSpans} selected={topic.id} label="UCSB syllabus text"/></div><div><h3>{example.code} course outline</h3>{example.documents.map((doc,index)=><DocumentText key={doc.id} document={doc} spans={allSpans} selected={topic.id} label={`Community college outline text${example.documents.length>1?' '+(index+1):''}`}/>)}</div></div>
  <p className="coverage-summary" aria-live="polite">{example.matchedTopics} of {course.topics.length} syllabus topics have a saved lexical match in this outline ({(100*example.matchedTopics/course.topics.length).toFixed(1)}%).</p>
  <p className="caption">Highlighted phrases reproduce the frozen CCSC matcher’s evidence. The selected topic is outlined; other saved matches remain shaded. A mention is documentary evidence, not a measure of teaching depth or student learning. These are collected course documents, not historical snapshots.</p>
  <div className="articulation-result"><h3>Articulation prediction</h3>{example.prediction?<><p>The saved model {example.prediction.recommended?'recommended':'did not recommend'} this pair for review (score {example.prediction.score.toFixed(3)}). The evaluation label records {example.prediction.historicalMatch?'an existing articulation':'no articulation'}.</p><p className="caption">Course-held-out evaluation · split 0 · all signals · ccset_prototype_logreg. This score is separate from topic coverage and is not an approval or a calibrated probability.</p></>:<p className="caption">No prediction for this exact pair was exported from the selected model evaluation. The coverage evidence above is still available.</p>}<p className="caption">The predictive model uses course text and similarity to existing community-college matches. Faculty decide equivalency. The manuscript is being revised for ITiCSE 2027.</p></div>
  <p className="resource-links"><a href={`${base}/portfolio/ccsc-curricular-gaps.pdf`}>CCSC manuscript</a><a href={`${base}/portfolio/data/course-evidence.json`}>Documents & saved evidence</a><a href={`${base}/portfolio/data/faculty.json`}>Articulation results</a></p>
 </div>;
}
