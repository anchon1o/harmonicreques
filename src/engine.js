// ===== Motor harmónico =====
const NAT=[0,2,4,5,7,9,11];
const SH=[3,0,4,1,5,2,6], FL=[6,2,5,1,4,0,3];
const MAJ_T=[0,4,1,5,2,6,3,0], MAJ_TF=[0,3,6,2,5,1,4,0];
const pcOf=n=>((NAT[n.L]+n.a)%12+12)%12;
const midiOf=n=>12*(n.o+1)+NAT[n.L]+n.a;
const dposOf=n=>n.L+7*n.o;
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

function makeKey(sig,minor){
  const sigAcc=L=>sig>0&&SH.indexOf(L)<sig?1:sig<0&&FL.indexOf(L)<-sig?-1:0;
  let tL=sig>=0?MAJ_T[sig]:MAJ_TF[-sig];
  if(minor)tL=(tL+5)%7;
  return {sig,minor,sigAcc,tonic:{L:tL,a:sigAcc(tL)}};
}
function scaleNote(k,deg){const L=(k.tonic.L+deg-1)%7;return {L,a:k.sigAcc(L)}}

// Fichas: "V7", "II65", "I64", "V/V", "V7/IV", "VII7"...
const INV_FIG={'':0,'6':1,'64':2,'7':0,'65':1,'43':2,'2':3};
function parseTok(t){
  const [main,sec]=t.split('/');
  const m=main.match(/^(VII|VI|V|IV|III|II|I)(.*)$/);
  const deg=['I','II','III','IV','V','VI','VII'].indexOf(m[1])+1;
  const f=m[2];const sev=['7','65','43','2'].includes(f);
  return {tok:t,deg,sev,inv:INV_FIG[f],fig:f,sec:sec?['I','II','III','IV','V','VI','VII'].indexOf(sec)+1:0,cad:t==='I64'};
}
function spellFrom(root,ints){
  const rp=pcOf(root);
  return ints.map((s,i)=>{const L=(root.L+i*2)%7;let a=((rp+s-NAT[L])%12+12)%12;if(a>6)a-=12;return {L,a}});
}
function buildChord(k,tok){
  const c=parseTok(tok);let notes;
  if(c.sec){
    const t=scaleNote(k,c.sec);
    const root={L:(t.L+4)%7,a:0};let a=((pcOf(t)+7-NAT[root.L])%12+12)%12;if(a>6)a-=12;root.a=a;
    notes=spellFrom(root,c.sev?[0,4,7,10]:[0,4,7]);
  }else{
    notes=[0,2,4,6].slice(0,c.sev?4:3).map(i=>{const d=((c.deg-1+i)%7)+1;const n=scaleNote(k,d);
      if(k.minor&&d===7&&(c.deg===5||c.deg===7))n.a+=1;return n});
  }
  const roles=['R','3','5','7'];
  c.tones=notes.map((n,i)=>({...n,role:roles[i],pc:pcOf(n)}));
  c.bassRole=roles[c.inv];
  // sensible
  c.lt=null;
  if(c.sec)c.lt=c.tones[1].pc;
  else if(c.deg===5)c.lt=c.tones[1].pc;
  else if(c.deg===7)c.lt=c.tones[0].pc;
  c.primaryLT=!c.sec&&(c.deg===5||c.deg===7);
  c.sevPc=c.sev?c.tones[3].pc:null;
  c.key=k;
  return c;
}

