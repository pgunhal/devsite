'use client';
import { useRef, useState } from 'react';
const pieces = {p:'♟',r:'♜',n:'♞',b:'♝',q:'♛',k:'♚',P:'♙',R:'♖',N:'♘',B:'♗',Q:'♕',K:'♔'};
const names = {p:'pawn',r:'rook',n:'knight',b:'bishop',q:'queen',k:'king'};
export default function ChessBoard({ fen, compact=false }) {
  const [selected,setSelected]=useState(null);
  const [focus,setFocus]=useState(0);
  const buttons=useRef([]);
  const cells=[];
  for(const [row,rank] of fen.split(' ')[0].split('/').entries()) {
    let file=0;
    for(const char of rank) {
      const count=/\d/.test(char)?Number(char):1;
      for(let i=0;i<count;i++) {const piece=/\d/.test(char)?null:char;cells.push({square:'abcdefgh'[file]+(8-row),piece,row,file});file++;}
    }
  }
  return <div className={`rc-board-wrap ${compact?'is-compact':''}`}>
    <div className="rc-board" role="group" aria-label="Chess position, White at bottom">
      {cells.map((c,index)=>{
        const label=c.piece?`${c.piece===c.piece.toUpperCase()?'White':'Black'} ${names[c.piece.toLowerCase()]}`:'empty';
        return <button key={c.square} ref={el=>{buttons.current[index]=el}} tabIndex={focus===index?0:-1} onFocus={()=>setFocus(index)} onKeyDown={e=>{const delta={ArrowRight:1,ArrowLeft:-1,ArrowDown:8,ArrowUp:-8}[e.key];if(delta){e.preventDefault();const next=Math.max(0,Math.min(63,index+delta));setFocus(next);buttons.current[next]?.focus()}}} type="button" className={`rc-square ${(c.row+c.file)%2?'dark':'light'} ${selected===c.square?'selected':''}`} aria-label={`${c.square}: ${label}`} aria-pressed={selected===c.square} onClick={()=>setSelected(c.square)}>
          <span aria-hidden="true" className={c.piece===c.piece?.toUpperCase()?'white-piece':'black-piece'}>{c.piece?pieces[c.piece]+'\uFE0E':''}</span>
          {(c.file===0||c.row===7)&&<small aria-hidden="true">{c.file===0?8-c.row:''}{c.row===7?'abcdefgh'[c.file]:''}</small>}
        </button>;
      })}
    </div>
    {!compact&&<p className="rc-board-caption" aria-live="polite">{selected?`Inspecting ${selected} · ${cells.find(c=>c.square===selected)?.piece?names[cells.find(c=>c.square===selected).piece.toLowerCase()]:'empty square'}`:'Select a square to inspect the position.'}</p>}
  </div>;
}
