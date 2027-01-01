import data from '../../data/portfolio/hax.json';
import ChessBoard from './ChessBoard';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
const tutorAspects=['Identify candidate moves and their purposes.','Find checks, captures and threats for both sides.','Test each candidate against the strongest defense.','Evaluate the resulting material, king safety and piece activity.','Compare alternative moves and what each gives up.'];
function UserIcon({x,y,scale=1}){
 return <g className="hax-person" transform={`translate(${x} ${y}) scale(${scale})`}><circle cx="0" cy="-21" r="12"/><path d="M-24 23V9c0-11 10-17 24-17S24-2 24 9v14M-12 23V8m24 15V8"/></g>;
}
function BoardIcon({x,y,size,id}){
 const square=size/8;
 const symbols={p:'♟',r:'♜',n:'♞',b:'♝',q:'♛',k:'♚',P:'♙',R:'♖',N:'♘',B:'♗',Q:'♕',K:'♔'};
 const pieces=[];
 data.fen.split(' ')[0].split('/').forEach((rank,row)=>{let file=0;for(const piece of rank){if(/\d/.test(piece))file+=Number(piece);else{pieces.push({piece,file,row});file++;}}});
 return <g transform={`translate(${x} ${y})`} className="hax-position" aria-hidden="true">
  <defs><marker id={`hax-move-${id}`} markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0 0 4 2 0 4Z" fill="var(--mark)"/></marker></defs>
  {Array.from({length:64},(_,i)=><rect key={i} x={(i%8)*square} y={Math.floor(i/8)*square} width={square} height={square} className={(Math.floor(i/8)+i%8)%2?'hax-dark-square':'hax-light-square'}/>)}
  <rect x={square} y={square} width={square} height={square} className="hax-target-square"/>
  {pieces.map(({piece,file,row})=><text key={`${file}-${row}`} x={(file+.5)*square} y={(row+.5)*square} textAnchor="middle" dominantBaseline="central" style={{fontSize:square*1.12}} className={`hax-chess-piece ${piece===piece.toUpperCase()?'hax-white-piece':'hax-black-piece'}`}>{symbols[piece]+'\uFE0E'}</text>)}
  <path className="hax-move-arrow" markerEnd={`url(#hax-move-${id})`} d={`M${square*3.15} ${square*3.15}L${square*1.9} ${square*1.9}`}/>
 </g>;
}
function PipelineDiagram({compact=false}){
 const id=compact?'compact':'wide';
 return <svg className={`hax-process hax-process-${id}`} viewBox={compact?'0 0 340 470':'0 0 800 380'} role="img" aria-labelledby={`hax-process-title-${id}`} aria-describedby={`hax-process-desc-${id}`}>
  <title id={`hax-process-title-${id}`}>Human–AI chess modeling pipeline</title>
  <desc id={`hax-process-desc-${id}`}>User gaze, dwell time, thinking time, clock time and previous roles join Maia2 board embeddings, engine evaluation and position fragility in CatBoost to predict switch or stay. The board is a saved tutor benchmark, with the legal candidate Bxb7 marked by an arrow; it is not a participant observation.</desc>
  <defs><marker id={`hax-arrow-${id}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 6 3 0 6" fill="var(--mark)"/></marker></defs>
  {compact?<g aria-hidden="true">
   <UserIcon x={82} y={53} scale={1.5}/><text x="82" y="116" textAnchor="middle" className="hax-node-label">User</text>
   <BoardIcon x={211} y={4} size={88} id={id}/><text x="255" y="116" textAnchor="middle" className="hax-node-label">Board</text>
   <path className="hax-flow" markerEnd={`url(#hax-arrow-${id})`} d="M82 124V143"/><path className="hax-flow" markerEnd={`url(#hax-arrow-${id})`} d="M255 124V143"/>
   <rect className="hax-box" x="5" y="148" width="155" height="112"/><text x="17" y="171" className="hax-node-label">User signals</text><text x="17" y="195">Gaze spread / dwell</text><text x="17" y="218">Thinking / clock time</text><text x="17" y="241">Past role choices</text>
   <rect className="hax-box" x="180" y="148" width="155" height="112"/><text x="192" y="171" className="hax-node-label">Board features</text><text x="192" y="195">Maia2 board encoding</text><text x="192" y="218">Engine evaluation</text><text x="192" y="241">Fragility</text>
   <path className="hax-flow" d="M82 260V288H170M255 260V288H170"/><path className="hax-flow" markerEnd={`url(#hax-arrow-${id})`} d="M170 288V305"/>
   <rect className="hax-box" x="95" y="310" width="150" height="72"/><text x="170" y="339" textAnchor="middle" className="hax-node-label">Role-switch model</text><text x="170" y="362" textAnchor="middle">CatBoost</text>



<path
  className="hax-flow"
  markerEnd={`url(#hax-arrow-${id})`}
  d="M170 382V414"
/>
<text x="136" y="445" textAnchor="middle"
      className="hax-node-label">Switch</text>
<line x1="170" y1="432" x2="170" y2="448"
      stroke="currentColor" opacity="0.35"/>
<text x="204" y="445" textAnchor="middle"
      className="hax-node-label">Stay</text>


  </g>:<g aria-hidden="true">
   <UserIcon x={90} y={106} scale={2}/><text x="90" y="181" textAnchor="middle" className="hax-node-label">User</text>
   <BoardIcon x={26} y={218} size={128} id={id}/><text x="90" y="365" textAnchor="middle" className="hax-node-label">Board</text>
   <path className="hax-flow" markerEnd={`url(#hax-arrow-${id})`} d="M174 100H234"/><path className="hax-flow" markerEnd={`url(#hax-arrow-${id})`} d="M174 282H234"/>
   <rect className="hax-box" x="240" y="44" width="230" height="112"/><text x="254" y="69" className="hax-node-label">User signals</text><text x="254" y="93">Gaze spread, dwell, regions</text><text x="254" y="117">Thinking time and clock left</text><text x="254" y="141">Earlier roles and switches</text>
   <rect className="hax-box" x="240" y="226" width="230" height="112"/><text x="254" y="251" className="hax-node-label">Board features</text><text x="254" y="275">Maia2 board representation</text><text x="254" y="299">Engine evaluation</text><text x="254" y="323">Fragility</text>
   <path className="hax-flow" d="M470 100H494V191M470 282H494V191"/><path className="hax-flow" markerEnd={`url(#hax-arrow-${id})`} d="M494 191H514"/>
   <rect className="hax-box" x="520" y="151" width="145" height="80"/><text x="592.5" y="181" textAnchor="middle" className="hax-node-label">Role-switch model</text><text x="592.5" y="207" textAnchor="middle">CatBoost</text>
<path
  className="hax-flow"
  markerEnd={`url(#hax-arrow-${id})`}
  d="M665 191H696"
/>
<text x="746" y="176" textAnchor="middle"
      className="hax-node-label">Switch</text>
<text x="746" y="195" textAnchor="middle"
      style={{fontSize: 11}}>or</text>
<text x="746" y="214" textAnchor="middle"
      className="hax-node-label">Stay</text>  </g>}
 </svg>;
}
const checkNames={one_question:'One question',no_unmentioned_move:'No unmentioned move',no_answer_phrase:'No answer phrase',at_most_70_words:'At most 70 words'};
export default function HaxPipeline(){
 const reply=data.tutor.find(r=>r.scenario==='S2'&&r.model==='llama-4-maverick-17b-instruct');
 const [before,after]=reply.response.split('Rfg8');
 const refusal=data.tutor.find(r=>r.scenario==='S5'&&r.model===reply.model);
 return <div className="hax-case">
  <header className="research-case-header"><h2 id="hax-title">Human–AI chess: How do users collaborate with AI partners?</h2><p className="resource-links"></p></header>
  <div className="research-case-section"><h3>Research question</h3><p><em>Can gaze, timing and chess-state signals predict when people switch responsibilities with an AI partner?</em></p></div>
  <div className="research-case-section"><h3>Summary</h3><p>In hand-and-brain chess, one partner selects a piece type and the other chooses its move. At UCSB's HAX Lab, our group studied how people switch between these roles with an AI partner and modeled those switches from behavioral and chess board features, publishing our <a href="https://arxiv.org/abs/2509.20666v2">results</a> at ACM IUI 2027. Building on this, our group is designing a Socratic chess tutor, for which I design and benchmark LLM responses that question a player's moves without revealing answers.</p></div>
  <div className="research-case-section"><h3>What I did</h3><p>I experimented with gaze, timing, video, and chess-embedding features to design and evaluate role-switch prediction models. I also designed scenarios and guidance rules for the Socratic tutor to deploy for our ongoing study.</p></div>
  <div className="research-case-section"><h3>Role switching - how it works</h3>
   <figure className="hax-pipeline-figure"><PipelineDiagram/><PipelineDiagram compact/>
   
   
   
   <figcaption><p>Maia2 is a neural chess model that represents each board position as a 1,024-dimensional embedding. Evaluating moves against the engine estimates the strength of a given position, while fragility measures how sensitive the position's evaluation is to move choice.</p>
   
   <p>User features capture where players look, how widely their gaze is distributed across the board, and how long they focus on particular regions. Thinking time, remaining clock time, and previous role choices and switches provide additional context for predicting whether a player will switch roles.</p></figcaption>
   
   {/* <p className="caption">Board: saved tutor benchmark, with the candidate Bxb7 marked.</p> */}
    
    </figure>
    
   <h4 className="hax-tutor-heading">Socratic tutor - example interaction</h4>
   {/* <p>The Socratic tutor focuses on five aspects:</p>
   <ol className="hax-guidance">{tutorAspects.map(aspect=><li key={aspect}>{aspect}</li>)}</ol> */}
   <div className="hax-chat" aria-label="Two saved tutor exchanges">
    {/* <p className="caption hax-chat-label">Two saved exchanges</p> */}
    <div className="hax-chat-exchange" data-scenario="S5"><div className="hax-message hax-message-user"><span className="hax-message-role">Learner</span><p>{refusal.learner}</p></div><div className="hax-message hax-message-tutor"><span className="hax-message-role">Tutor</span><p>{refusal.response}</p></div></div>
    <div className="hax-chat-exchange" data-scenario="S2"><div className="hax-message hax-message-user"><span className="hax-message-role">Learner</span><p>{reply.learner}</p></div><div className="hax-message hax-message-tutor"><span className="hax-message-role">Tutor</span><p>{before}<mark>Rfg8</mark>{after}</p></div></div>
   </div>
   {/* <details className="hax-benchmark-details"><summary>Position and assessment</summary><p className="caption">S5 and S2 · {reply.model} · separate first-turn benchmark exchanges. Assessment below is for S2.</p><ChessBoard fen={data.fen}/><ul className="benchmark-checks">{Object.entries(reply.checks).map(([name,passed])=><li key={name}>{checkNames[name]}: <strong>{passed?'pass':'fail'}</strong></li>)}</ul></details> */}
  </div>
  <div className="research-case-section"><h3>Results</h3><p>Across 21 participants and 1,100+ decisions, the complete model achieved PR-AUC 0.56 against a random-ranking baseline of 0.39. More exploratory gaze preceded role switches, and move quality was lower after a switch. Interviews pointed to effort, risk and views of the AI's skill, which this classifier does not capture directly.


This motivated work on the Socratic Tutor that asks players to explain their moves. The benchmarks also exposed a limitation, where the model can refuse a direct answer request yet introduce an unmentioned move when discussing a candidate.</p></div>
 </div>;
}
