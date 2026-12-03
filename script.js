// Cada carro: [horizontal(1)/vertical(0), linha ou coluna fixa, posição inicial, tamanho]. O carro 0 é o vermelho.
// "min" = menor número de movimentos possível (calculado com busca em largura e conferido por um segundo solver).
const FASES=[
// ---- Aquecimento (fases originais) ----
{"min":2,"cars":[[1,2,1,2],[1,4,0,3],[1,0,1,2],[0,4,0,2],[0,3,1,3],[0,4,3,2],[1,5,1,2]]},
{"min":4,"cars":[[1,2,0,2],[0,3,1,2],[0,4,0,3],[0,5,0,2],[1,4,1,2],[0,2,1,2],[1,5,0,2],[1,3,0,2]]},
{"min":6,"cars":[[1,2,0,2],[1,1,0,2],[0,4,3,2],[0,0,3,2],[0,3,1,3],[1,4,1,3],[0,4,0,2],[1,5,1,2],[0,5,3,2],[0,5,1,2],[0,2,0,2]]},
{"min":9,"cars":[[1,2,0,2],[1,5,2,2],[1,0,3,2],[1,3,0,3],[0,5,1,3],[1,5,0,2],[0,1,0,2],[0,2,0,3]]},
{"min":12,"cars":[[1,2,0,2],[1,5,2,3],[1,4,2,2],[1,0,4,2],[0,1,4,2],[0,3,2,2],[0,5,3,3],[0,0,0,2],[0,3,0,2],[0,4,2,2]]},
{"min":15,"cars":[[1,2,0,2],[0,0,4,2],[0,4,3,2],[1,3,0,2],[1,5,2,2],[1,4,1,2],[0,5,1,2],[0,1,0,2],[0,2,1,2],[0,3,1,2],[0,5,3,2],[0,4,0,2],[1,0,2,2]]},
// ---- Garagem ----
{"min":12,"cars":[[1,2,0,2],[1,5,3,3],[1,4,3,3],[0,0,4,2],[0,2,2,3],[1,5,1,2],[1,3,4,2],[0,5,0,3],[0,4,1,2],[1,0,2,3]]},
{"min":14,"cars":[[1,2,0,2],[0,4,2,2],[0,2,3,2],[0,4,4,2],[1,1,4,2],[1,3,0,2],[0,2,1,2],[0,0,0,2],[1,0,1,2]]},
{"min":16,"cars":[[1,2,0,2],[0,1,0,2],[1,3,4,2],[1,5,2,3],[0,3,2,2],[0,2,0,3],[0,5,0,3],[1,1,3,2],[1,4,1,2],[1,4,4,2]]},
{"min":17,"cars":[[1,2,0,2],[0,4,3,2],[1,4,0,3],[0,4,0,2],[0,3,1,3],[1,3,0,2],[0,2,1,2],[0,0,0,2],[1,0,2,2]]},
{"min":19,"cars":[[1,2,1,2],[0,5,2,2],[1,0,3,3],[0,1,3,2],[1,4,2,3],[0,2,0,2],[0,3,1,2],[0,0,0,2],[1,1,4,2],[0,5,4,2],[0,4,2,2],[0,0,3,2]]},
{"min":20,"cars":[[1,2,2,2],[1,1,0,2],[1,3,4,2],[1,5,3,3],[0,3,3,2],[0,2,3,3],[0,5,0,3],[1,1,2,2],[0,0,2,2],[1,4,4,2]]},
// ---- Centro ----
{"min":21,"cars":[[1,2,1,2],[1,4,3,2],[0,2,3,2],[0,3,2,2],[0,1,3,2],[0,5,4,2],[1,3,4,2],[0,4,0,3],[1,0,1,3]]},
{"min":22,"cars":[[1,2,0,2],[1,0,3,2],[1,3,1,2],[0,4,3,3],[1,1,4,2],[1,4,1,2],[1,5,0,2],[1,0,0,3],[0,0,3,2],[0,2,1,2]]},
{"min":24,"cars":[[1,2,0,2],[0,3,2,3],[0,4,0,2],[0,0,0,2],[1,5,1,3],[0,5,0,3],[1,3,4,2],[1,0,1,3],[1,4,0,3],[0,2,2,2],[1,1,2,2]]},
{"min":25,"cars":[[1,2,0,2],[1,4,2,3],[1,0,2,3],[0,5,3,3],[0,3,1,2],[0,0,0,2],[1,3,3,2],[0,2,1,3],[1,1,4,2]]},
{"min":26,"cars":[[1,2,0,2],[0,4,0,2],[1,3,3,2],[0,2,1,2],[0,5,4,2],[1,4,3,2],[1,1,0,2],[0,1,3,2],[0,3,1,2],[1,0,0,3],[0,0,3,2],[0,2,3,2]]},
{"min":28,"cars":[[1,2,2,2],[0,3,0,2],[1,5,0,3],[1,0,0,3],[0,0,1,3],[0,4,0,3],[0,2,3,2],[0,1,3,2],[1,4,3,2],[0,5,1,2],[0,5,4,2],[1,1,1,2]]},
// ---- Hora do Rush ----
{"min":29,"cars":[[1,2,0,2],[0,2,3,2],[0,3,4,2],[1,3,3,3],[0,0,3,3],[1,0,1,3],[0,3,1,2],[0,4,0,3],[0,5,0,2],[1,5,4,2]]},
{"min":30,"cars":[[1,2,1,2],[0,3,2,2],[1,5,0,2],[0,2,4,2],[1,4,3,2],[0,4,1,3],[0,0,1,2],[1,3,1,2],[0,5,4,2],[1,1,1,2],[0,0,3,2],[0,3,0,2],[1,0,4,2]]},
{"min":32,"cars":[[1,2,0,2],[0,4,2,2],[0,4,0,2],[1,0,1,3],[1,5,0,2],[1,1,0,2],[0,2,4,2],[1,4,3,2],[0,1,3,2],[1,3,2,2]]},
{"min":33,"cars":[[1,2,1,2],[0,3,2,2],[0,1,4,2],[1,5,4,2],[0,4,2,3],[1,4,2,2],[1,5,2,2],[0,5,3,2],[0,0,3,3],[1,0,3,3],[0,5,1,2],[0,2,0,2],[1,1,0,2]]},
{"min":35,"cars":[[1,2,1,2],[0,3,4,2],[0,4,0,3],[0,2,3,2],[0,5,1,2],[1,3,3,2],[0,0,1,2],[0,0,3,2],[1,5,0,3],[1,1,2,2],[0,5,3,2],[0,1,0,2]]},
{"min":36,"cars":[[1,2,2,2],[0,2,4,2],[0,3,4,2],[1,3,1,3],[0,0,1,3],[1,0,0,3],[0,3,0,2],[0,4,1,3],[0,5,1,3],[1,5,4,2]]},
// ---- Mestre do Pátio ----
{"min":37,"cars":[[1,2,0,2],[0,3,3,2],[1,0,4,2],[0,2,1,2],[1,3,1,2],[1,4,0,3],[0,4,3,3],[0,5,2,2],[0,5,4,2],[0,0,0,2],[1,5,0,2],[1,1,3,3],[1,0,2,2]]},
{"min":38,"cars":[[1,2,0,2],[0,3,0,3],[1,0,1,2],[0,2,1,2],[0,0,4,2],[0,4,2,2],[1,4,1,3],[0,5,2,2],[0,5,4,2],[1,5,1,3],[1,3,2,2],[0,4,4,2],[1,1,4,2]]},
{"min":40,"cars":[[1,2,0,2],[1,4,2,2],[1,0,0,3],[1,1,0,3],[1,5,1,3],[0,3,1,2],[0,5,4,2],[1,0,3,2],[0,2,2,2],[1,3,3,2],[0,4,4,2],[0,0,4,2],[0,5,1,2]]},
{"min":41,"cars":[[1,2,1,2],[0,4,2,2],[1,3,0,2],[0,2,0,2],[0,5,1,3],[1,4,3,2],[1,5,3,3],[0,1,4,2],[0,3,2,2],[1,0,3,3],[0,0,4,2],[0,2,3,2]]},
{"min":43,"cars":[[1,2,0,2],[1,3,2,2],[1,0,2,3],[1,5,3,2],[0,4,2,3],[0,5,3,3],[0,2,1,2],[1,1,4,2],[0,3,1,2],[1,4,2,2],[0,0,0,2],[0,1,3,2],[1,5,1,2]]},
{"min":45,"cars":[[1,2,0,2],[0,3,2,2],[0,0,0,2],[1,3,0,2],[0,5,1,3],[1,1,1,3],[1,4,4,2],[1,0,1,3],[0,3,4,2],[0,2,3,2],[0,4,2,2],[1,5,1,2]]}
];
// Os "mundos" agrupam as fases de 6 em 6: o nome, a cor de destaque e uma dica que aparece na 1ª fase de cada um.
const MUNDOS=[
{nome:"Aquecimento",cor:"#ffc928",dica:"Aquecimento: descubra quem bloqueia o carro vermelho e tire do caminho."},
{nome:"Garagem",cor:"#4cc38a",dica:"Garagem: agora o pátio está mais cheio. Pense 2 jogadas à frente."},
{nome:"Centro",cor:"#4aa3ff",dica:"Centro: às vezes você precisa afastar um carro agora para liberar outro depois."},
{nome:"Hora do Rush",cor:"#ff8a3d",dica:"Hora do Rush: engarrafamento pesado! Cuidado para não prender seus próprios carros."},
{nome:"Mestre do Pátio",cor:"#ff5d73",dica:"Mestre do Pátio: as fases mais difíceis. Use Desfazer sem medo para testar ideias."}
];
const POR_MUNDO=6;
// TROQUE AQUI o prêmio mostrado dentro da caixinha
const PREMIO="Troféu Mestre da Lógica";
const DETALHE="Mostre esta tela ao organizador.";
// Número da fase em que a caixinha de prêmio aparece (padrão: a última fase).
const PREMIO_NA_FASE=FASES.length;
// Coloque true para deixar todas as fases liberadas (bom para testar). Também funciona abrindo o jogo com ?liberar no endereço.
const LIBERAR_TUDO=false;

