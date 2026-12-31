import ChessBoard from './ChessBoard';
import data from '../../data/portfolio/hax.json';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
const representative=[data.models[0],data.models[2],data.models[3]];
const reply=data.tutor.find(x=>x.scenario==='S2'&&x.model==='llama-4-maverick-17b-instruct');
const labels={behavior:'Behavioral model',chess:'Chess deep-learning model',video:'Video embeddings'};
export default function HaxExhibit() {
  return <>
    <div className="rc-hax-overview">
      <figure className="rc-hax-board"><ChessBoard fen={data.fen}/><figcaption>Hand-and-brain chess divides piece selection and move selection between partners. Board: saved tutor benchmark position.</figcaption></figure>
      <div className="rc-hax-models"><h3>Role-switch prediction</h3><p>The collaborative IUI study examined 1,100+ role decisions from 21 participants. I compared behavioral, video, and chess-state approaches.</p>
        <dl className="rc-model-summary">{representative.map(m=><div key={m.name}><dt>{labels[m.family]}<small>{m.status}</small></dt><dd>{m.bound||m.value.toFixed(m.metric==='PR-AUC'?2:3)} <small>{m.metric}</small></dd></div>)}</dl>
        <p className="rc-note">Different metrics and evaluation cohorts; these results are not directly comparable.</p>
        <details className="rc-full-models"><summary>Full model comparison</summary><div className="rc-table-scroll"><table className="rc-model-table"><caption>Saved paper and exploratory results, with their evaluation scopes.</caption><thead><tr><th>Approach</th><th>Result</th><th>Scope</th></tr></thead><tbody>{data.models.map(m=><tr key={m.name}><th scope="row">{m.name}</th><td><b>{m.bound||m.value.toFixed(4)}</b><small>{m.metric}</small></td><td>{m.scope}<small>{m.status}</small></td></tr>)}</tbody></table></div><a href={`${base}/portfolio/data/hax.json`}>Results and saved benchmark responses</a></details>
      </div>
    </div>
    <div className="rc-tutor-example"><h3>Socratic chess tutoring</h3><p>A separate, ongoing project tests whether tutors can challenge flawed reasoning without revealing the solution. This saved benchmark uses the board above.</p><div className="rc-saved-dialogue"><div><h4>Learner</h4><p>{reply.learner}</p></div><div><h4>Tutor</h4><blockquote>{reply.response}</blockquote></div></div><p className="rc-note">{reply.model} · Verbatim saved response. It asks a question but reveals Rfg8, failing the benchmark’s no-unmentioned-move check.</p></div>
    <p className="rc-contribution"><strong>My role:</strong> behavioral, video, and chess-feature modeling and evaluation; tutor design, model selection, benchmarks, and deployment.</p>
    <p className="rc-project-links"><a href="https://arxiv.org/abs/2509.20666">IUI paper · accepted, forthcoming 2027 ↗</a><a href={`${base}/portfolio/data/hax.json`}>Research data</a></p>
  </>;
}
