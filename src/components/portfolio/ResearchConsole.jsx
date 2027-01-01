'use client';
import { useState } from 'react';
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const asset = path => `${base}${path}`;
const steps = [
  ['3 minutes: your phone vibrates. You still choose.', 65],
  ['3:05: sound joins the vibration.', 40],
  ['3:15: solve a puzzle to continue. Now the software insists.', 10],
  ['Start over: the choice is yours again.', 80],
];
function ControlTrack({ position, label }) {
  return <div className="who">Software<div className="track" role="img" aria-label={label}><i style={{ '--at': `${position}%` }} /></div>You</div>;
}
export default function ResearchConsole() {
  const [step, setStep] = useState(-1);
  const position = step < 0 ? 80 : steps[step][1];
  const message = step < 0 ? 'Try it. At first, the choice is all yours.' : steps[step][0];
  return <div className="portfolio-simple"><main>
    <a href={asset('/')}>Pranav Gunhal</a>
    <h1>When should software step in, and when should the choice stay yours?</h1>
    <p>I study human–AI interaction. Here are three projects that answer this differently: an app that interrupts scrolling, AI in chess, and a tool for comparing college courses. The dot on each line shows who decides.</p>
    <p className="soft">Short on time? Read the three headings and dots. <a href="#writing">Writing sample</a></p>
    <section aria-labelledby="unreel-title">
      <ControlTrack position={position} label={`${message} The dot illustrates the balance of control, not a measured score.`} />
      <h2 id="unreel-title">Unreel: interrupt a scrolling habit, a little at a time</h2>
      <p>An iOS app that detects Instagram Reels and escalates if you keep watching. Messaging stays usable. In a pilot (5 people, 1–2 days each), 11 of 16 logged sessions ended at the vibration or sound stage. Some participants moved to short videos in other apps.</p>
      <p className="soft">My role: built the detection system, designed the interventions, and ran the study.</p>
      <button type="button" onClick={() => setStep(previous => (previous + 1) % steps.length)}>Keep scrolling</button>
      <p className="demo-status" aria-live="polite" aria-atomic="true">{message}</p>
      <img src={asset('/portfolio/unreel-interface.png')} alt="Unreel app screens" width="1132" height="800" />
      <p><a href={asset('/portfolio/unreel-poster.pdf')}>Research poster</a></p>
    </section>
    <section aria-labelledby="chess-title">
      <ControlTrack position={50} label="Control is shared. This is a conceptual illustration, not a measured score." />
      <h2 id="chess-title">Chess: when do human and AI partners switch roles?</h2>
      <p>In hand-and-brain chess, one partner picks the piece and the other picks the move. Our team studied when people switch roles, using 1,100+ decisions from 21 participants. The paper’s behavioral model scored 0.56 PR-AUC, against 0.39 for random guessing.</p>
      <p>In a separate, ongoing project, I test whether an AI tutor can question your reasoning without giving away the answer.</p>
      <p className="soft">My role: behavioral, video and chess-feature modeling; tutor design and benchmarks.</p>
      <p><a href="https://arxiv.org/abs/2509.20666">Paper, accepted to ACM IUI 2027</a></p>
    </section>
    <section aria-labelledby="transfer-title">
      <ControlTrack position={85} label="Faculty retain decision authority. This is a conceptual illustration, not a measured score." />
      <h2 id="transfer-title">Transfer courses: the model suggests, faculty decide</h2>
      <p>Community college students need to know which courses count at a university. I built a model that flags likely course matches for faculty review, using 628 courses from 116 colleges (pooled F1 0.872).</p>
      <p className="soft">My role: led the research, implementation, analysis and writing. I am revising the manuscript for ITiCSE 2027.</p>
    </section>
    <section id="writing" aria-labelledby="writing-title">
      <h2 id="writing-title">Writing sample</h2>
      <p>What do course documents leave out? Across 26 topics in UCSB’s Fall 2026 CS 32 syllabus, mean documented coverage in community college course outlines was 34.5%. This measures what documents say, not what students were taught.</p>
      <p><a href={asset('/portfolio/ccsc-curricular-gaps.pdf')}>Identifying Curricular Gaps in California’s CS Transfer Pathways</a> (18 pages, submitted to CCSC Southwest 2027). I led the research and writing.</p>
      <p><a href={asset('/cv.pdf')}>CV</a></p>
    </section>
  </main></div>;
}