const COR=["#e5332a","#2f7de1","#2fa866","#f2a71b","#8e5bd0","#17a9b5","#e8e6df","#e66fa6","#7a8a2e","#a5673f","#5566c9","#f06d2f","#9aa4b2","#2a9d8f","#c77dff","#b5179e"];
// carro visto de cima, desenhado na horizontal; len = casas ocupadas
function carro(i,h,len){
  const W=len*100,c=COR[i%COR.length];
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
const $=id=>document.getElementById(id),board=$("board"),main=document.querySelector("main");
let fase=0,cars,pos,els=[],hist=[],fim,ini,relogio,dicas=0,espera,anim,parts=[];

/* ---------- progresso salvo (localStorage) ---------- */
const CHAVE="saida-livre-v2";
let salvo={feitas:{},som:true};
try{const s=JSON.parse(localStorage.getItem(CHAVE));if(s&&typeof s==="object")salvo={som:s.som!==false,feitas:s.feitas&&typeof s.feitas==="object"?s.feitas:{}}}catch(e){}
const grava=()=>{try{localStorage.setItem(CHAVE,JSON.stringify(salvo))}catch(e){}};
const LIBERA=LIBERAR_TUDO||/[?&]liberar/.test(location.search);
const liberada=n=>LIBERA||n===0||!!salvo.feitas[n-1];
const totalEstrelas=()=>Object.values(salvo.feitas).reduce((a,f)=>a+(f.e||0),0);
const feitas=()=>Object.keys(salvo.feitas).length;
const mundoDe=n=>Math.min(MUNDOS.length-1,Math.floor(n/POR_MUNDO));
const TITULOS=["Iniciante","Aprendiz","Manobrista","Motorista","Piloto","Mestre do Pátio"];
const titulo=()=>{const f=feitas();return f>=FASES.length?TITULOS[5]:TITULOS[Math.min(4,Math.floor(f/(FASES.length/5)))]};

/* ---------- estrelas ---------- */
const par3=min=>Math.ceil(min*1.3)+1, par2=min=>Math.ceil(min*1.9)+2;
const estrelasDe=(n,min,comDica)=>Math.min(n<=par3(min)?3:n<=par2(min)?2:1,comDica?2:3);
const fmt=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
const seg=()=>ini?Math.floor((Date.now()-ini)/1000):0;

/* ---------- sons (WebAudio, sem arquivos) ---------- */
let AC;
function tom(f,d=.12,tipo="sine",v=.07,at=0){
  if(!salvo.som)return;
  try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();
    const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+at;o.type=tipo;o.frequency.value=f;
    g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(AC.destination);o.start(s);o.stop(s+d+.02)}catch(e){}
}
const vibra=ms=>{try{if(salvo.som&&navigator.vibrate)navigator.vibrate(ms)}catch(e){}};

