const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

// CCSC manuscript appendix, CS 2 (CMPSC 24), Fall 2026 membership.
// Percent of 88 articulated courses with a lexical match in the full COR.
const topics = [
  ['Queues', 97.7],
  ['Lists', 96.6],
  ['Trees', 96.6],
  ['Stacks', 95.5],
  ['Memory allocation and management', 62.5],
  ['Standard libraries / STL', 42.0],
  ['Memory layout and representation', 30.7],
  ['Sets', 23.9],
];

function CoverageChart() {
  return <figure style={{margin:'1.25rem 0'}}>
    <figcaption>
      <h4>CMPSC 24 · Fall 2026</h4>
      <p className="caption">Percentage of 88 articulated courses documenting each topic in their full course outlines. Four highest- and four lowest-coverage topics.</p>
    </figcaption>
    <div role="group" aria-label="Documented topic coverage" style={{display:'grid',gap:'0.8rem',margin:'1rem 0'}}>
      {topics.map(([name,value],index)=><div key={name} style={{marginTop:index===4?'0.6rem':0}}>
        <div style={{display:'flex',justifyContent:'space-between',gap:'0.75rem',fontSize:'0.9rem',marginBottom:'0.25rem'}}>
          <span>{name}</span><strong>{value.toFixed(1)}%</strong>
        </div>
        <div aria-hidden="true" style={{height:'12px',background:'rgba(128,128,128,0.15)',borderRadius:'2px',overflow:'hidden'}}>
          <div style={{width:`${value}%`,height:'100%',background:'var(--mark, currentColor)',opacity:index<4?1:0.65}}/>
        </div>
      </div>)}
      <div aria-hidden="true" style={{display:'flex',justifyContent:'space-between',fontSize:'0.75rem',opacity:0.75}}><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
    </div>
    <p className="caption">Source: CCSC manuscript, appendix topic-prevalence table. A keyword match indicates documented content, not instructional depth.</p>
  </figure>;
}

export default function CourseReview() {
  return <div className="course-review">
    <header className="research-case-header">
      <h2>Transfer pathways: What do course documents leave out?</h2>
      <p className="resource-links"><a href={`${base}/portfolio/ccsc-curricular-gaps.pdf`}>CCSC manuscript</a></p>
    </header>
    <div className="research-case-section">
      <h3>Research question</h3>
      <p><em>How much of a university course's syllabus appears in the community college courses that count for it?</em></p>
    </div>
    <div className="research-case-section">
      <h3>Summary</h3>
      <p>Transfer credit says two courses are equivalent, but their documented topics can differ. I compared the Fall 2024 and Fall 2026 syllabi of three UCSB computer science courses against documents for 245 articulated community college courses.</p>
    </div>
    <div className="research-case-section">
      <h3>What I did</h3>
      <p>I led the research, implementation, analysis and writing.</p>
    </div>
    <div className="research-case-section">
      <h3>How it works</h3>
      <p>I extracted topics from UCSB syllabi, searched for associated keywords in community college course documents, and calculated the percentage of articulated courses documenting each topic. Faculty can use these results to identify topics that warrant further review.</p>
      <CoverageChart/>
    </div>
    <div className="research-case-section">
      <h3>Results</h3>
      <p>Across the course and syllabus comparisons, 10.2% to 22.6% of topic–course pairs had matches exclusively in full course outlines, rather than in descriptions or learning outcomes. Coverage varied across syllabus versions as the topics listed in university syllabi changed.</p>
    </div>
    <div className="research-case-section">
      <h3>Limitations</h3>
      <p>A missing keyword does not mean a topic was not taught. A match does not establish how thoroughly it was taught or whether students mastered it.</p>
    </div>
    <div className="research-case-section">
      <h3>Next: predicting equivalencies</h3>
      <p>A related model suggests course matches for faculty review using course text and similarity to existing articulation decisions. Across 628 courses from 116 community colleges, the model achieved a pooled F1 score of 0.872. Faculty make the final equivalency decisions.</p>
    </div>
    <p className="resource-links"><a href={`${base}/portfolio/data/course-evidence.json`}>Documents &amp; saved evidence</a> · <a href={`${base}/portfolio/data/faculty.json`}>Articulation results</a></p>
  </div>;
}
