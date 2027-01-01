'use client';
import { useEffect, useState } from 'react';
import CourseReview from './CourseReview';
import HaxPipeline from './HaxPipeline';
import UnreelArtifact from './UnreelArtifact';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
const projects=[{id:'unreel',name:'Unreel'},{id:'hax',name:'Chess with AI'},{id:'transfer',name:'Transfer courses'}];
export default function ResearchConsole(){
 const [current,setCurrent]=useState('unreel');
 useEffect(()=>{
  function sync(){
   const hash=window.location.hash.slice(1);
   const id=hash==='articulation'?'transfer':hash==='chess'?'hax':hash;
   if(id!==hash){window.history.replaceState(null,'',`#${id}`);document.getElementById(id)?.scrollIntoView();}
   if(projects.some(project=>project.id===id))setCurrent(id);
  }
  sync();window.addEventListener('hashchange',sync);
  const observer=new IntersectionObserver(entries=>{
   const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>Math.abs(a.boundingClientRect.top)-Math.abs(b.boundingClientRect.top));
   if(visible[0])setCurrent(visible[0].target.id);
  },{rootMargin:'-15% 0px -65% 0px',threshold:0});
  for(const project of projects){const section=document.getElementById(project.id);if(section)observer.observe(section);}
  return()=>{window.removeEventListener('hashchange',sync);observer.disconnect();};
 },[]);
 return <div className="portfolio-simple portfolio-continuous">
  <header className="portfolio-masthead"><a href={`${base}/`}>Pranav Gunhal</a><div><a href={`${base}/portfolio/ccsc-curricular-gaps.pdf`}>Writing Sample</a><a href={`${base}/cv.pdf`}>CV</a></div></header>
  <nav className="portfolio-project-nav" aria-label="Projects">{projects.map(project=><a key={project.id} href={`#${project.id}`} aria-current={current===project.id?'location':undefined} onClick={()=>setCurrent(project.id)}>{project.name}</a>)}</nav>
  <main>
   <h1 className="sr-only">Pranav Gunhal · UCSC portfolio</h1>
   <section id="unreel" aria-label="Unreel"><UnreelArtifact active={current==='unreel'}/></section>
   <section id="hax" aria-labelledby="hax-title"><HaxPipeline/></section>
   <section id="transfer" aria-labelledby="transfer-title"><h2 id="transfer-title">Transfer courses</h2><CourseReview/></section>
  </main>
 </div>;
}