/* ---------- regras ---------- */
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
function tempo(){$("t").textContent=fmt(seg())}
const ghost=document.createElement("div");ghost.className="ghost";board.appendChild(ghost);
function mostraGhost(i,p){
  const [h,f,,len]=cars[i],x=h?p:f,y=h?f:p;
  Object.assign(ghost.style,{left:x*100/6+"%",top:y*100/6+"%",width:(h?len:1)*100/6+"%",height:(h?1:len)*100/6+"%"});ghost.classList.add("on");
}
const somGhost=()=>ghost.classList.remove("on");

function mover(i,p){
  if(fim||p===pos[i])return desenha();
  if(!ini){ini=Date.now();relogio=setInterval(tempo,500)}
  const d=Math.abs(p-pos[i]);
  hist.push([...pos]);pos[i]=p;$("msg").textContent="";somGhost();desenha();
  tom(300+Math.min(d,4)*60,.09,"triangle");vibra(8);
  if(i===0&&p===4)vence();
}
function atualizaTotal(){
  $("total").textContent="★ "+totalEstrelas()+"/"+FASES.length*3;
}
function atualizaNav(){
  $("ant").disabled=fase===0;
  $("prox").disabled=fase===FASES.length-1||!liberada(fase+1);
}
function vence(){
  fim=true;clearInterval(relogio);const s=seg();tempo();desenha();
  const e=els[0];e.classList.add("out");e.style.left="110%";
  const min=FASES[fase].min,n=hist.length,est=estrelasDe(n,min,dicas>0),ant=salvo.feitas[fase];
  salvo.feitas[fase]={e:Math.max(est,ant?ant.e:0),m:ant?Math.min(ant.m,n):n,t:ant?Math.min(ant.t,s):s};
  grava();atualizaTotal();atualizaNav();
  [523,659,784,1047].slice(0,est+1).forEach((f,k)=>tom(f,.25,"triangle",.08,.3+k*.13));vibra([30,40,60]);
  espera=setTimeout(()=>{if(fase+1===PREMIO_NA_FASE)festa();else mostraVitoria(est,n,s,ant)},900);
}
function mostraVitoria(est,n,s,ant){
  const min=FASES[fase].min,perfeito=n<=min&&!dicas,ultima=fase===FASES.length-1;
  $("vtitulo").textContent=perfeito?"Solução perfeita!":est===3?"Excelente!":est===2?"Muito bem!":"Fase concluída!";
  [...$("estrelas").children].forEach((e,k)=>e.classList.toggle("on",k<est));
  $("vtexto").textContent=`${n} movimentos em ${fmt(s)}`;
  const ex=[];
  if(ant&&n<ant.m)ex.push("Novo recorde pessoal!");
  if(n>par3(min))ex.push(`Para 3 estrelas: até ${par3(min)} movimentos (o mínimo é ${min}).`);
  else if(dicas)ex.push("Com dica, o máximo é 2 estrelas. Tente sem dicas para ganhar a 3ª!");
  else if(!perfeito)ex.push(`Dá para fazer em ${min}. Consegue?`);
  if(ultima)ex.push("Você chegou ao fim de todas as fases! Tente melhorar suas estrelas.");
  else if((fase+1)%POR_MUNDO===0)ex.push(`Mundo "${MUNDOS[mundoDe(fase)].nome}" concluído! Próximo: ${MUNDOS[mundoDe(fase+1)].nome}.`);
  $("vextra").textContent=ex.join(" ");
  $("vprox").hidden=ultima;
  $("vitoria").hidden=false;(ultima?$("vrep"):$("vprox")).focus({preventScroll:true});
}
function festa(){
  $("resumo").textContent=`Você completou a fase ${fase+1} em ${hist.length} movimentos e ${$("t").textContent}. Estrelas: ${totalEstrelas()} de ${FASES.length*3}.`;
  $("festa").classList.remove("aberta");$("premio").hidden=true;$("toque").hidden=false;$("caixa").disabled=false;
  $("festa").hidden=false;main.inert=true;$("caixa").focus();solta_fogos();
}
function fecha(){clearTimeout(espera);cancelAnimationFrame(anim);parts=[];$("festa").hidden=true;main.inert=false}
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

