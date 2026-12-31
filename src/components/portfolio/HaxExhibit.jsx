'use client';
import { useState } from 'react';
import ChessBoard from './ChessBoard';
import data from '../../data/portfolio/hax.json';
export default function HaxExhibit() {
  const [view,setView]=useState('roles');
  const [decision,setDecision]=useState(0);
  const [family,setFamily]=useState('all');
  const [scenario,setScenario]=useState('S2');
  const [model,setModel]=useState(data.tutor[0].model);
  const position=data.positions[decision];
  const reply=data.tutor.find(x=>x.scenario===scenario&&x.model===model);
  return <>
    <div className="rc-subnav" aria-label="HAX studies">
      <button type="button" aria-pressed={view==='roles'} onClick={()=>setView('roles')}>A / Role switching</button>
      <button type="button" aria-pressed={view==='tutor'} onClick={()=>setView('tutor')}>B / Socratic tutor</button>
    </div>
    {view==='roles'?<>
      <div className="rc-instrument rc-chess-instrument">
        <div><div className="rc-panel-label">POSITION / {decision+1} OF 3 <span>reconstructed</span></div><ChessBoard fen={position.fen}/></div>
        <div className="rc-inspection">
          <div className="rc-panel-label">DECISION INSPECTOR</div>
          <h3>{position.label}</h3>
          <dl className="rc-readout"><div><dt>Human</dt><dd>{position.human}</dd></div><div><dt>AI</dt><dd>{position.ai}</dd></div><div><dt>Actual switch</dt><dd>Not released</dd></div><div><dt>Gaze / timing</dt><dd>Not released</dd></div><div><dt>Prediction</dt><dd>Aggregate results below</dd></div></dl>
          <p className="rc-note">{data.positionNote}</p>
          <div className="rc-timeline" aria-label="Illustrative decision timeline">{data.positions.map((x,i)=><button type="button" key={x.label} aria-pressed={decision===i} onClick={()=>setDecision(i)}><span>0{i+1}</span>{x.label}</button>)}</div>
        </div>
      </div>
      <div className="rc-panel-label rc-comparison-label">MODEL NOTEBOOK <span>paper results ≠ exploratory benchmarks</span></div>
      <div className="rc-filters" aria-label="Filter model families">{[['all','All approaches'],['behavior','Behavioral'],['chess','Chess / deep'],['video','Video / ablations']].map(([id,label])=><button type="button" key={id} aria-pressed={family===id} onClick={()=>setFamily(id)}>{label}</button>)}</div>
      <div className="rc-table-scroll"><table className="rc-model-table"><caption>Saved model results. Metrics, cohorts, and splits differ; rows are not a single leaderboard.</caption><thead><tr><th>Approach</th><th>Result</th><th>Scope & status</th></tr></thead><tbody>{data.models.filter(m=>family==='all'||m.family===family).map(m=><tr key={m.name}><th scope="row">{m.name}<small>{m.source}</small></th><td><b>{m.bound||m.value.toFixed(4)}</b><small>{m.metric}</small></td><td>{m.scope}<small className="rc-status">{m.status}</small></td></tr>)}</tbody></table></div>
      <p className="rc-note">Video experiments underperformed in the saved research report. That report identifies face quality, timing alignment, and unstable visual signal as possible issues; it does not establish a single causal explanation. The 21-fold ablations are a separate exploratory scope.</p>
    </>:<div className="rc-instrument rc-tutor-instrument">
      <div><div className="rc-panel-label">SAVED BENCHMARK POSITION</div><ChessBoard fen={data.fen}/><p className="rc-note">Saved engine reference: {scenario==='S2'?'Bxb7, −262 cp':'e6+, +389 cp'}. {data.reference.engine}.</p></div>
      <div className="rc-inspection">
        <div className="rc-controls"><label>Candidate<select value={scenario} onChange={e=>setScenario(e.target.value)}><option value="S2">Flawed candidate · Bxb7</option><option value="S1">Sound candidate · e6+</option></select></label><label>Saved model<select value={model} onChange={e=>setModel(e.target.value)}>{data.tutor.filter(x=>x.scenario==='S1').map(x=><option key={x.model}>{x.model}</option>)}</select></label></div>
        <div className="rc-dialogue"><p className="rc-panel-label">LEARNER / BENCHMARK PROMPT</p><p>{reply.learner}</p><p className="rc-panel-label">TUTOR / VERBATIM SAVED RESPONSE</p><blockquote>{reply.response}</blockquote></div>
        <ul className="rc-checks">{Object.entries(reply.checks).map(([key,value])=><li key={key}><span>{value?'PASS':'FAIL'}</span>{key.replaceAll('_',' ')}</li>)}</ul>
        <p className="rc-note">{data.tutorNote} No live model call or private deployment is used.</p>
      </div>
    </div>}
    <details className="rc-methods"><summary>Contributions, sources & limits</summary><p>I engineered behavioral and chess-state features, adapted Maia 2 representations, compared modeling approaches, and investigated video approaches that did not contribute to the final paper. For the separate tutor project, I helped design the approach, select models, build benchmarks, evaluate responses to flawed reasoning, and deploy the research website.</p><p>The collaborative role-switching study involved 21 participants and 1,100+ decisions. Its published PR-AUC is 0.56 (random baseline 0.39). The saved exploratory F1 results above have different scopes and must not be substituted for that publication result.</p><p><a href="https://arxiv.org/abs/2509.20666">IUI paper · accepted, forthcoming 2027</a> · <a href="/portfolio/data/hax.json">Exported examples & aggregate results</a></p><p>Participant videos, individual records, gaze traces, and the private tutor deployment are excluded. Model responses are constructed benchmark trials, not human participant conversations.</p></details>
  </>;
}
