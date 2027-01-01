'use client';
import { useState } from 'react';
import data from '../../data/portfolio/hax.json';
import ChessBoard from './ChessBoard';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
const steps=[
 {name:'Gaze & timing',text:'Pre-decision windows contain gaze entropy, dwell-time ratios, gaze dispersion, time elapsed and time remaining. These measurements describe where and for how long someone looks; they do not directly measure trust, confidence or intent.'},
 {name:'Chess state',text:'Ongoing experiments join the behavioral windows to a learned board representation from Maia2’s penultimate layer, chess-state proxy features and prior-move history. Embedding dimensions are selected within the training fold. Model-generated emotion features are estimates, not observed psychological states.'},
 {name:'Role-switch prediction',text:'The target compares the chosen role with the previous role: switch or stay. The experimental pipeline predicts a probability for each pre-decision window, then aggregates to one prediction per move. Participants are held out during evaluation; the current choice is a label, not an input.'}
];
const checkNames={one_question:'One question',no_unmentioned_move:'No unmentioned move',no_answer_phrase:'No answer phrase',at_most_70_words:'At most 70 words'};
export default function HaxPipeline(){
 const [step,setStep]=useState(0);
 const reply=data.tutor.find(r=>r.scenario==='S2'&&r.model==='llama-4-maverick-17b-instruct');
 return <>
  <p>In hand-and-brain chess, one partner selects the piece and the other chooses its move. A person can switch these responsibilities with the AI. I model that switch from pre-decision behavior and chess state.</p>
  <div className="pipeline"><fieldset><legend className="sr-only">Inspect the modeling pipeline</legend><div className="pipeline-options">{steps.map((s,i)=><label key={s.name}><input type="radio" name="hax-pipeline" checked={step===i} onChange={()=>setStep(i)}/><span>{i+1}. {s.name}</span></label>)}</div></fieldset><div className="pipeline-description" aria-live="polite"><h3>{steps[step].name}</h3><p>{steps[step].text}</p></div></div>
  <p className="caption">Aggregate view: no participant positions, gaze traces, individual predictions or observed decisions are reproduced here.</p>
  <p>The published behavioral study evaluated 1,100+ decisions from 21 participants. Its role-switch model achieved 0.56 PR-AUC against a random baseline of 0.39. PR-AUC summarizes how well switching decisions are identified across thresholds. The chess-embedding pipeline above is separate, ongoing experimental work.</p>
  <details className="tutor-benchmark"><summary>Socratic chess tutor · saved benchmark</summary><p>A separate tutor benchmark tests whether a response asks about the learner’s reasoning without introducing a move. This is a constructed test prompt, not a participant conversation.</p><div className="tutor-example"><ChessBoard fen={data.fen}/><div><p className="caption">White to move · S2 · {reply.model}</p><p><strong>Prompt</strong><br/>{reply.learner}</p><blockquote>{reply.response}</blockquote></div></div><ul className="benchmark-checks">{Object.entries(reply.checks).map(([key,value])=><li key={key}>{checkNames[key]}: <strong>{value?'pass':'fail'}</strong></li>)}</ul><p>The response introduces <strong>Rfg8</strong>, a move the learner did not mention. It fails that constraint even though the other mechanical checks pass. These checks do not establish teaching quality or learning outcomes.</p></details>
  <p className="resource-links"><a href="https://arxiv.org/abs/2509.20666">Paper · ACM IUI 2027</a><a href={`${base}/portfolio/data/hax-pipeline.json`}>Pipeline sources</a><a href={`${base}/portfolio/data/hax.json`}>Saved benchmark outputs</a></p>
 </>;
}
