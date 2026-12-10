// Lit un fichier (ou un morceau entre deux positions) et écrit en JSON les plages [début, fin) des chaînes et morceaux de gabarits.
const acorn=require(process.env.ACORN||'acorn'),fs=require('fs');
const [,,f,a,b]=process.argv;const all=fs.readFileSync(f,'utf8');
const A=a?+a:0,B=b?+b:all.length;
// positions en unités UTF-16 : on travaille sur la chaîne JS, et on renvoie des positions en points de code pour Python
const src=all.slice(A,B);
const out=[];
try{
 for(const t of acorn.tokenizer(src,{ecmaVersion:'latest',allowHashBang:true,allowReturnOutsideFunction:true,allowAwaitOutsideFunction:true})){
  if(t.type.label==='string')out.push([t.start+1,t.end-1]);
  else if(t.type.label==='template')out.push([t.start,t.end]);
 }
}catch(e){console.log(JSON.stringify({err:String(e.message)}));process.exit(0)}
// conversion UTF-16 -> points de code
const cp=[];let k=0;for(let i=0;i<=src.length;){cp[i]=k;if(i===src.length)break;const c=src.codePointAt(i);i+=c>0xffff?2:1;k++}
const fix=i=>{while(cp[i]===undefined)i--;return cp[i]};
console.log(JSON.stringify({z:out.map(([x,y])=>[fix(x),fix(y)])}));