/* ---------- mapa de fases ---------- */
function montaMapa(){
  const m=$("mundos");m.innerHTML="";$("mapamsg").textContent="";
  $("rank").textContent=`Título: ${titulo()} · ${feitas()}/${FASES.length} fases · ★ ${totalEstrelas()}/${FASES.length*3}`;
  MUNDOS.forEach((w,wi)=>{
    const de=wi*POR_MUNDO,ate=Math.min(FASES.length,de+POR_MUNDO);if(de>=FASES.length)return;
    let ok=0;for(let n=de;n<ate;n++)if(salvo.feitas[n])ok++;
    const s=document.createElement("section");s.className="mundo";s.style.setProperty("--acc",w.cor);
    const h=document.createElement("h3");h.textContent=w.nome;const sm=document.createElement("small");sm.textContent=ok+"/"+(ate-de);h.appendChild(sm);s.appendChild(h);
    const g=document.createElement("div");g.className="grade";
    for(let n=de;n<ate;n++){
      const b=document.createElement("button"),f=salvo.feitas[n],lib=liberada(n);
      b.className="lv"+(lib?"":" trava");
      b.setAttribute("aria-label","Fase "+(n+1)+(f?", "+f.e+" de 3 estrelas":lib?", disponível":", bloqueada"));
      if(n===fase)b.setAttribute("aria-current","true");
      const nb=document.createElement("b");nb.textContent=n+1;const sp=document.createElement("span");
      sp.textContent=lib?(f?"★".repeat(f.e)+"☆".repeat(3-f.e):"·"):"🔒";
      b.append(nb,sp);
      b.onclick=()=>lib?carrega(n):($("mapamsg").textContent=`Conclua a fase ${n} para liberar a fase ${n+1}.`);
      g.appendChild(b);
    }
    s.appendChild(g);m.appendChild(s);
  });
}
function abreMapa(){montaMapa();$("mapa").hidden=false;main.inert=true;const c=document.querySelector('.lv[aria-current="true"]');(c||$("fechamapa")).focus()}
function fechaMapa(){if($("mapa").hidden)return;$("mapa").hidden=true;if($("festa").hidden)main.inert=false}

