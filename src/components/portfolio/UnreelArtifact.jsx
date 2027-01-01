'use client';
import { useEffect, useRef, useState } from 'react';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
const reels=[{scene:'coast',caption:'A moment by the water.'},{scene:'hills',caption:'Taking the scenic route.'},{scene:'studio',caption:'A study in shapes.'},{scene:'night',caption:'One more view.'}];
const cues = [
  "Hit the 'down' arrow or swipe up to scroll through the reels.",
  "A gentle vibration reminds users of their scrolling without forcing them to stop.",
  "If scrolling continues, an audible reminder adds a stronger interruption.",
  "After another 10 seconds, a math puzzle must be completed before scrolling can resume."
];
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
 <header className="unreel-case-header"><h2>Unreel - When should a user stop scrolling?</h2><p className="resource-links">
  
  {/* <a href={`${base}/portfolio/unreel-poster.pdf`}>Research poster</a> */}
  
  
  </p></header>
  <div className="unreel-case-section"><h3>Research question</h3><p><em>Can escalating interventions help people reduce scrolling short-form content on Instagram, while leaving the rest of the app usable?</em></p></div>
 <div className="unreel-case-section"><h3>Summary</h3><p>Unreel detects continuous Instagram Reels scrolling on iOS and responds with escalating cues: vibration, sound, then a math puzzle. A local classifier detects when the user is scrolling on Reels so that messaging and posting remain usable. In a 5-person pilot, most logged sessions ended before the puzzle. However, interviews revealed that some participants moved to other short-video apps, so the study cannot establish a reduction in overall short-form content consumption.</p></div>

 <div className="unreel-case-section"><h3>What I did</h3><p>Unreel began as a team project for CMPSC 185 at UC Santa Barbara, exploring whether social challenges and shared goals with friends could discourage excessive use of social media. I led prototype development, working with Karthik Jandhyala and Wilson Lau on the initial design.</p><p>Building on our <a href="https://pgunhal.github.io/unreel/">needfinding results</a> and <a href="https://www.figma.com/proto/2kpSoyKifVjUVs7i8SDebw/Unreel---HiFi-Prototype?node-id=18-10&t=tHmHo3jeiEH2WaLK-1&starting-point-node-id=18%3A10">prototype</a>, I developed an iOS app that focuses on individual interventions (vibrations, sounds, puzzles) when users scroll Reels rather than relying on social accountability. For this system, I implemented the detection pipeline on an <a href="https://github.com/pgunhal/insta-research">iOS app</a>. I tested the design of the interventions during a pilot study with five users, presenting my <a href="http://localhost:3000/portfolio/unreel-poster.pdf">findings at the RIT Undergraduate Research Symposium.</a></p><div className="unreel-implementation"><figure className="unreel-architecture"><figcaption>System architecture</figcaption><a href={`${base}/portfolio/unreel-architecture.svg`}><img src={`${base}/portfolio/unreel-architecture.svg`} alt="Unreel system architecture: the ReplayKit extension classifies frames on device and shares intervention state with the iOS app through an App Group" width="900" height="540"/></a></figure><figure className="original-unreel"><figcaption>App dashboard</figcaption><a href={`${base}/portfolio/unreel-interface.png`}><img src={`${base}/portfolio/unreel-interface.png`} alt="Two original Unreel iOS screens: usage dashboard and intervention sound settings, with example usage values" width="1036" height="854"/>
 
 </a><p className="caption"></p></figure></div></div>
 <div className="unreel-case-section"><h3>How it works</h3>
 <figure className="reels-demo">
  <figcaption className="reels-demo-controls"><p role="status" aria-live="polite">{view==='reels'?cues[index]:view==='home'||view==='messages'?'Tap Reels to try Unreel':'Puzzle solved!'}</p></figcaption>
  <div className={`reels-phone intervention-${index}${vibrating?' is-vibrating':''}`}>
   <div className="reels-status"><span>9:41</span><span>••• ▰</span></div>
   <div className="reels-chrome"><span>{view==='home'?'Instagram':view==='messages'?'Messages':'Reels'}</span><button type="button" onClick={toggleSound} aria-label={sound?'Mute demo sound':'Enable demo sound'} aria-pressed={sound}><Icon name={sound?'sound':'mute'}/></button></div>
   <div className="reels-window">
    <div ref={feed} className="reels-feed" style={{overflowY:puzzle||view!=='reels'?'hidden':'auto'}} onScroll={scroll} tabIndex={puzzle||view!=='reels'?-1:0} aria-label="Illustrative Instagram Reels feed. Scroll down to experience Unreel." onKeyDown={event=>{if(['ArrowDown','PageDown',' '].includes(event.key)){event.preventDefault();advance();}}} inert={puzzle||view!=='reels'?'':undefined}>
      {reels.map((reel,i)=><div className={`demo-reel scene-${reel.scene}`} key={reel.scene} aria-label={`Demo reel ${i+1}`}><div className="reel-art" aria-hidden="true"><i/><i/><i/></div><div className="reel-rail" aria-hidden="true"><Icon name="heart"/><Icon name="comment"/><Icon name="send"/></div><div className="reel-caption"><span className="reel-account"><b>D</b> Demo</span><p>{reel.caption}</p><small>Demo</small></div></div>)}
    </div>
    {view==='reels'&&index>0&&index<3&&<div className="unreel-cue" role="status"><span className="cue-symbol" aria-hidden="true">{index===1?'◌':'♫'}</span><span><strong>Unreel</strong>{index===1?'Vibration cue':sound?'Sound + vibration':'Sound + vibration (muted)'}</span></div>}
    {puzzle&&<div className="reels-gate"><h3>STOP<br/>SCROLLING</h3><p>Solve this to continue</p><form onSubmit={solve}><label htmlFor="unreel-answer">What is 12 × 7 − 9?</label><input ref={input} id="unreel-answer" inputMode="numeric" value={answer} onChange={e=>setAnswer(e.target.value)} autoComplete="off"/><button type="submit">Check answer</button><p role="status">{result}</p></form></div>}
    {view==='home'&&<div className="instagram-home" aria-label="Placeholder Instagram home feed"><div className="instagram-stories" aria-hidden="true">{['You','Studio','Outdoors','Friends'].map((name,i)=><div key={name}><b>{['Y','S','O','F'][i]}</b><span>{name}</span></div>)}</div><div className="instagram-post"><div className="instagram-post-account"><span className="placeholder-avatar">D</span><strong>demo.feed</strong><span>•••</span></div><div className="instagram-post-art scene-coast" aria-hidden="true"><div className="reel-art"><i/><i/><i/></div></div><div className="instagram-post-actions" aria-hidden="true"><Icon name="heart"/><Icon name="comment"/><Icon name="send"/></div><p><strong>demo.feed</strong> A quiet moment outdoors.</p><small></small></div></div>}
    {view==='messages'&&<div className="instagram-messages" aria-label="Placeholder Instagram direct messages"><div className="dm-search">Search</div>{[['S','Studio','Shared a post · 2m'],['F','Friends','See you later! · 15m'],['O','Outdoors','Sent a photo · 1h']].map(([initial,name,preview])=><div className="dm-thread" key={name}><span className="placeholder-avatar">{initial}</span><div><strong>{name}</strong><span>{preview}</span></div><span className="dm-camera" aria-hidden="true">◎</span></div>)}<p className="dm-placeholder-note"><br/>Messaging is unaffected by Unreel.</p></div>}
    {view==='finished'&&<div className="reels-paused"><h3>Puzzle resolved.</h3><p>The intervention has ended.</p><button type="button" onClick={reset}>Replay demo</button></div>}
   </div>
   <div className="reels-bottom" role="group" aria-label="Instagram demo navigation">{[['home','Home','home'],['reels','Reels','reels'],['messages','Messages','send']].map(([id,name,icon])=><button key={id} type="button" onClick={()=>{if(view!==id)navigate(id);}} disabled={puzzle&&id!=='reels'} aria-label={`Open ${name}`} aria-current={view===id?'page':undefined}><Icon name={icon}/>{name}</button>)}</div>
   <div className="reels-homebar"/>
  </div>

 </figure>

 <noscript><p>The interactive feed requires JavaScript. The original iOS screens and poster remain available.</p></noscript>
 </div>
 <div className="unreel-case-section"><h3>Results</h3><p>In a five-person pilot, 11 of 16 logged sessions ended following a vibration or sound intervention. However, interviews revealed that some participants switched to other short-form video apps instead of stopping altogether. Because the logs captured only Instagram activity, the study could not establish whether Unreel reduced overall short-form video consumption.</p></div>
 </>;
}
