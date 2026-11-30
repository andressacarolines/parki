const FASES=[{"min":2,"cars":[[1,2,1,2],[1,4,0,3],[1,0,1,2],[0,4,0,2],[0,3,1,3],[0,4,3,2],[1,5,1,2]]},{"min":4,"cars":[[1,2,0,2],[0,3,1,2],[0,4,0,3],[0,5,0,2],[1,4,1,2],[0,2,1,2],[1,5,0,2],[1,3,0,2]]},{"min":6,"cars":[[1,2,0,2],[1,1,0,2],[0,4,3,2],[0,0,3,2],[0,3,1,3],[1,4,1,3],[0,4,0,2],[1,5,1,2],[0,5,3,2],[0,5,1,2],[0,2,0,2]]},{"min":9,"cars":[[1,2,0,2],[1,5,2,2],[1,0,3,2],[1,3,0,3],[0,5,1,3],[1,5,0,2],[0,1,0,2],[0,2,0,3]]},{"min":12,"cars":[[1,2,0,2],[1,5,2,3],[1,4,2,2],[1,0,4,2],[0,1,4,2],[0,3,2,2],[0,5,3,3],[0,0,0,2],[0,3,0,2],[0,4,2,2]]},{"min":15,"cars":[[1,2,0,2],[0,0,4,2],[0,4,3,2],[1,3,0,2],[1,5,2,2],[1,4,1,2],[0,5,1,2],[0,1,0,2],[0,2,1,2],[0,3,1,2],[0,5,3,2],[0,4,0,2],[1,0,2,2]]}];
// TROQUE AQUI o prêmio mostrado dentro da caixinha
const PREMIO="Troféu Mestre da Lógica";
const DETALHE="Mostre esta tela ao organizador.";
const COR=["#e5332a","#2f7de1","#2fa866","#f2a71b","#8e5bd0","#17a9b5","#e8e6df","#e66fa6","#7a8a2e","#a5673f","#5566c9","#f06d2f","#9aa4b2"];
// carro visto de cima, desenhado na horizontal; len = casas ocupadas
function carro(i,h,len){
  const W=len*100,c=COR[i];
  const roda=x=>`<rect x="${x}" y="2" width="34" height="14" rx="5" fill="#111"/><rect x="${x}" y="84" width="34" height="14" rx="5" fill="#111"/>`;
  const g=`${roda(24)}${roda(W-58)}<rect x="4" y="9" width="${W-8}" height="82" rx="26" fill="${c}" stroke="#0006" stroke-width="3"/>
  <path d="M${W-70} 20 L${W-48} 27 Q${W-40} 50 ${W-48} 73 L${W-70} 80 Z" fill="#cfe9ff"/>
  <path d="M42 23 L58 28 L58 72 L42 77 Q36 50 42 23 Z" fill="#cfe9ff"/>
  <rect x="62" y="24" width="${W-136}" height="52" rx="10" fill="#fff3" />
  <rect x="${W-14}" y="19" width="7" height="16" rx="3" fill="#fff7c2"/><rect x="${W-14}" y="65" width="7" height="16" rx="3" fill="#fff7c2"/>
  <rect x="7" y="20" width="6" height="14" rx="3" fill="#7d0f0a"/><rect x="7" y="66" width="6" height="14" rx="3" fill="#7d0f0a"/>`;
  return h?`<svg viewBox="0 0 ${W} 100" preserveAspectRatio="none">${g}</svg>`
          :`<svg viewBox="0 0 100 ${W}" preserveAspectRatio="none"><g transform="translate(100 0) rotate(90)">${g}</g></svg>`;
}
const $=id=>document.getElementById(id),board=$("board");
let fase=0,cars,pos,els=[],hist=[],fim,ini,relogio,usouDica;

