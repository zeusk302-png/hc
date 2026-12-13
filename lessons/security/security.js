'use strict';
const embed=document.documentElement.classList.contains('embed');
const connected=embed && parent!==window;
const send=data=>{ if(connected)parent.postMessage(data,location.origin==='null'?'*':location.origin) };
const picture=key=>'images/'+key+'.webp';
const $=s=>document.querySelector(s), scene=$('.scene'),nav=$('.navline'),dialog=$('dialog');
let index=0;
const motion=matchMedia('(prefers-reduced-motion:reduce)');
const overview=$('#overview');
if (embed) $('.pager').append($('.map-open'),$('.refs'));
$('.map-open').onclick=()=>{
 overview.showModal();overview.scrollTop=0;
};
$('.exitmap').onclick=()=>overview.close();
overview.onclick=e=>{const b=e.target.closest('[data-jump]');if (b) {
 const i=Number(b.dataset.jump);
 overview.close();
 go(i);
 send({type:'hc-jump',step:i+1});
}};
const safeIndex=v=>Math.max(0,Math.min(slides.length-1,v));
nav.innerHTML=slides.map((s,i)=>'<button data-index="'+i+'">'+s.tab+'</button>').join('');
function renderScene(){
 const s=slides[index];
 $('.replay').hidden=!s.flows.length||!scene.classList.contains('ready')||motion.matches;
 if(scene.classList.contains('ready'))window.drawStage(s);
}
function go(i){
 index=safeIndex(i);const s=slides[index];
 if(location.hash!=='#'+(index+1))history.replaceState(null,'','#'+(index+1));
 nav.querySelectorAll('button').forEach((b,i)=>i===index?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
 $('main').className=(s.local?'local':'')+(s.conditional?' conditional':'');
 $('h1').textContent=s.title;$('.intro p').textContent=s.lead;
 $('.static').innerHTML=s.nodes.map(([key])=>'<img alt="" src="'+picture(key)+'">').join('');
 document.querySelectorAll('.route').forEach((el,i)=>{
    const which=s.flows.findIndex(f=>Math.min(...f)===i);
    el.dataset.dir=which===-1?'0':Math.sign(s.flows[which][1]-s.flows[which][0]);
    el.dataset.step=which!==-1&&!s.conditional?(which+1)+'  ':'';
    el.textContent=s.links[i];el.setAttribute('aria-label',s.links[i]+(which===-1?'':el.dataset.dir==='1'?' · 오른쪽으로':' · 왼쪽으로'));
 });
 $('.explain').innerHTML=s.nodes.map(([key,n,t],i)=>'<section><h2 data-n="'+['왼쪽','가운데','오른쪽'][i]+'">'+n+'</h2><p>'+t+'</p></section>').join('');
 $('.hint b').textContent=s.tag;$('.hint p').textContent=s.note;$('.detail p').textContent=s.extra;
 $('.detail ul').innerHTML=s.sources.map(k=>'<li><a target="_blank" rel="noopener noreferrer" href="'+sources[k][1]+'">'+sources[k][0]+'<span>↗</span></a></li>').join('');
 $('.count').innerHTML='<b>0'+(index+1)+'</b> / 08';$('progress').value=index+1;
 $('.prev').disabled=index===0;$('.next').innerHTML=(index===slides.length-1?'처음으로':'다음')+'<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>';
 renderScene();
 if(scrollY>0)scrollTo(0,0);
}
nav.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(+b.dataset.index)});
$('.prev').onclick=()=>go(index-1);$('.next').onclick=()=>go((index+1)%slides.length);
$('.replay').onclick=()=>window.drawStage?.(slides[index]);
$('.refs').onclick=()=>dialog.showModal();$('#close').onclick=()=>dialog.close();
$('.full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('.full').hidden=true}};
if(!document.fullscreenEnabled)$('.full').remove();

document.addEventListener('keydown',e=>{
 if(overview.open||dialog.open||e.metaKey||e.altKey||e.ctrlKey)return;
 const dest={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:slides.length-1,PageUp:index-1,PageDown:index+1};
 if (connected && (Object.hasOwn(dest,e.key)||e.key==='Escape')){
   e.preventDefault();
   send({type:'hc-key',key:e.key});
 } else if(Object.hasOwn(dest,e.key)){
   e.preventDefault();
   go(dest[e.key]);
 }
});
function readHash(){
 const hash=location.hash.slice(1);
 if(overview.open)overview.close();
 if(dialog.open)dialog.close();
 go(/^[1-8]$/.test(hash)?Number(hash)-1:0);
 if(hash==='map')$('.map-open').click();
}
if(connected){
 window.addEventListener('message',({origin,source,data})=>{
   if(origin!==location.origin||source!==parent||data?.type!=='hc-step')return;
   const {step}=data;
   if(!Number.isInteger(step)||step<1||step>slides.length)return;
   if(overview.open)overview.close();
   if(dialog.open)dialog.close();
   go(step-1);
 });
}
motion.addEventListener('change',renderScene);
window.addEventListener('hashchange',readHash);
readHash();
