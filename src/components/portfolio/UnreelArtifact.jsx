'use client';
import { useEffect, useRef, useState } from 'react';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
const reels=[{scene:'coast',caption:'A moment by the water.'},{scene:'hills',caption:'Taking the scenic route.'},{scene:'studio',caption:'A study in shapes.'},{scene:'night',caption:'One more view.'}];
const cues=['Scroll to the next reel.','Unreel is vibrating. Keep scrolling or leave Reels.','Unreel adds sound. Keep scrolling or leave Reels.','Unreel interrupts with a puzzle.'];
function Icon({name}){
 const paths={heart:<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>,comment:<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-4A8.5 8.5 0 1 1 21 11.5Z"/>,send:<><path d="m22 2-7 20-4-9L2 9 22 2Z"/><path d="m11 13 11-11"/></>,reels:<><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M7 3l4 6m3-6 4 6m-8 3 5 3-5 3z"/></>,sound:<><path d="m11 5-6 4H2v6h3l6 4V5Zm4 3a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></>,mute:<><path d="m11 5-6 4H2v6h3l6 4V5Zm5 4 6 6m0-6-6 6"/></>};
 return <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
export default function UnreelArtifact({active=true}){
 const [index,setIndex]=useState(0),[answer,setAnswer]=useState(''),[result,setResult]=useState(''),[view,setView]=useState('reels'),[sound,setSound]=useState(false);
 const feed=useRef(null),audio=useRef(null),input=useRef(null),soundRef=useRef(false);
 const puzzle=view==='reels'&&index===3;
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
 <p>I built Unreel to detect Instagram Reels and interrupt extended scrolling while keeping messaging usable.</p>
 <figure className="reels-demo">
  <div className={`reels-phone intervention-${index}`}>
   <div className="reels-status"><span>9:41</span><span>••• ▰</span></div>
   <div className="reels-chrome"><span>Reels</span><button type="button" onClick={toggleSound} aria-label={sound?'Mute demo sound':'Enable demo sound'} aria-pressed={sound}><Icon name={sound?'sound':'mute'}/></button></div>
   <div className="reels-window">
    <div ref={feed} className="reels-feed" style={{overflowY:puzzle||view!=='reels'?'hidden':'auto'}} onScroll={scroll} tabIndex={puzzle||view!=='reels'?-1:0} aria-label="Illustrative Instagram Reels feed. Scroll down to experience Unreel." onKeyDown={event=>{if(['ArrowDown','PageDown',' '].includes(event.key)){event.preventDefault();advance();}}} inert={puzzle||view!=='reels'?'':undefined}>
      {reels.map((reel,i)=><div className={`demo-reel scene-${reel.scene}`} key={reel.scene} aria-label={`Demo reel ${i+1}`}><div className="reel-art" aria-hidden="true"><i/><i/><i/></div><div className="reel-rail" aria-hidden="true"><Icon name="heart"/><Icon name="comment"/><Icon name="send"/></div><div className="reel-caption"><span className="reel-account"><b>D</b> demo.reels</span><p>{reel.caption}</p><small>Original demo visual · no music</small></div></div>)}
    </div>
    {view==='reels'&&index>0&&index<3&&<div className="unreel-cue" role="status"><span className="cue-symbol" aria-hidden="true">{index===1?'◌':'♫'}</span><span><strong>Unreel</strong>{index===1?'Vibration cue':sound?'Sound + vibration':'Sound stage · muted'}</span></div>}
    {puzzle&&<div className="reels-gate"><h3>STOP<br/>SCROLLING</h3><p>Solve this to unlock</p><form onSubmit={solve}><label htmlFor="unreel-answer">What is 12 × 7 − 9?</label><input ref={input} id="unreel-answer" inputMode="numeric" value={answer} onChange={e=>setAnswer(e.target.value)} autoComplete="off"/><button type="submit">Check answer</button><p role="status">{result}</p></form></div>}
    {view==='messages'&&<div className="reels-paused"><Icon name="send"/><h3>Messages</h3><p>You left Reels.<br/>Messaging remains available.</p><button type="button" onClick={reset}>Back to Reels</button></div>}
    {view==='finished'&&<div className="reels-paused"><h3>Puzzle resolved.</h3><p>The intervention has ended.</p><button type="button" onClick={reset}>Replay demo</button></div>}
   </div>
   <div className="reels-bottom"><span><Icon name="reels"/> Reels</span><button type="button" onClick={()=>setView('messages')} disabled={puzzle} aria-label="Open Messages"><Icon name="send"/> Messages</button></div>
   <div className="reels-homebar"/>
  </div>
  <div className="reels-demo-controls"><p role="status" aria-live="polite">{view==='reels'?cues[index]:view==='messages'?'Reels stopped. Messaging is still usable.':'Puzzle resolved. The intervention has ended.'}</p>{view==='reels'&&!puzzle&&<button type="button" onClick={advance}>Next reel ↓</button>}<p className="caption">Scroll inside the phone, swipe up, or use Next reel. Each new reel advances the intervention. Enable sound with the speaker button.</p></div>
  <figcaption>Illustrative Reels feed with compressed time: the pilot’s 3:00 → 3:05 → 3:15 sequence advances as you scroll. The puzzle comes from the native app. Haptics work where supported.</figcaption>
 </figure>
 <noscript><p>The interactive feed requires JavaScript. The original app screens and poster are available below.</p></noscript>
 <p>I ran a five-person feasibility pilot over 1–2 days per participant, comparing logs with interviews. Eleven of 16 logged sessions ended at vibration or sound. Some participants moved to short videos in other apps, so an ended Instagram session did not necessarily mean less overall viewing.</p>
 <details className="original-unreel"><summary>Original Unreel app screens</summary><a href={`${base}/portfolio/unreel-interface.png`}><img src={`${base}/portfolio/unreel-interface.png`} alt="Original Unreel home and intervention settings screens, showing example usage" width="1036" height="854"/></a></details>
 <p className="resource-links"><a href={`${base}/portfolio/unreel-poster.pdf`}>Poster</a><a href="https://github.com/pgunhal/unreel">Code · earlier prototype</a><a href={`${base}/portfolio/unreel-system.png`}>Native architecture</a></p>
 </>;
}
