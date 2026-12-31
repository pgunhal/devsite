const pieces = {p:'♟',r:'♜',n:'♞',b:'♝',q:'♛',k:'♚',P:'♙',R:'♖',N:'♘',B:'♗',Q:'♕',K:'♔'};
const names = {p:'pawn',r:'rook',n:'knight',b:'bishop',q:'queen',k:'king'};
export default function ChessBoard({ fen }) {
  const cells=[];
  for(const [row,rank] of fen.split(' ')[0].split('/').entries()) {
    let file=0;
    for(const char of rank) {
      const count=/\d/.test(char)?Number(char):1;
      for(let i=0;i<count;i++) {
        const piece=/\d/.test(char)?null:char;
        cells.push({square:'abcdefgh'[file]+(8-row),piece,row,file});file++;
      }
    }
  }
  const description=cells.filter(c=>c.piece).map(c=>`${c.piece===c.piece.toUpperCase()?'White':'Black'} ${names[c.piece.toLowerCase()]} on ${c.square}`).join('; ');
  return <div className="rc-board" role="img" aria-label={`Saved chess benchmark position, White to move. ${description}`}>
    {cells.map(c=><span key={c.square} className={`rc-square ${(c.row+c.file)%2?'dark':'light'}`} aria-hidden="true">
      <span className={c.piece===c.piece?.toUpperCase()?'white-piece':'black-piece'}>{c.piece?pieces[c.piece]+'\uFE0E':''}</span>
      {(c.file===0||c.row===7)&&<small>{c.file===0?8-c.row:''}{c.row===7?'abcdefgh'[c.file]:''}</small>}
    </span>)}
  </div>;
}
