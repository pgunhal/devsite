'use client';
import { useEffect, useRef, useState } from 'react';
import pilot from '../../data/portfolio/unreel.json';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
const reels=[{scene:'coast',caption:'A moment by the water.'},{scene:'hills',caption:'Taking the scenic route.'},{scene:'studio',caption:'A study in shapes.'},{scene:'night',caption:'One more view.'}];
const cues=['Scroll to the next reel.','Unreel is vibrating. Keep scrolling or leave Reels.','Unreel adds sound. Keep scrolling or leave Reels.','Unreel interrupts with a puzzle.'];
function Icon({name}){
 const paths={home:<><path d="m3 10 9-7 9 7v11h-6v-7H9v7H3V10Z"/></>,heart:<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>,comment:<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-4A8.5 8.5 0 1 1 21 11.5Z"/>,send:<><path d="m22 2-7 20-4-9L2 9 22 2Z"/><path d="m11 13 11-11"/></>,reels:<><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M7 3l4 6m3-6 4 6m-8 3 5 3-5 3z"/></>,sound:<><path d="m11 5-6 4H2v6h3l6 4V5Zm4 3a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></>,mute:<><path d="m11 5-6 4H2v6h3l6 4V5Zm5 4 6 6m0-6-6 6"/></>};
 return <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
export default function UnreelArtifact({active=true}){
 const [index,setIndex]=useState(0),[answer,setAnswer]=useState(''),[result,setResult]=useState(''),[view,setView]=useState('home'),[sound,setSound]=useState(false);
 const feed=useRef(null),audio=useRef(null),input=useRef(null),soundRef=useRef(false);
 const puzzle=view==='reels'&&index===3;
 const vibrating=active&&view==='reels'&&(index===1||index===2);
 function navigate(next){if(next==='reels'){reset();return;}setIndex(0);setAnswer('');setResult('');setView(next);if(feed.current)feed.current.scrollTop=0;}
 function context(){if(!audio.current){const AudioContext=window.AudioContext||window.webkitAudioContext;if(AudioContext)audio.current=new AudioContext();}if(audio.current?.state==='suspended')audio.current.resume().catch(()=>{});return audio.current;}
 function beep(){const ctx=audio.current;if(!ctx||ctx.state!=='running')return;const oscillator=ctx.createOscillator(),gain=ctx.createGain();oscillator.type='sine';oscillator.frequency.value=660;gain.gain.setValueAtTime(0,ctx.currentTime);gain.gain.linearRampToValueAtTime(.045,ctx.currentTime+.02);gain.gain.setValueAtTime(.045,ctx.currentTime+.12);gain.gain.linearRampToValueAtTime(0,ctx.currentTime+.2);oscillator.connect(gain);gain.connect(ctx.destination);oscillator.start();oscillator.stop(ctx.currentTime+.22);}
 function toggleSound(){const enabled=!sound;soundRef.current=enabled;setSound(enabled);if(enabled)context();}
 useEffect(()=>{
  if(!active||view!=='reels'||index<1)return;
  if(typeof navigator.vibrate==='function')navigator.vibrate([100,90,100]);
  if(index<2||!sound)return;
  beep();const interval=window.setInterval(beep,1500);return()=>window.clearInterval(interval);
 },[index,view,sound,active]);
 useEffect(()=>{if(puzzle&&active)input.current?.focus({preventScroll:true});},[puzzle,active]);
 useEffect(()=>()=>{audio.current?.close().catch(()=>{});},[]);
 function reset(){setIndex(0);setAnswer('');setResult('');setView('reels');if(feed.current)feed.current.scrollTop=0;}
 function advance(){if(puzzle)return;if(soundRef.current)context();const node=feed.current;if(node){node.scrollTo({top:(index+1)*node.clientHeight,behavior:'instant'});}}
 function scroll(){const node=feed.current;if(!node||puzzle||view!=='reels')return;const next=Math.min(3,Math.max(0,Math.round(node.scrollTop/node.clientHeight)));setIndex(previous=>Math.max(previous,next));}
 function solve(event){event.preventDefault();if(!/^-?\d+$/.test(answer.trim()))setResult('Enter a number.');else if(Number(answer)===75){setResult('');setView('finished');}else{setAnswer('');setResult('Wrong. Slow down and try again.');}}
 return <>
 <header className="unreel-case-header"><h2>Unreel</h2><p className="caption">Interrupting Instagram Reels without blocking Instagram. iOS · 2026.</p></header>
 <div className="unreel-case-section"><h3>Abstract</h3><p>Unreel detects continuous Instagram Reels scrolling on iOS and responds with escalating cues: vibration, sound, then a math puzzle. An on-device classifier identifies Reels so that messaging and other activities remain usable. In a small pilot, most logged sessions ended before the puzzle. Some participants moved to other short-video apps, so the study cannot establish a reduction in overall viewing.</p></div>
 <div className="unreel-case-section"><h3>Research question</h3><p><em>Can a gradually escalating cue help people stop scrolling, while leaving the rest of the app usable?</em></p></div>
 <div className="unreel-case-section"><h3>My role</h3><p>I built the detection system and iOS app, designed the interventions, and ran the pilot.</p></div>
 <div className="unreel-case-section"><h3>Demo</h3>
 <figure className="reels-demo">
  <div className={`reels-phone intervention-${index}${vibrating?' is-vibrating':''}`}>
   <div className="reels-status"><span>9:41</span><span>••• ▰</span></div>
   <div className="reels-chrome"><span>{view==='home'?'Instagram':view==='messages'?'Messages':'Reels'}</span><button type="button" onClick={toggleSound} aria-label={sound?'Mute demo sound':'Enable demo sound'} aria-pressed={sound}><Icon name={sound?'sound':'mute'}/></button></div>
   <div className="reels-window">
    <div ref={feed} className="reels-feed" style={{overflowY:puzzle||view!=='reels'?'hidden':'auto'}} onScroll={scroll} tabIndex={puzzle||view!=='reels'?-1:0} aria-label="Illustrative Instagram Reels feed. Scroll down to experience Unreel." onKeyDown={event=>{if(['ArrowDown','PageDown',' '].includes(event.key)){event.preventDefault();advance();}}} inert={puzzle||view!=='reels'?'':undefined}>
      {reels.map((reel,i)=><div className={`demo-reel scene-${reel.scene}`} key={reel.scene} aria-label={`Demo reel ${i+1}`}><div className="reel-art" aria-hidden="true"><i/><i/><i/></div><div className="reel-rail" aria-hidden="true"><Icon name="heart"/><Icon name="comment"/><Icon name="send"/></div><div className="reel-caption"><span className="reel-account"><b>D</b> demo.reels</span><p>{reel.caption}</p><small>Original demo visual · no music</small></div></div>)}
    </div>
    {view==='reels'&&index>0&&index<3&&<div className="unreel-cue" role="status"><span className="cue-symbol" aria-hidden="true">{index===1?'◌':'♫'}</span><span><strong>Unreel</strong>{index===1?'Vibration cue':sound?'Sound + vibration':'Sound stage · muted'}</span></div>}
    {puzzle&&<div className="reels-gate"><h3>STOP<br/>SCROLLING</h3><p>Solve this to unlock</p><form onSubmit={solve}><label htmlFor="unreel-answer">What is 12 × 7 − 9?</label><input ref={input} id="unreel-answer" inputMode="numeric" value={answer} onChange={e=>setAnswer(e.target.value)} autoComplete="off"/><button type="submit">Check answer</button><p role="status">{result}</p></form></div>}
    {view==='home'&&<div className="instagram-home" aria-label="Placeholder Instagram home feed"><div className="instagram-stories" aria-hidden="true">{['You','Studio','Outdoors','Friends'].map((name,i)=><div key={name}><b>{['Y','S','O','F'][i]}</b><span>{name}</span></div>)}</div><div className="instagram-post"><div className="instagram-post-account"><span className="placeholder-avatar">D</span><strong>demo.feed</strong><span>•••</span></div><div className="instagram-post-art scene-coast" aria-hidden="true"><div className="reel-art"><i/><i/><i/></div></div><div className="instagram-post-actions" aria-hidden="true"><Icon name="heart"/><Icon name="comment"/><Icon name="send"/></div><p><strong>demo.feed</strong> A quiet moment outdoors.</p><small>Placeholder post</small></div></div>}
    {view==='messages'&&<div className="instagram-messages" aria-label="Placeholder Instagram direct messages"><div className="dm-search">Search</div>{[['S','Studio','Shared a post · 2m'],['F','Friends','See you later! · 15m'],['O','Outdoors','Sent a photo · 1h']].map(([initial,name,preview])=><div className="dm-thread" key={name}><span className="placeholder-avatar">{initial}</span><div><strong>{name}</strong><span>{preview}</span></div><span className="dm-camera" aria-hidden="true">◎</span></div>)}<p className="dm-placeholder-note">Placeholder messages<br/>Messaging stays available while Unreel is installed.</p></div>}
    {view==='finished'&&<div className="reels-paused"><h3>Puzzle resolved.</h3><p>The intervention has ended.</p><button type="button" onClick={reset}>Replay demo</button></div>}
   </div>
   <div className="reels-bottom" role="group" aria-label="Instagram demo navigation">{[['home','Home','home'],['reels','Reels','reels'],['messages','Messages','send']].map(([id,name,icon])=><button key={id} type="button" onClick={()=>{if(view!==id)navigate(id);}} disabled={puzzle&&id!=='reels'} aria-label={`Open ${name}`} aria-current={view===id?'page':undefined}><Icon name={icon}/>{name}</button>)}</div>
   <div className="reels-homebar"/>
  </div>
  <div className="reels-demo-controls"><p role="status" aria-live="polite">{view==='reels'?cues[index]:view==='home'?'Start on the feed, or open Messages. Tap Reels to try Unreel.':view==='messages'?'Messaging stays available. Tap Reels to try Unreel.':'Puzzle resolved. The intervention has ended.'}</p>{view==='reels'&&!puzzle&&<button type="button" onClick={advance}>Next reel ↓</button>}<p className="caption">Tap Reels at the bottom of the phone, then swipe up, scroll, or use Next reel. The phone shakes at the vibration stage; sound is optional via the speaker button.</p></div>
  <figcaption>In the pilot, vibration began after 3 minutes, sound joined 5 seconds later, and the puzzle followed 10 seconds after that. This illustrative feed compresses time: each new reel advances a stage. The puzzle comes from the native app.</figcaption>
 </figure>
 <noscript><p>The interactive feed requires JavaScript. The original app screens and poster are available below.</p></noscript>
 </div>
 <div className="unreel-case-section"><h3>Results</h3><p>{pilot.sample.participants} participants used Unreel for {pilot.sample.days} days each. I compared session logs with interviews. Eleven of {pilot.sample.sessions} logged sessions ended during vibration or sound, before reaching the puzzle.</p>
 <table className="unreel-results"><caption>Where the {pilot.sample.sessions} logged sessions ended</caption><thead><tr><th scope="col">Stage</th><th scope="col">Sessions</th></tr></thead><tbody>{pilot.logs.map(row=><tr key={row.label}><th scope="row">{row.label==='Other ending'?'Other':row.label}</th><td>{row.count}</td></tr>)}</tbody></table>
 <blockquote className="unreel-quote"><p>{pilot.interviews[0].quote}</p><cite>— {pilot.interviews[0].id}, pilot participant</cite></blockquote></div>
 <div className="unreel-case-section"><h3>Limitations</h3><p>This was a short feasibility pilot with five participants and no comparison condition. The session endings do not establish which cue worked best or whether overall screen time fell. Some participants reported moving to other short-video apps, so stopping a recorded Instagram session did not necessarily mean stopping short-form viewing.</p><p>A larger, counterbalanced study could compare vibration alone with the full sequence and measure viewing across apps.</p></div>
 <details className="original-unreel"><summary>Original Unreel app screens</summary><a href={`${base}/portfolio/unreel-interface.png`}><img src={`${base}/portfolio/unreel-interface.png`} alt="Original Unreel home and intervention settings screens, showing example usage" width="1036" height="854"/></a></details>
 <p className="resource-links"><a href={`${base}/portfolio/unreel-poster.pdf`}>Poster</a><a href="https://github.com/pgunhal/unreel">Code · earlier prototype</a><a href={`${base}/portfolio/unreel-system.png`}>Native architecture</a></p>
 </>;
}