/* ---------- carregar fase ---------- */
function carrega(n){
  fecha();$("mapa").hidden=true;$("vitoria").hidden=true;somGhost();
  fase=n;cars=FASES[n].cars;pos=cars.map(c=>c[2]);hist=[];fim=false;dicas=0;ini=0;clearInterval(relogio);tempo();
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
  const mi=mundoDe(n),F=FASES[n],rec=salvo.feitas[n];
  document.documentElement.style.setProperty("--acc",MUNDOS[mi].cor);
  $("min").textContent=F.min;$("par").textContent=par3(F.min);
  $("fnome").textContent="Fase "+(n+1)+" de "+FASES.length;$("fmundo").textContent=MUNDOS[mi].nome;
  $("msg").textContent=n%POR_MUNDO===0&&!rec?(n?MUNDOS[mi].dica:"Comece aqui: quem está na frente do carro vermelho?")
    :rec?`Seu melhor: ${rec.m} movimentos em ${fmt(rec.t)} · ${"★".repeat(rec.e)}${"☆".repeat(3-rec.e)}`:"";
  atualizaNav();atualizaTotal();desenha();
}

/* ---------- dica (busca em largura) ---------- */
function resolve(){ // devolve [carro, casa, movimentos que faltam] do 1º passo do caminho mais curto
  const n=cars.length,H=cars.map(c=>c[0]),Fx=cars.map(c=>c[1]),L=cars.map(c=>c[3]);
  const fila=[pos.slice()],prim=[null],dep=[0],vistos=new Set([pos.join("")]),g=new Uint8Array(36);
  for(let q=0;q<fila.length;q++){
    const s=fila[q],primeiro=prim[q];g.fill(0);
    for(let i=0;i<n;i++)for(let k=0;k<L[i];k++)g[H[i]?Fx[i]*6+s[i]+k:(s[i]+k)*6+Fx[i]]=1;
    for(let i=0;i<n;i++){
      const cel=x=>H[i]?Fx[i]*6+x:x*6+Fx[i];
      let a=s[i],b=s[i];while(a>0&&!g[cel(a-1)])a--;while(b+L[i]<6&&!g[cel(b+L[i])])b++;
      for(let p=a;p<=b;p++){
        if(p===s[i])continue;
        const m=primeiro||[i,p];if(i===0&&p===4)return [m[0],m[1],dep[q]+1];
        const t=s.slice();t[i]=p;const k=t.join("");if(vistos.has(k))continue;vistos.add(k);
        fila.push(t);prim.push(m);dep.push(dep[q]+1);
      }
    }
  }
}