function limites(i,p){ // até onde o carro i pode ir
  const [h,f,,len]=cars[i],g=new Set();
  cars.forEach(([H,F,,L],j)=>{if(j!==i)for(let k=0;k<L;k++)g.add(H?F+","+(p[j]+k):(p[j]+k)+","+F)});
  const livre=c=>c>=0&&c<6&&!g.has(h?f+","+c:c+","+f);
  let a=p[i],b=p[i];
  while(livre(a-1))a--; while(livre(b+len))b++;
  return [a,b];
}
function desenha(){
  els.forEach((e,i)=>{const [h,f,,len]=cars[i],x=h?pos[i]:f,y=h?f:pos[i];
    Object.assign(e.style,{left:x*100/6+"%",top:y*100/6+"%",width:(h?len:1)*100/6+"%",height:(h?1:len)*100/6+"%"})});
  $("n").textContent=hist.length;$("undo").disabled=!hist.length||fim;$("hint").disabled=fim;
}
function tempo(){const s=ini?Math.floor((Date.now()-ini)/1000):0;$("t").textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
function mover(i,p){
  if(fim||p===pos[i])return desenha();
  if(!ini){ini=Date.now();relogio=setInterval(tempo,500)}
  hist.push([...pos]);pos[i]=p;$("msg").textContent="";desenha();
  if(i===0&&p===4){
    fim=true;clearInterval(relogio);tempo();desenha();
    const e=els[0];e.classList.add("out");e.style.left="110%";
    const min=FASES[fase].min,n=hist.length;
    $("msg").textContent=`Saiu! ${n} movimentos em ${$("t").textContent}. `+(usouDica?"Agora tente sem dicas.":n<=min?"Solução perfeita!":`Dá para fazer em ${min}.`)+(fase===FASES.length-1?" Você chegou à última fase.":"");
    if(fase===FASES.length-1)espera=setTimeout(festa,900);
  }
}
let espera,anim,parts=[];
function festa(){
  $("resumo").textContent=`Você completou a fase 6 em ${hist.length} movimentos e ${$("t").textContent}.`;
  $("festa").classList.remove("aberta");$("premio").hidden=true;$("toque").hidden=false;$("caixa").disabled=false;
  $("festa").hidden=false;document.querySelector("main").inert=true;$("caixa").focus();solta_fogos();
}
function fecha(){clearTimeout(espera);cancelAnimationFrame(anim);parts=[];$("festa").hidden=true;document.querySelector("main").inert=false}
function solta_fogos(){
  cancelAnimationFrame(anim);parts=[];
  const cv=$("fogos"),x=cv.getContext("2d"),calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
  let q=0;
  const passo=()=>{
    const W=innerWidth,H=innerHeight,r=Math.min(devicePixelRatio||1,2);
    if(cv.width!==Math.round(W*r)||cv.height!==Math.round(H*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r)}
    x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,W,H);
    const cor=()=>COR[Math.floor(Math.random()*8)];
    if(!calmo){
      if(q<420&&q%35===0){const fx=W*(.15+Math.random()*.7),fy=H*(.1+Math.random()*.35),c=cor();
        for(let k=0;k<46;k++){const a=k/46*6.283,v=1.5+Math.random()*2.5;parts.push({x:fx,y:fy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.03,vida:70,c,fogo:true})}}
      if(q<420&&q%3===0)parts.push({x:Math.random()*W,y:-10,vx:Math.random()*2-1,vy:1.5+Math.random()*2,g:.01,vida:420,c:cor()});
    }
    parts=parts.filter(p=>--p.vida>0&&p.y<H+20);
    for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;x.fillStyle=p.c;
      if(p.fogo){x.globalAlpha=Math.min(1,p.vida/40);x.beginPath();x.arc(p.x,p.y,2.6,0,6.283);x.fill()}
      else{x.globalAlpha=1;x.fillRect(p.x,p.y,8,4+8*Math.abs(Math.sin(p.vida/9)))}}
    x.globalAlpha=1;q++;
    if(q<420||parts.length)anim=requestAnimationFrame(passo);
  };
  passo();
}
function carrega(n){
  fecha();
  fase=n;cars=FASES[n].cars;pos=cars.map(c=>c[2]);hist=[];fim=false;usouDica=false;ini=0;clearInterval(relogio);tempo();
  els.forEach(e=>e.remove());
  els=cars.map(([h,,,len],i)=>{
    const e=document.createElement("div");e.className="car";e.tabIndex=0;
    e.setAttribute("aria-label",(i?"Carro "+i:"Carro vermelho")+(h?", horizontal":", vertical"));
    e.innerHTML=carro(i,h,len);board.appendChild(e);
    e.onpointerdown=ev=>{
      if(fim)return;e.setPointerCapture(ev.pointerId);e.classList.add("drag");
      const cel=board.clientWidth/6,start=h?ev.clientX:ev.clientY,p0=pos[i],[a,b]=limites(i,pos);let v=p0;
      e.onpointermove=m=>{v=Math.max(a,Math.min(b,p0+((h?m.clientX:m.clientY)-start)/cel));e.style[h?"left":"top"]=v*100/6+"%"};
      const solta=()=>{e.onpointermove=e.onpointerup=e.onpointercancel=null;e.classList.remove("drag");mover(i,Math.round(v))};
      e.onpointerup=e.onpointercancel=solta;
    };
    e.onkeydown=k=>{
      const d=(h?{ArrowLeft:-1,ArrowRight:1}:{ArrowUp:-1,ArrowDown:1})[k.key];if(!d)return;
      k.preventDefault();const [a,b]=limites(i,pos),p=pos[i]+d;if(p>=a&&p<=b)mover(i,p);
    };
    return e});
  $("min").textContent=FASES[n].min;$("next").disabled=n===FASES.length-1;
  $("msg").textContent=n?"":"Comece aqui: quem está na frente do carro vermelho?";
  [...$("levels").children].forEach((b,j)=>b.setAttribute("aria-pressed",j===n));
  desenha();
}
function resolve(){ // busca em largura: devolve o 1º movimento do caminho mais curto
  const fila=[[pos,null]],vistos=new Set([pos.join("")]);
  for(let q=0;q<fila.length;q++){
    const [s,primeiro]=fila[q];
    for(let i=0;i<cars.length;i++){
      const [a,b]=limites(i,s);
      for(let p=a;p<=b;p++){
        if(p===s[i])continue;
        const t=[...s];t[i]=p;const k=t.join("");if(vistos.has(k))continue;vistos.add(k);
        const m=primeiro||[i,p];if(t[0]===4)return m;fila.push([t,m]);
      }
    }
  }
}
FASES.forEach((_,j)=>{const b=document.createElement("button");b.textContent="Fase "+(j+1);b.onclick=()=>carrega(j);$("levels").appendChild(b)});
$("undo").onclick=()=>{if(hist.length&&!fim){pos=hist.pop();desenha()}};
$("reset").onclick=()=>carrega(fase);
$("next").onclick=()=>carrega(Math.min(fase+1,FASES.length-1));
$("hint").onclick=()=>{
  const m=resolve();if(!m)return;usouDica=true;const [i,p]=m,h=cars[i][0],d=p-pos[i];
  els[i].classList.remove("hint");void els[i].offsetWidth;els[i].classList.add("hint");
  $("msg").textContent=`Dica: mova o carro que está piscando ${Math.abs(d)} casa(s) para ${h?(d>0?"a direita":"a esquerda"):(d>0?"baixo":"cima")}.`;
};
$("caixa").onclick=()=>{
  $("festa").classList.add("aberta");$("caixa").disabled=true;$("toque").hidden=true;
  $("nomepremio").textContent=PREMIO;$("detalhe").textContent=DETALHE;$("premio").hidden=false;$("fechar").focus();solta_fogos();
};
$("fechar").onclick=()=>carrega(0);
carrega(0);