const RANGE=[[40,60],[48,67],[55,74],[62,79]]; // B T A S
function candNotes(c,v,role){
  const out=[];
  for(const t of c.tones){if(role&&t.role!==role)continue;
    for(let o=1;o<=6;o++){const n={L:t.L,a:t.a,o,role:t.role};const m=midiOf(n);if(m>=RANGE[v][0]&&m<=RANGE[v][1])out.push(n)}}
  return out;
}
function mkV(ns){return {n:ns,m:ns.map(midiOf),d:ns.map(dposOf)}}
// Todas as disposicións (incluídas as defectuosas) dun acorde
function allVoicings(c){
  if(c._all)return c._all;
  const B=candNotes(c,0,c.bassRole),T=candNotes(c,1),A=candNotes(c,2),S=candNotes(c,3);
  const out=[];
  for(const b of B)for(const t of T)for(const a of A)for(const s of S){
    const v=mkV([b,t,a,s]);
    const roles=v.n.map(x=>x.role);
    if(!roles.includes('R')||!roles.includes('3'))continue;
    if(c.sev&&!roles.includes('7'))continue;
    v.roles=roles;
    v.single=singleErrs(v,c);
    v.gen=genOk(v,c);
    out.push(v);
  }
  c._all=out;return out;
}
function singleErrs(v,c){
  const e=[];const m=v.m;
  for(let i=0;i<3;i++)if(m[i]>m[i+1]){e.push({t:'cruce',v:[i,i+1]});}
  if(!e.length){
    if(m[3]-m[2]>12)e.push({t:'separacion',v:[2,3]});
    if(m[2]-m[1]>12)e.push({t:'separacion',v:[1,2]});
  }
  if(c.lt!==null){const idx=[0,1,2,3].filter(i=>pcOf(v.n[i])===c.lt);if(idx.length>1)e.push({t:'sensibleDup',v:idx})}
  return e;
}
function genOk(v,c){
  const r=v.roles;const cnt=x=>r.filter(y=>y===x).length;
  if(cnt('7')>1)return false;
  if(!c.sev&&!r.includes('5'))return false; // tríadas completas
  if(c.sev&&!r.includes('5')&&cnt('R')<2)return false;
  if(c.inv===2&&!c.sev&&cnt('5')<2)return false; // 6/4: dobrar o baixo
  if(c.deg===7&&!c.sec&&!c.sev&&cnt('R')>1)return false;
  if(v.m[1]-v.m[0]>19)return false;
  return true;
}
function doubleCost(v,c,prev){
  if(c.sev)return v.roles.includes('5')?0:1;
  const d=['R','3','5'].find(x=>v.roles.filter(y=>y===x).length>1);
  if(c.inv===2)return 0;
  if(d==='R')return 0;
  if(d==='3'){if(c.deg===6&&prev&&(prev.deg===5)&&!prev.sec)return 0;if(c.deg===7||c.deg===2&&c.inv===1)return .5;return c.inv===1?1.2:2.5}
  return c.inv===1?.8:1.5;
}
const perf=(a,b,ma,mb)=>{const i=mb-ma,g=((b-a)%7+7)%7,s=((i%12)+12)%12;if(s===7&&g===4)return 5;if(s===0&&g===0)return 8;return 0};
function pairErrs(v1,v2,c1,c2){
  const e=[];
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
    const p1=perf(v1.d[i],v1.d[j],v1.m[i],v1.m[j]),p2=perf(v2.d[i],v2.d[j],v2.m[i],v2.m[j]);
    const moved=v1.m[i]!==v2.m[i]||v1.m[j]!==v2.m[j];
    if(p1&&p1===p2&&moved){const di=Math.sign(v2.m[i]-v1.m[i]),dj=Math.sign(v2.m[j]-v1.m[j]);
      e.push({t:di===dj?(p1===5?'quintas':'oitavas'):di*dj<0?'contrario':'oblicuo',v:[i,j]})}
  }
  // directas entre extremas
  const db=v2.m[0]-v1.m[0],ds=v2.m[3]-v1.m[3];
  const p2=perf(v2.d[0],v2.d[3],v2.m[0],v2.m[3]),p1=perf(v1.d[0],v1.d[3],v1.m[0],v1.m[3]);
  if(p2&&p2!==p1&&db*ds>0&&Math.abs(v2.d[3]-v1.d[3])>1)e.push({t:'directas',v:[0,3]});
  // sensible
  if(c1.primaryLT&&!c2.sec&&!c2.cad&&(c2.deg===1||c2.deg===6)){
    for(const i of [0,3]){if(pcOf(v1.n[i])===c1.lt&&!(v2.m[i]-v1.m[i]===1))e.push({t:'sensibleNoResolta',v:[i]})}
  }
  // superposición
  for(let i=0;i<3;i++){if(v2.m[i]>v1.m[i+1]||v2.m[i+1]<v1.m[i])e.push({t:'superposicion',v:[i,i+1]})}
  // salto aumentado (2ª ou 4ª aumentada)
  for(let i=0;i<4;i++){const st=Math.abs(v2.d[i]-v1.d[i]),as=Math.abs(v2.m[i]-v1.m[i]);
    if((st===1&&as===3)||(st===3&&as===6))e.push({t:'saltoAumentado',v:[i]})}
  // falsa relación
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(i===j)continue;const a=v1.n[i],b=v2.n[j];
    if(a.L===b.L&&a.a!==b.a&&!v1.n.some((x,k)=>x.L===a.L&&v2.n[k].L===a.L&&v2.n[k].a!==x.a)){if(!e.some(x=>x.t==='falsaRelacion'))e.push({t:'falsaRelacion',v:[i,j].sort()})}}
  // sétima
  if(c1.sev){
    for(let i=0;i<4;i++)if(pcOf(v1.n[i])===c1.sevPc){
      const st=v2.d[i]-v1.d[i],sm=v2.m[i]-v1.m[i];
      const down=st===-1&&(sm===-1||sm===-2);
      const keep=sm===0&&c2.tones.some(t=>t.pc===c1.sevPc);
      const up43=c1.inv===2&&c2.deg===1&&c2.inv===1&&st===1;
      if(!down&&!keep&&!up43)e.push({t:'setimaNoResolta',v:[i]});
    }
  }
  return e;
}
function genPair(v1,v2,c1,c2){ // restricións extra do xerador
  for(let i=0;i<4;i++){
    const st=v2.d[i]-v1.d[i],sm=v2.m[i]-v1.m[i],as=Math.abs(sm);
    if(Math.abs(st)===1&&as===3)return false; // 2ª aumentada
    if(Math.abs(st)===3&&as===6)return false; // trítono
    if(i>0&&as>(i===3?9:7))return false;
    if(i===0&&as>12)return false;
  }
  for(let i=0;i<3;i++){if(v2.m[i]>v1.m[i+1]||v2.m[i+1]<v1.m[i])return false} // superposición
  if(c1.lt!==null&&!c2.sec&&(c2.deg===1||c2.deg===6)&&c1.primaryLT){
    for(const i of [1,2])if(pcOf(v1.n[i])===c1.lt){const sm=v2.m[i]-v1.m[i];if(sm!==1&&!(c2.deg===1&&sm>=-4&&sm<=-3))return false}
  }
  if(c1.sec&&c1.lt!==null){for(let i=0;i<4;i++)if(pcOf(v1.n[i])===c1.lt&&v2.m[i]-v1.m[i]!==1&&i!==1&&i!==2)return false}
  return true;
}
function moveCost(v1,v2){
  let s=0;for(let i=1;i<4;i++){const d=Math.abs(v2.m[i]-v1.m[i]);s+=d*.35+(d>4?1.5:0)+(d===0?-.3:0)}
  s+=Math.abs(v2.m[0]-v1.m[0])*.08;
  return s;
}
// Voz para unha progresión enteira (programación dinámica)
function voiceProg(chords,opt={}){
  const n=chords.length;
  const states=chords.map((c,i)=>{let a=allVoicings(c).filter(v=>v.gen&&!v.single.length);
    if(i===n-1&&opt.last)a=a.filter(opt.last);
    if(i===0&&opt.first)a=a.filter(opt.first);
    return a});
  if(states.some(s=>!s.length))return null;
  let cost=states[0].map(v=>doubleCost(v,chords[0])+Math.random()*2+Math.abs(v.m[3]-72)*.25);
  const back=[null];
  for(let i=1;i<n;i++){
    const nc=[],bk=[];
    for(const v2 of states[i]){
      let best=Infinity,bi=-1;const dc=doubleCost(v2,chords[i],chords[i-1])+Math.random()*1.2;
      for(let j=0;j<states[i-1].length;j++){
        if(cost[j]===Infinity)continue;const v1=states[i-1][j];
        const c=cost[j]+moveCost(v1,v2);if(c>=best)continue;
        if(!genPair(v1,v2,chords[i-1],chords[i]))continue;
        if(pairErrs(v1,v2,chords[i-1],chords[i]).length)continue;
        best=c;bi=j;
      }
      nc.push(best+dc);bk.push(bi);
    }
    cost=nc;back.push(bk);
  }
  let bi=-1,b=Infinity;cost.forEach((c,i)=>{if(c<b){b=c;bi=i}});
  if(bi<0)return null;
  const res=[];for(let i=n-1;i>=0;i--){res.unshift(states[i][bi]);if(i>0)bi=back[i][bi]}
  return res;
}