/* ---------- botões ---------- */
FASES.forEach((f,j)=>{if(f.cars[0][0]!==1||f.cars[0][1]!==2)console.warn("Fase "+(j+1)+": o carro vermelho deve ser horizontal na linha 2")});
$("undo").onclick=()=>{if(hist.length&&!fim){pos=hist.pop();somGhost();tom(200,.08,"sine",.06);desenha()}};
$("reset").onclick=()=>carrega(fase);
$("ant").onclick=()=>{if(fase>0)carrega(fase-1)};
$("prox").onclick=()=>{if(fase<FASES.length-1&&liberada(fase+1))carrega(fase+1)};
$("abremapa").onclick=abreMapa;$("fechamapa").onclick=()=>{fechaMapa();$("abremapa").focus()};
$("vprox").onclick=()=>carrega(Math.min(fase+1,FASES.length-1));
$("vrep").onclick=()=>carrega(fase);
$("vmapa").onclick=abreMapa;
$("hint").onclick=()=>{
  if(fim)return;const m=resolve();if(!m)return;dicas++;
  const [i,p,falta]=m,h=cars[i][0],d=p-pos[i];
  els[i].classList.remove("hint");void els[i].offsetWidth;els[i].classList.add("hint");mostraGhost(i,p);
  $("msg").textContent=`Dica: mova o carro que está piscando ${Math.abs(d)} casa(s) para ${h?(d>0?"a direita":"a esquerda"):(d>0?"baixo":"cima")}, até o contorno tracejado. No melhor caminho faltam ${falta} movimento(s).`;
  tom(660,.1,"sine",.06);
};
$("som").onclick=()=>{salvo.som=!salvo.som;grava();pintaSom();tom(660,.1,"sine",.06)};
function pintaSom(){const b=$("som");b.textContent=salvo.som?"🔊":"🔇";b.setAttribute("aria-pressed",salvo.som);b.setAttribute("aria-label",salvo.som?"Som ligado":"Som desligado")}
$("caixa").onclick=()=>{
  $("festa").classList.add("aberta");$("caixa").disabled=true;$("toque").hidden=true;
  $("nomepremio").textContent=PREMIO;$("detalhe").textContent=DETALHE;$("premio").hidden=false;$("fechar").focus();solta_fogos();
  [523,659,784,1047,1319].forEach((f,k)=>tom(f,.3,"triangle",.08,k*.12));
};
$("fechar").onclick=()=>{fecha();abreMapa()};
addEventListener("keydown",e=>{
  if(e.key==="Escape"&&!$("mapa").hidden){fechaMapa();$("abremapa").focus()}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"&&$("festa").hidden&&$("mapa").hidden){e.preventDefault();$("undo").click()}
});
pintaSom();
// continua de onde parou: 1ª fase ainda não concluída
let inicio=0;while(inicio<FASES.length-1&&salvo.feitas[inicio]&&liberada(inicio+1))inicio++;
carrega(inicio);
