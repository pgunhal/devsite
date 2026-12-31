'use client';
import { useState } from 'react';
import data from '../../data/portfolio/unreel.json';
export default function UnreelExhibit() {
  const [step,setStep]=useState(0);
  const [resolved,setResolved]=useState(false);
  const [answer,setAnswer]=useState('');
  const [error,setError]=useState('');
  const total=data.logs.reduce((n,r)=>n+r.count,0);
  const early=data.logs.filter(r=>['Vibration','Sound'].includes(r.label)).reduce((n,r)=>n+r.count,0);
  const stage=data.stages[step];
  function reset(){setStep(0);setResolved(false);setAnswer('');setError('')}
  return <>
    <div className="rc-instrument rc-unreel-instrument">
      <div className="rc-phone-bench">
        <div className="rc-panel-label">Phone demo</div>
        <div className={`rc-phone stage-${stage.id} ${resolved?'is-resolved':''}`}>
          <div className="rc-phone-top"><span>11:32</span><i aria-hidden="true"/><span>100%</span></div>
          <div className="rc-phone-screen">
            {resolved?<div className="rc-phone-resolved"><span>SESSION ENDED</span><h3>You stopped scrolling.</h3><p>{step===4?'Puzzle resolved.':'The intervention resolves at this stage.'}</p><button type="button" onClick={reset}>Start another session</button></div>:step===4?<div className="rc-puzzle"><h3>STOP<br/>SCROLLING</h3><p>Reels streak detected</p><span>Solve this to unlock</span><form onSubmit={e=>{e.preventDefault();if(answer.trim()==='28'){setResolved(true);setError('')}else setError('Try again. Evaluate left to right.')}}><label htmlFor="rc-puzzle-answer">24 + 12 − 8 = ?</label><input id="rc-puzzle-answer" value={answer} onChange={e=>setAnswer(e.target.value)} inputMode="numeric" autoComplete="off"/><button type="submit">Resolve puzzle</button></form><p className="rc-puzzle-error" role="status">{error}</p><small>Example puzzle from the app’s arithmetic task family.</small></div>:step===0?<div className="rc-phone-home"><h3>Unreel</h3><p>Tracks cumulative scrolling time</p><div className="rc-dwell-ring"><b>0m</b><span>REELS TODAY</span></div><div className="rc-phone-stat">Time spent on Reels<p>Use becomes visible before an intervention is needed.</p></div><button type="button" onClick={()=>setStep(1)}>Begin simulated Reels session</button><small>Nothing is recorded from your device.</small></div>:<div className="rc-phone-feed"><div className="rc-feed-label">Illustrative feed</div><div className="rc-feed-art" aria-hidden="true"><i/><i/><i/><i/><span>Field note 01<br/>Patterns in motion</span></div><div className="rc-feed-progress"><span>REELS DETECTED</span><b>{stage.time}</b></div><div className={`rc-phone-cue cue-${stage.id}`}>{step===1?'Continuous scrolling':step===2?'Vibration · visual indication':'Sound + vibration · silent preview'}</div><button type="button" onClick={()=>setStep(Math.min(4,step+1))}>Continue scrolling →</button><button type="button" className="rc-phone-stop" onClick={()=>setResolved(true)}>Stop scrolling</button></div>}
          </div>
          <div className="rc-phone-homebar" aria-hidden="true"/>
        </div>
      </div>
      <div className="rc-escalation">
        <h3>Intervention sequence</h3><p>A manual simulation of the native iOS app.</p>
        <ol className="rc-stages">{data.stages.map((s,i)=><li key={s.id}><button type="button" aria-pressed={step===i&&!resolved} onClick={()=>{setStep(i);setResolved(false);setError('')}}><span>0{i+1}</span><b>{s.label}</b><small>{s.time}</small></button></li>)}</ol>
        <p className="rc-stage-description" role="status">{resolved?'Session resolved. Reset to try a different exit point.':stage.description}</p><p className="rc-note">Pilot timing shown. Sound and vibration are represented visually.</p><button className="rc-text-button" type="button" onClick={reset}>Reset simulation ↺</button>
      </div>
    </div>
    <div className="rc-pilot-findings"><h3>What the pilot showed</h3><div className="rc-findings-pair"><div><strong className="rc-finding-number">{early}/{total}</strong><p>Logged sessions ended at the vibration or sound stage.</p></div><div><h4>App switching</h4><p>Interviews revealed that some participants continued watching short-form videos in other apps.</p></div></div><p className="rc-note">{data.sample.participants} participants · {data.sample.days} days each. Session counts from the research poster; app switching from the researcher’s interview synthesis.</p></div>
    <p className="rc-contribution"><strong>My role:</strong> I developed the ReplayKit/Core ML system, designed the interventions, implemented event logging, and conducted the feasibility study.</p>
    <p className="rc-project-links"><a href="/portfolio/unreel-poster.pdf">Research poster ↗</a><a href="/portfolio/unreel-interface.png">App screens</a><a href="/portfolio/unreel-system.png">Architecture</a><a href="/portfolio/data/unreel.json">Study data</a></p>
    <p className="rc-supplementary"><a href="https://pgunhal.github.io/unreel/">Earlier team prototype, video & design report ↗</a></p>
  </>;
}
