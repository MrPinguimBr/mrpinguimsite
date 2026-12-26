// Endereço que não existe: volta para a página inicial
if(!['/','/index.html'].includes(location.pathname))location.replace('/'+location.hash);
{
  const $=i=>document.getElementById(i),P=$('player'),S=5,vs=[...document.querySelectorAll('.v')],T=vs.length*S;
  const f=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
  let t=0,on=false,cur=-1;
  const thumb=(tag,c,i)=>{const art=' '+(vs[i].dataset.art||'');const e=document.createElement(tag);e.className='th';e.style.setProperty('--c',c);e.innerHTML='<div class="cd'+art+'"></div><u>'+f(i*S)+'</u>';return e};
  const draw=()=>{
    const i=Math.min(vs.length-1,Math.floor(t/S));
    if(i!==cur){cur=i;const v=vs[i];$('t1').textContent=v.querySelector('h3').textContent;$('t2').textContent=v.closest('#construcao')?'Em construção':v.querySelector('small b')?'Pausado':'No ar';$('tela').style.setProperty('--c',v.dataset.c);$('tela').querySelector('.cd').className='cd '+(v.dataset.art||'');
      [...$('fila').querySelectorAll('.s')].forEach((b,n)=>{if(n===i){b.setAttribute('aria-current','true');const l=$('fila'),r=b.parentNode;if(r.offsetTop<l.scrollTop||r.offsetTop+r.offsetHeight>l.scrollTop+l.clientHeight)l.scrollTop=r.offsetTop}else b.removeAttribute('aria-current')})}
    $('seek').value=t;$('tempo').textContent=f(t)+' / '+f(T);P.classList.toggle('on',on)};
  const toggle=()=>{if(!on&&t>=T)t=0;on=!on;draw()};
  const video=()=>{on=false;draw();cur=-1;$('fila').querySelector('[aria-current]')?.removeAttribute('aria-current');P.classList.add('video');bv.setAttribute('aria-current','true')};
  const go=i=>{P.classList.remove('video');$('vid').querySelector('iframe')?.remove();$('vid').classList.remove('toca');bv.removeAttribute('aria-current');t=i*S;on=true;draw()};
  const bv=document.createElement('button'),lv=document.createElement('li');
  bv.innerHTML='<span class="th"><img src="video-capa.jpg" alt="" style="width:100%;height:100%;object-fit:cover"></span>Meu Primeiro Vídeo';bv.onclick=video;lv.append(bv);$('fila').append(lv);
  // Em hospedagem própria o vídeo toca aqui; dentro do Claude o embed é bloqueado e o link abre o YouTube
  const tocar=(e,id,nome)=>{const a=e.currentTarget;if(window.top!==window||!location.protocol.startsWith('http')||a.classList.contains('toca'))return;e.preventDefault();const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title=nome;a.classList.add('toca');a.append(f)};
  $('vid').onclick=e=>tocar(e,'y5v2deZSYLI','Meu Primeiro Vídeo');
  // Cenário: no topo só céu e montanhas; ao rolar, vila e iglus sobem até montar a cena inteira
  const cam=[...document.querySelectorAll('.cena img')],semMov=matchMedia('(prefers-reduced-motion:reduce)');let marcado=false;
  const cena=()=>{marcado=false;const M=document.documentElement.scrollHeight-innerHeight,p=semMov.matches||M<40?1:Math.min(1,Math.max(0,scrollY/M));
    const topo=Math.max(0,document.querySelector('header').offsetHeight-scrollY);cam.forEach(i=>i.style.transform='translate3d(0,'+(topo+(1-p)*i.dataset.k*innerHeight).toFixed(1)+'px,0)')};
  const pede=()=>{if(!marcado){marcado=true;requestAnimationFrame(cena)}};
  addEventListener('scroll',pede,{passive:true});addEventListener('resize',pede);new ResizeObserver(pede).observe(document.body);cena();
  // Aba Vídeos
  const vi=[...document.querySelectorAll('.vi')];let atual;
  const escolhe=x=>{const d=x.dataset,u='https://www.youtube.com/watch?v='+d.id;atual=d;vi.forEach(y=>y.classList.toggle('agora',y===x));
    $('av').querySelector('iframe')?.remove();$('av').classList.remove('toca');$('av').href=$('ayt').href=$('aurl').value=u;$('av').setAttribute('aria-label','Assistir '+d.t+' no YouTube');
    $('ac').src='v-'+d.id+'.jpg';$('at').textContent=d.t;$('aa').textContent=d.add;$('ad1').hidden=!d.add;$('ad1').style.display=d.add?'':'none';$('adu').textContent=d.dur;$('avi').textContent=d.vis};
  vi.forEach(x=>x.querySelector('.mini').onclick=()=>{escolhe(x);if($('main').dataset.v==='busca'){$('busca').value='';busca();location.hash==='#videos'?rota():location.hash='videos'}$('videos').scrollIntoView()});
  $('av').onclick=e=>tocar(e,atual.id,atual.t);
  $('aurl').onfocus=e=>e.target.select();
  $('acop').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText($('aurl').value);b.textContent='Copiado'}catch{$('aurl').select();b.textContent='Selecionado'}setTimeout(()=>b.textContent='Copiar',1500)};
  document.querySelectorAll('.ordem button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;document.querySelectorAll('.ordem button').forEach(c=>c.setAttribute('aria-pressed',c===b));$('tv').append(...[...vi].sort((x,y)=>k==='o'?x.dataset.o-y.dataset.o:y.dataset[k]-x.dataset[k]))});
  escolhe(vi[0]);
  vs.forEach((v,i)=>{
    const h=v.querySelector('h3').textContent,a=thumb('button',v.dataset.c,i);a.setAttribute('aria-label','Ver '+h+' no player');a.onclick=()=>{const ver=()=>{go(i);P.scrollIntoView({block:'center'})};if($('main').dataset.v==='inicio')return ver();$('busca').value='';busca();if(Object.hasOwn(TELAS,location.hash.slice(1))){addEventListener('hashchange',()=>setTimeout(ver),{once:true});location.hash='inicio'}else ver()};if(!v.closest('#jogos'))v.prepend(a);
    const li=document.createElement('li'),b=document.createElement('button');b.className='s';b.append(thumb('span',v.dataset.c,i),h);b.onclick=()=>go(i);li.append(b);$('fila').append(li)});
  $('seek').max=T;$('seek').oninput=e=>{t=+e.target.value;draw()};
  $('tela').onclick=$('pp').onclick=toggle;
  let last=performance.now();setInterval(()=>{const n=performance.now();if(on){t=Math.min(T,t+(n-last)/1000);if(t>=T)on=false;draw()}last=n},100);
  const n=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  // Anúncios: trocam sozinhos a cada 20 s e param com o mouse em cima
  const cartazes=[...document.querySelectorAll('.cartaz')],mural=$('mural');let na=Math.floor(Math.random()*cartazes.length);
  const mostraCartaz=()=>cartazes.forEach((a,i)=>a.classList.toggle('vai',i===na));
  const proxCartaz=()=>{na=(na+1)%cartazes.length;mostraCartaz()};
  mostraCartaz();
  // Clicar passa para o próximo; o do Yorgut também abre o orkut.pw
  mural.onclick=e=>{const a=e.target.closest('.cartaz');if(!a)return;const teclado=a.matches(':focus-visible');proxCartaz();if(teclado)cartazes[na].focus()};
  setInterval(()=>{if(!document.hidden&&!mural.matches(':hover,:focus-within'))proxCartaz()},20000);
  // Banners do Project Club: trocam a cada visita à página e a cada clique
  let nb=0;try{const x=+localStorage.getItem('banner');if(Number.isInteger(x)&&x>0&&x<5)nb=x}catch{}
  const trocaBanner=()=>{nb=nb%4+1;$('bani').src='pc-'+nb+'.jpg';new Image().src='pc-'+(nb%4+1)+'.jpg';try{localStorage.setItem('banner',nb)}catch{}};
  $('ban').onclick=trocaBanner;
  $('temab').onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const x of $('temab').children)x.setAttribute('aria-pressed',x===b);$('temai').src='tema-'+b.dataset.t+'.webp';$('temai').alt='Perfil de exemplo no tema '+b.textContent};
  const TELAS={videos:'Vídeos',jogos:'Jogos',projetos:'Projetos',construcao:'Em obras',comunidade:'Comunidade'};
  if(location.hash==='#'+'discord')history.replaceState(null,'','#comunidade'); // link antigo
  const rota=()=>{const h=location.hash.slice(1),v=Object.hasOwn(TELAS,h)?h:'inicio';$('main').dataset.v=v;document.title=(TELAS[v]?TELAS[v]+' - ':'')+'Project Club';
    document.querySelectorAll('.tabs a').forEach(a=>{const y=a.hash==='#'+v;y?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
    if(v!=='inicio'&&on)toggle();medir()};
  let antes='';const ir=()=>{rota();const v=$('main').dataset.v;if(v==='comunidade'&&antes!==v)trocaBanner();antes=v;scrollTo(0,0)};
  addEventListener('hashchange',ir);
  // Link direto (/#comunidade): o navegador rola até a seção ao carregar; volta para o topo
  if(location.hash)addEventListener('load',()=>{scrollTo(0,0);requestAnimationFrame(()=>setTimeout(()=>scrollTo(0,0)))});
  document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){$('busca').value='';busca();setTimeout(ir)}});
  const busca=()=>{const q=n($('busca').value.trim());if(q){$('main').dataset.v='busca';medir()}else rota();let k=0;[...vs,...vi].forEach(v=>{const y=n(v.textContent).includes(q);v.hidden=!y;k+=y});for(const s of['videos','jogos','projetos','construcao'])$(s).hidden=!$(s).querySelector(':is(.v,.vi):not([hidden])');$('nada').hidden=k>0};
  $('busca').oninput=busca;$('f').onsubmit=e=>{e.preventDefault();busca();['videos','jogos','projetos','construcao','nada'].map($).find(e=>!e.hidden).scrollIntoView()};
  // Discos 3D: parados com a estampa em pé; com o mouse em cima rodam em torno do próprio centro, dá para arrastar e inclinar
  const discos=[...document.querySelectorAll('.palco')].map((p,i)=>{
    const c=p.querySelector('.giro'),o={rx:34,ry:-24,rz:0,v:0,on:false};
    let d=null;
    o.passo=dt=>{if(!d){const k=Math.min(1,dt*2.5);o.rx+=(34-o.rx)*k;o.ry+=(-24-o.ry)*k}
      if(o.on)o.v+=(40-o.v)*Math.min(1,dt*3);else o.v+=(-14*o.rz-7.5*o.v)*dt; // mola: volta a estampa para o topo
      o.rz+=o.v*dt;if(o.rz>180)o.rz-=360;if(o.rz<-180)o.rz+=360;
      c.style.setProperty('--rx',o.rx.toFixed(2)+'deg');c.style.setProperty('--ry',o.ry.toFixed(2)+'deg');c.style.setProperty('--rz',o.rz.toFixed(2)+'deg');c.style.setProperty('--g',(25+o.ry-o.rz).toFixed(1)+'deg')};
    // Mouse em cima do disco (não do fundo) faz girar; no toque, um toque liga e desliga
    const sobre=e=>{const b=p.getBoundingClientRect();return Math.hypot(e.clientX-b.left-b.width/2,e.clientY-b.top-b.height/2+13)<138};
    let ini=null;
    p.onpointerleave=e=>{if(e.pointerType!=='touch'&&!d)o.on=false};
    p.onfocus=()=>{if(p.matches(':focus-visible'))o.on=true};p.onblur=()=>o.on=false;
    p.onpointerdown=e=>{if(e.button)return;ini={x:e.clientX,y:e.clientY};d={x:e.clientX,y:e.clientY};p.setPointerCapture(e.pointerId);p.classList.add('pega')};
    p.onpointermove=e=>{if(e.pointerType!=='touch')o.on=!!d||sobre(e);if(!d)return;o.ry=Math.max(-215,Math.min(215,o.ry+(e.clientX-d.x)*.7));o.rx=Math.max(-75,Math.min(75,o.rx-(e.clientY-d.y)*.6));d={x:e.clientX,y:e.clientY}};
    p.onpointerup=p.onpointercancel=e=>{if(e.pointerType==='touch'){if(e.type==='pointerup'&&Math.hypot(e.clientX-ini.x,e.clientY-ini.y)<8)o.on=!o.on&&sobre(e)}else o.on=sobre(e);d=null;p.classList.remove('pega')};
    p.onkeydown=e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(!k)return;e.preventDefault();o.v+=k*120};
    return o});
  let ant=0,anda=false;const tem3d=()=>['jogos','busca'].includes($('main').dataset.v);
  const quadro=n=>{if(!tem3d()){anda=false;return}const dt=Math.min(.05,(n-ant)/1000);ant=n;discos.forEach(o=>o.passo(dt));requestAnimationFrame(quadro)};
  const medir=()=>{if(!anda&&tem3d()){anda=true;ant=performance.now();requestAnimationFrame(quadro)}};
  video();ir();
}