// ===== Niveis =====
const LEVELS=[null,
 {acc:0,minor:0,add:['I','IV','V']},
 {acc:1,minor:0,add:['II','VI']},
 {acc:2,minor:0,add:['I6','IV6','V6','II6']},
 {acc:2,minor:1,add:['VII6']},
 {acc:3,minor:1,add:['V7','I64']},
 {acc:3,minor:1,add:['V65','V43','V2']},
 {acc:4,minor:1,add:['III','II7','II65','VI6']},
 {acc:4,minor:1,add:['V/V','V7/V','V/IV','V7/IV','V/VI','V/II']},
 {acc:5,minor:1,add:['VII7','V65/V','V7/VI','V7/II']},
 {acc:7,minor:1,add:[]},
];
function vocab(lv,minor){
  let v=[];for(let i=1;i<=lv;i++)v=v.concat(LEVELS[i].add);
  if(minor)v=v.filter(t=>!['II','II7','V/II','V7/II'].includes(t));
  return v;
}
function randKey(lv){
  const L=LEVELS[lv];const minor=L.minor&&Math.random()<.45;
  const sig=Math.floor(Math.random()*(2*L.acc+1))-L.acc;
  return makeKey(sig,!!minor);
}
// Sucesións funcionais
function nexts(tok,voc){
  const c=parseTok(tok);const has=t=>voc.includes(t);let r=[];
  const D=['V','V6','V7','V65','V43','V2','VII6','VII7','I64'];
  const S=['II','II6','II7','II65','IV','IV6'];
  if(c.sec){const tg=['I','II','III','IV','V','VI','VII'][c.sec-1];return [tg]}
  if(tok==='I64')r=['V','V7'];
  else if(c.deg===1)r=['IV','IV6','II','II6','VI','VI6','V','V6','V7','V65','V43','III','VII6','I6','I','V/V','V7/V','V/IV','V7/IV','V/VI','V/II','V7/VI','V7/II','V65/V'].filter(t=>t!==tok);
  else if(c.deg===2)r=D.concat(c.inv===0?['V/V','V7/V','V65/V']:[]);
  else if(c.deg===4)r=D.concat(['II','II6','II7','II65','I','V/V','V7/V','V65/V']);
  else if(c.deg===6)r=S.concat(['V','V/V','V7/V','V65/V','V/II','V7/II']);
  else if(c.deg===3)r=['VI','IV','VI6','V/VI','V7/VI'];
  else if(tok==='V'||tok==='V7')r=['I','VI'];
  else if(tok==='V6'||tok==='V65'||tok==='VII7')r=['I'];
  else if(tok==='V43'||tok==='VII6')r=['I','I6'];
  else if(tok==='V2')r=['I6'];
  r=r.filter(t=>has(t));
  return r;
}
function randProg(lv,key,len,endTok){
  const voc=vocab(lv,key.minor);
  for(let tries=0;tries<200;tries++){
    const p=['I'];
    while(p.length<len){const nx=nexts(p[p.length-1],voc);if(!nx.length)break;
      // tendencia a evitar repetir e a meter acordes novos
      p.push(rnd(nx))}
    if(p.length<len)continue;
    if(endTok&&p[len-1]!==endTok)continue;
    return p;
  }
  return null;
}

// ===== Cifrado (etiquetas) =====
function labelParts(tok){
  const [main,sec]=tok.split('/');const m=main.match(/^(VII|VI|V|IV|III|II|I)(.*)$/);
  return {rn:m[1],fig:m[2],sec:sec||''};
}
// Cifrado do baixo
const ACC_SYM={'-2':'𝄫','-1':'♭','0':'♮','1':'♯','2':'𝄪'};
function chordQual(c){
  const r=c.tones[0].pc,iv=i=>c.tones[i]?(c.tones[i].pc-r+12)%12:null;
  return {i3:iv(1),i5:iv(2),i7:iv(3)};
}
// Cifrado tradicional (escola española): + sensible, 5 e 7 tachados
function tradFigs(c){
  const q=chordQual(c);
  if(c.sev&&q.i3===4&&q.i5===7&&q.i7===10)return [['7','+'],['6','/5'],['+6'],['+4']][c.inv];
  if(c.sev&&q.i3===3&&q.i5===6&&q.i7===9)return [['/7'],['6','/5'],['+4','3'],['+2']][c.inv];
  if(c.sev&&q.i3===3&&q.i5===6&&q.i7===10)return [['7','/5'],['6','5'],['4','3'],['2']][c.inv];
  if(!c.sev&&q.i3===3&&q.i5===6&&c.inv===0)return ['/5'];
  return null;
}
function intlFigs(c){
  return c.sev?[['7'],['6','5'],['4','3'],['2']][c.inv]:[[],['6'],['6','4']][c.inv];
}
function figuredBass(c,bassNote,style){
  const k=c.key;const items={};
  for(const t of c.tones){const g=((t.L-bassNote.L)%7+7)%7+1;if(g===1)continue;items[g]=t}
  if(style==='mais'){const tr=tradFigs(c);if(tr){
    const alt=g=>{const t=items[g];return t&&t.pc!==c.lt&&t.a!==k.sigAcc(t.L)?ACC_SYM[t.a]:''};
    const seen=new Set();
    const out=tr.map(f=>{const m=f.match(/^([+\/]?)(\d)$/);if(!m)return f;const g=+m[2];seen.add(g);
      if(m[1])return f;const a=alt(g);return a+f});
    for(const g of Object.keys(items).map(Number).sort((a,b)=>b-a)){if(seen.has(g))continue;const a=alt(g);if(a)out.push(g===3?a:a+g)}
    return out}}
  const gs=Object.keys(items).map(Number).sort((a,b)=>b-a);const key=gs.join('');
  const ABBR={'53':[],'63':[6],'64':[6,4],'753':[7],'653':[6,5],'643':[4,3],'642':[4,2]};
  const show=(ABBR[key]||gs).slice();
  const out=[];
  for(const g of gs){const t=items[g];
    const a=t.a!==k.sigAcc(t.L)?ACC_SYM[t.a]:'';
    if(show.includes(g))out.push(a+g);
    else if(a){out.push(g===3?a:a+g)}}
  return out;
}
const LTR={gl:['Do','Re','Mi','Fa','Sol','La','Si']};
function noteName(n){return ['Do','Re','Mi','Fa','Sol','La','Si'][n.L]+(n.a?ACC_SYM[n.a]:'')}
function keyName(k,lang){
  const t=noteName(k.tonic);return k.minor?t.toLowerCase()+' m':t+' M';
}
if(typeof module!=='undefined')module.exports={tradFigs,intlFigs,chordQual,makeKey,buildChord,allVoicings,voiceProg,pairErrs,singleErrs,randProg,randKey,vocab,figuredBass,noteName,keyName,parseTok,LEVELS,pcOf,midiOf,genPair,nexts,rnd,shuffle};

// ===== Xeradores dos xogos =====
function leapOk(v1,v2,aug){
  for(let i=0;i<4;i++){const st=v2.d[i]-v1.d[i],sm=v2.m[i]-v1.m[i],as=Math.abs(sm);
    if(!aug&&Math.abs(st)===1&&as===3)return false;if(!aug&&Math.abs(st)===3&&as===6)return false;
    if(i>0&&as>(i===3?9:8))return false;if(i===0&&as>12)return false}
  return true;
}
function pickVoicing(c){
  const a=allVoicings(c).filter(v=>v.gen&&!v.single.length);
  if(!a.length)return null;
  const s=a.map(v=>[doubleCost(v,c)+Math.random()*1.5+Math.abs(v.m[3]-72)*.25+(v.m[3]-v.m[1])*.02,v]).sort((x,y)=>x[0]-y[0]);
  return s[Math.floor(Math.random()*Math.min(6,s.length))][1];
}
function errTypes(lv){
  const t=['quintas','oitavas'];
  if(lv>=3)t.push('cruce','separacion');
  if(lv>=4)t.push('sensibleDup');
  if(lv>=5)t.push('directas','contrario','sensibleNoResolta');
  if(lv>=6)t.push('setimaNoResolta','superposicion');
  if(lv>=7)t.push('saltoAumentado');
  if(lv>=8)t.push('falsaRelacion');
  return t;
}
function genCazaquintas(lv){
  const types=errTypes(lv);
  for(let tries=0;tries<60;tries++){
    const key=randKey(lv);const len=lv<3?4:5;
    const p=randProg(lv,key,len,'I');if(!p)continue;
    const ch=p.map(t=>buildChord(key,t));
    const v=voiceProg(ch);if(!v)continue;
    let ts=types.slice();
    if(!ch.some(c=>c.sev))ts=ts.filter(t=>t!=='setimaNoResolta');
    if(!ch.some((c,i)=>i<len-1&&c.primaryLT&&[1,6].includes(ch[i+1].deg)&&!ch[i+1].sec&&!ch[i+1].cad))ts=ts.filter(t=>t!=='sensibleNoResolta');
    const t=rnd(ts);
    for(const i of shuffle([...Array(len).keys()])){
      for(const cand of shuffle(allVoicings(ch[i]))){
        if(!cand.gen)continue;
        const ag=t==='saltoAumentado';if(i>0&&!leapOk(v[i-1],cand,ag))continue;
        if(i<len-1&&!leapOk(cand,v[i+1],ag))continue;
        const errs=cand.single.map(e=>({...e,at:[i]}));
        if(i>0)pairErrs(v[i-1],cand,ch[i-1],ch[i]).forEach(e=>errs.push({...e,at:[i-1,i]}));
        if(i<len-1)pairErrs(cand,v[i+1],ch[i],ch[i+1]).forEach(e=>errs.push({...e,at:[i,i+1]}));
        if(errs.length===1&&errs[0].t===t){
          const vv=v.slice();vv[i]=cand;
          return {key,prog:p,chords:ch,voicings:vv,err:errs[0],types};
        }
      }
    }
  }
  return null;
}
function cadTypes(lv){return lv<5?['autentica','plagal','rota','semi']:['perfecta','imperfecta','plagal','rota','semi']}
function genCadencia(lv){
  const types=cadTypes(lv);
  for(let tries=0;tries<80;tries++){
    const key=randKey(lv);const voc=vocab(lv,key.minor);const has=t=>voc.includes(t);
    const type=rnd(types);let pen,fin='I',last=null;
    const tonPc=pcOf(key.tonic);
    const Vs=['V','V7'].filter(has);
    if(type==='autentica'){pen=rnd(Vs)}
    else if(type==='perfecta'){pen=rnd(Vs);last=v=>pcOf(v.n[3])===tonPc}
    else if(type==='imperfecta'){const inv=['V6','V65','V43','VII6'].filter(has);
      if(inv.length&&Math.random()<.5)pen=rnd(inv);else{pen=rnd(Vs);last=v=>pcOf(v.n[3])!==tonPc}}
    else if(type==='plagal'){pen='IV'}
    else if(type==='rota'){pen=rnd(Vs);fin='VI'}
    else {pen=rnd(['I','IV','II6','II','I64','IV6'].filter(t=>has(t)&&!(key.minor&&t==='II')));fin='V'}
    const len=lv<3?4:5;
    let p=null;
    for(let k=0;k<100&&!p;k++){
      const q=['I'];while(q.length<len-2){const nx=nexts(q[q.length-1],voc).filter(t=>!parseTok(t).sec||lv>=8);if(!nx.length)break;q.push(rnd(nx))}
      if(q.length<len-2)continue;
      const lastT=q[q.length-1];
      if(pen==='I'&&lastT==='I')continue;
      if(pen!=='I'&&!nexts(lastT,voc).includes(pen))continue;
      if(fin==='VI'&&q.includes('VI'))continue;
      p=q.concat([pen,fin]);
    }
    if(!p)continue;
    const ch=p.map(t=>buildChord(key,t));
    const v=voiceProg(ch,{last});if(!v)continue;
    return {key,prog:p,chords:ch,voicings:v,type,types};
  }
  return null;
}
function cifraOpts(key,tok,lv){
  const voc=vocab(lv,key.minor);const c=buildChord(key,tok);
  const fam=voc.concat(['I','I6','II','II6','IV','IV6','V','V6','VI','III','V7','V65','V43','V2','I64','VII6']).filter(t=>!(key.minor&&['II','II7'].includes(t)));
  const same=fam.filter(t=>t!==tok&&parseTok(t).deg===c.deg&&!parseTok(t).sec===!c.sec);
  const sig=t=>{const x=buildChord(key,t);return x.tones.map(y=>y.pc).sort().join()+'|'+x.tones[x.inv].pc};
  const mine=sig(tok);const opts=[tok];
  for(const t of shuffle(same).concat(shuffle(fam))){if(opts.length>=4)break;if(opts.includes(t))continue;if(sig(t)===mine)continue;opts.push(t)}
  return opts.length<4?null:shuffle(opts);
}
function genCifra(lv){
  for(let tries=0;tries<40;tries++){
    const key=randKey(lv);const voc=vocab(lv,key.minor);
    const tok=rnd(voc);const c=buildChord(key,tok);const v=pickVoicing(c);if(!v)continue;
    const opts=cifraOpts(key,tok,lv);if(!opts)continue;
    return {key,tok,chord:c,voicing:v,opts};
  }
  return null;
}
// Carreira: unha progresión longa para cifrar acorde a acorde
function genRace(lv,len=12){
  for(let tries=0;tries<60;tries++){
    const key=randKey(lv);
    let p=randProg(lv,key,len);if(!p)continue;
    if(p[len-1]!=='I'){const q=randProg(lv,key,len,'I');if(q)p=q}
    const ch=p.map(t=>buildChord(key,t));const v=voiceProg(ch);if(!v)continue;
    const items=p.map((t,i)=>({key,tok:t,chord:ch[i],voicing:v[i],opts:cifraOpts(key,t,lv)}));
    if(items.some(x=>!x.opts))continue;
    return {key,items,vs:v};
  }
  return null;
}
function spellList(c,bass){
  const others=c.tones.filter(t=>!(t.L===bass.L&&t.a===bass.a)).map(t=>({t,g:((t.L-bass.L)%7+7)%7})).sort((a,b)=>a.g-b.g).map(x=>x.t);
  return [bass].concat(others).map(noteName).join(' – ');
}
function genBaixo(lv){
  for(let tries=0;tries<40;tries++){
    const key=randKey(lv);const voc=vocab(lv,key.minor).filter(t=>t!=='I64'||lv>=5);
    const tok=rnd(voc);const c=buildChord(key,tok);const v=pickVoicing(c);if(!v)continue;
    const bass=c.tones[c.inv];
    const correct=spellList(c,bass);
    const pool=[];
    const all=['I','II','III','IV','V','VI','VII'];
    for(const r of all)for(const f of ['','6','64','7','65','43','2']){
      const t=r+f;if(t===tok)continue;
      const x=buildChord(key,t);const b=x.tones[x.inv];
      if(b.L===bass.L&&b.a===bass.a)pool.push(spellList(x,b));
    }
    // variante sen alteración (menor)
    if(key.minor&&c.primaryLT){
      const y={...c,tones:c.tones.map(t=>t.pc===c.lt?{...t,a:t.a-1}:t)};
      const b=y.tones[c.inv];if(b.L===bass.L&&b.a===bass.a)pool.unshift(spellList(y,b));
    }
    const opts=[correct];
    for(const s of (key.minor&&c.primaryLT?[pool[0]].concat(shuffle(pool.slice(1))):shuffle(pool))){if(opts.length>=4)break;if(!opts.includes(s))opts.push(s)}
    if(opts.length<4)continue;
    return {key,tok,chord:c,voicing:v,bass,correct,opts:shuffle(opts)};
  }
  return null;
}

// ===== Modulación con acorde pivote =====
const sameKey=(a,b)=>a.sig===b.sig&&a.minor===b.minor;
function scalePcs(k){const s=new Set();for(let d=1;d<=7;d++){const n=scaleNote(k,d);s.add(pcOf(n));if(k.minor&&d===7)s.add((pcOf(n)+1)%12)}return s}
function genModulation(lv){
  const base=['I','II','III','IV','V','VI','V7','II6','IV6','I6'];
  const voc=k=>base.filter(t=>!(k.minor&&t==='II'));
  for(let tries=0;tries<120;tries++){
    const kA=randKey(lv);
    const cand=[[1,0],[-1,0],[0,1]].concat(lv>=7?[[1,1],[-1,1]]:[]).map(([d,f])=>makeKey(kA.sig+d,f?!kA.minor:kA.minor)).filter(k=>Math.abs(k.sig)<=7);
    const kB=rnd(cand);
    const tri=k=>['I','II','III','IV','V','VI'].filter(t=>!(k.minor&&t==='II')).map(t=>({t,s:buildChord(k,t).tones.map(x=>x.pc).sort().join()}));
    const piv=[];for(const a of tri(kA))for(const b of tri(kB))if(a.s===b.s&&a.t!=='I'&&!['I','V'].includes(b.t))piv.push([a.t,b.t]);
    if(!piv.length)continue;
    const [tA,tB]=rnd(piv);
    const vA=voc(kA),vB=voc(kB);
    let A=null;
    if(nexts('I',vA).includes(tA)&&Math.random()<.5)A=['I',tA];
    else{const m=shuffle(nexts('I',vA)).find(x=>x!==tA&&nexts(x,vA).includes(tA));A=m?['I',m,tA]:(nexts('I',vA).includes(tA)?['I',tA]:null)}
    if(!A)continue;
    const mid={II:[],IV:[],VI:[rnd(['II6','IV'].filter(t=>vB.includes(t)))],III:['IV']}[tB];
    const B=mid.concat(['V7','I']);
    const chords=A.map(t=>buildChord(kA,t)).concat(B.map(t=>buildChord(kB,t)));
    const sc=scalePcs(kA);if(chords[A.length].tones.every(x=>sc.has(x.pc)))continue;
    const v=voiceProg(chords);if(!v)continue;
    let opts=[kB];
    for(const k of shuffle(cand.concat([[1,1],[-1,1],[2,0],[-2,0]].map(([d,f])=>makeKey(kA.sig+d,f?!kA.minor:kA.minor))))){if(opts.length>=4)break;if(Math.abs(k.sig)>7||sameKey(k,kA)||opts.some(o=>sameKey(o,k)))continue;opts.push(k)}
    opts=shuffle(opts);
    return {key:kA,keyB:kB,prog:A.concat(B),chords,voicings:v,piv:A.length-1,tA,tB,opts,ans:opts.findIndex(o=>sameKey(o,kB))};
  }
  return null;
}

// ===== Notas estrañas =====
function noteFromD(k,d){const L=((d%7)+7)%7;return {L,a:k.sigAcc(L),o:Math.floor(d/7)}}
function nctTypes(lv){const t=['paso','floreo'];if(lv>=4)t.push('anticipacion','retardo');if(lv>=7)t.push('apoiatura');return t}
function genNCT(lv){
  const types=nctTypes(lv);
  for(let tries=0;tries<80;tries++){
    const key=randKey(lv),len=lv<4?4:5;
    const p=randProg(lv,key,len);if(!p)continue;
    const ch=p.map(t=>buildChord(key,t));const v=voiceProg(ch);if(!v)continue;
    const t=rnd(types);
    const voices=lv<4?[3]:lv<7?shuffle([3,2,1]):shuffle([3,2,1,0]);
    const inCh=(c,n)=>c.tones.some(x=>x.pc===pcOf(n));
    const fits=(vv,vo,n)=>{const m=midiOf(n);return (vo===0||m>vv.m[vo-1])&&(vo===3||m<vv.m[vo+1])};
    for(const i of shuffle([...Array(len-1).keys()]))for(const vo of voices){
      if(vo===0&&!['paso','floreo'].includes(t))continue;
      const a=v[i].n[vo],b=v[i+1].n[vo],da=dposOf(a),db=dposOf(b),ma=midiOf(a),mb=midiOf(b);
      let r=null;
      if(t==='paso'&&Math.abs(db-da)===2){const nn=noteFromD(key,(da+db)/2),mn=midiOf(nn);
        const s1=Math.abs(mn-ma),s2=Math.abs(mb-mn);if(s1>=1&&s1<=2&&s2>=1&&s2<=2&&!inCh(ch[i],nn)&&fits(v[i],vo,nn))r={ci:i,half:1,note:nn}}
      else if(t==='floreo'&&da===db&&ma===mb){for(const dir of shuffle([1,-1])){const nn=noteFromD(key,da+dir),s=Math.abs(midiOf(nn)-ma);
        if(s>=1&&s<=2&&!inCh(ch[i],nn)&&fits(v[i],vo,nn)){r={ci:i,half:1,note:nn};break}}}
      else if(t==='anticipacion'&&Math.abs(db-da)===1&&!inCh(ch[i],b)&&fits(v[i],vo,b))r={ci:i,half:1,note:{L:b.L,a:b.a,o:b.o}};
      else if(t==='retardo'&&db===da-1&&ma-mb>=1&&ma-mb<=2&&!inCh(ch[i+1],a)&&fits(v[i+1],vo,a))r={ci:i+1,half:0,note:{L:a.L,a:a.a,o:a.o},tie:true};
      else if(t==='apoiatura'){const nn=noteFromD(key,db+1),mn=midiOf(nn),s=mn-mb;
        if(s>=1&&s<=2&&!inCh(ch[i+1],nn)&&Math.abs(mn-ma)>=3&&fits(v[i+1],vo,nn))r={ci:i+1,half:0,note:nn}}
      if(r){r.v=vo;r.type=t;return {key,chords:ch,voicings:v,prog:p,nct:r,types}}
    }
  }
  return null;
}
// ===== Completa as voces =====
function genVoz(lv){
  for(let tries=0;tries<60;tries++){
    const key=randKey(lv),len=lv<4?4:5;
    const p=randProg(lv,key,len);if(!p)continue;
    const ch=p.map(t=>buildChord(key,t));const v=voiceProg(ch);if(!v)continue;
    return {key,chords:ch,sol:v,prog:p};
  }
  return null;
}
function vozCands(q,ci,vo,lv){
  const c=q.chords[ci];let out=candNotes(c,vo);
  if(lv>=6){for(let d=0;d<60;d++){const n=noteFromD(q.key,d),m=midiOf(n);if(m>=RANGE[vo][0]&&m<=RANGE[vo][1]&&!out.some(x=>midiOf(x)===m&&x.L===n.L))out.push(n)}}
  return out.map(n=>({L:n.L,a:n.a,o:n.o})).sort((x,y)=>midiOf(x)-midiOf(y)||x.L-y.L);
}
function checkVoz(q,user){
  const E=[],ch=q.chords,n=ch.length;const vs=[];
  for(let i=0;i<n;i++){
    const u=user[i],B=q.sol[i].n[0],S=q.sol[i].n[3];
    if(!u.t||!u.a){E.push({t:'vacio',at:[i],v:[!u.t?1:2]});vs.push(null);continue}
    const ns=[B,u.t,u.a,S].map(x=>({L:x.L,a:x.a,o:x.o}));const v=mkV(ns);vs.push(v);
    const c=ch[i];
    const roles=ns.map(x=>{const t=c.tones.find(y=>y.pc===pcOf(x));return t?t.role:null});
    [1,2].forEach(k=>{if(!roles[k])E.push({t:'notaAllea',at:[i],v:[k]})});
    singleErrs(v,c).forEach(x=>E.push({...x,at:[i]}));
    if(roles.every(Boolean)){
      const has=r=>roles.includes(r),cnt=r=>roles.filter(x=>x===r).length;
      const lastAfterV7=i>0&&c.deg===1&&!c.sec&&ch[i-1].sev;
      if(!has('R')||!has('3')||(c.sev&&!has('7'))||(!c.sev&&!has('5')&&!lastAfterV7))E.push({t:'incompleto',at:[i],v:[1,2]});
      if(cnt('7')>1)E.push({t:'septimaDup',at:[i],v:[0,1,2,3].filter(k=>roles[k]==='7')});
    }
  }
  for(let i=1;i<n;i++){if(vs[i-1]&&vs[i])pairErrs(vs[i-1],vs[i],ch[i-1],ch[i]).forEach(x=>E.push({...x,at:[i-1,i]}))}
  return E;
}

if(typeof module!=='undefined')Object.assign(module.exports,{genNCT,genVoz,vozCands,checkVoz,nctTypes,genModulation,genRace,genCazaquintas,genCadencia,genCifra,genBaixo,errTypes,cadTypes});
