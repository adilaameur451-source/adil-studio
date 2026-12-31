const $=s=>document.querySelector(s),v=$('video'),c=$('canvas'),ctx=c.getContext('2d',{willReadFrequently:true}),pic=new Image(),rail=$('#rail'),dialog=$('dialog'),nav=$('nav'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
let fr=false,pos=0,drag=false,down,offset,seen=false;
function paint(m){
let w=c.width=1000,h=c.height=1150,k=h/(m.videoHeight||m.height);
ctx.drawImage(m,(w-(m.videoWidth||m.width)*k)/2,0,(m.videoWidth||m.width)*k,h);
let data;try{data=ctx.getImageData(0,0,w,h)}catch{return}
let a=data.data;
for(let y=0;y<h;y++)for(let dir of [1,-1]){
for(let x=dir==1?0:w-1;x>=0&&x<w;x+=dir){
let i=(y*w+x)*4,b=Math.max(a[i],a[i+1],a[i+2]);if(b>24 || (y>h*.72 && Math.abs(x-w/2)<Math.min(435,210+(y-h*.72)*1.55)))break;a[i+3]=Math.min(255,Math.max(0,(b-5)*18))
}}
ctx.putImageData(data,0,0)
}
pic.onload=()=>{if(v.readyState<2)paint(pic)};pic.src='portrait.webp';
function seek(){if(!reduced&&v.readyState>=2&&!v.seeking&&Math.abs(v.currentTime-pos*(v.duration-.06))>.035)v.currentTime=pos*(v.duration-.06)}
v.onseeked=()=>{paint(v);seek()};v.onloadeddata=()=>{paint(v);seek()};if(v.readyState>=2)v.onloadeddata();
function scrollFilm(){
pos=Math.min(1,Math.max(0,scrollY/($('#film').offsetHeight-$('#stage').offsetHeight)));
let t=reduced?0:pos;
c.style.transform='scale('+(1+t*.56)+') translateY('+t*10+'%)';
$('#letters').style.transform='scale('+(1+t)+') rotate('+t*9+'deg)';
for(let e of document.querySelectorAll('aside,.hint')){e.style.opacity=Math.max(0,1-t*3);e.style.pointerEvents=t>.35?'none':''}
$('#reveal').style.opacity=Math.min(1,Math.max(0,t*3-1.6));$('header').classList.toggle('dark',pos>.98||!nav.hidden);seek()}
onscroll=scrollFilm;onresize=scrollFilm;scrollFilm();
const tr=(en,f)=>fr?f:en,certs=['Full-Stack Development 101','Introduction to MERN Stack','GitHub Basics','SEO, Data & IA','Orange Digital Center AI Week','WordPress & IA'];
function stats(t){$('#stats').innerHTML=[tr('Projects','Projets'),tr('Certificates','Certificats'),tr('Languages','Langues')].map((s,i)=>'<div><b>0'+Math.round(t*(i===2?3:6))+'</b>'+s+'</div>').join('')}
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){seen=true;o.disconnect();let start=performance.now();function tick(n){let t=reduced?1:Math.min(1,(n-start)/950);stats(t);if(t<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}}).observe($('#stats'))
function render(){
document.documentElement.lang=fr?'fr':'en';$('#lang').textContent=fr?'◎ EN':'◎ FR';
document.querySelectorAll('[data-i]').forEach(e=>e.textContent=e.dataset.i.split('|')[+fr]);
nav.innerHTML=['top','about','work','cert','contact'].map((x,i)=>'<a href="#'+x+'">'+tr(['Home','About','Projects','Certificates','Contact'],['Accueil','Profil','Projets','Certificats','Contact'])[i]+'</a>').join('');
$('#awards').innerHTML=certs.map((x,i)=>'<a target="_blank" href="credential-'+i+'.pdf"><img loading="lazy" alt="" src="credential-'+i+'.webp"><div>'+x+'<small>'+(i<3?'Simplilearn SkillUp':'Orange Digital Center')+'</small></div><span>PDF ↗</span></a>').join('');stats(+seen)}
$('#lang').onclick=()=>{fr=!fr;render()};render();
nav.onclick=$('#menu').onclick=()=>{nav.hidden=!nav.hidden;$('#menu').textContent=nav.hidden?'☰':'×';scrollFilm()};
onkeydown=e=>{if(e.key==='Escape'&&!nav.hidden)$('#menu').click()};
const desc=['Boutique Shopify de pochettes et mallettes à verrou biométrique. Une démonstration du capteur précède le choix du modèle et de sa couleur.','Bibliothèque collaborative pour découvrir des recettes, enregistrer ses favoris et partager ses créations.','Boutique YouCan adaptée au mobile, avec ingrédients, questions fréquentes et commande directe.','Application d’analyse vidéo qui repère les articulations et estime la vitesse à partir de la taille de référence et de la fréquence des images.','Menu numérique pour un snack à Casablanca avec catégories, tarifs et commande via Glovo.','Portail de l’ISTA Roches Noires présentant les formations et la vie sur le campus.'];
for(let i of [3,0,1,2,4,5]){
let p=projects[i],b=document.createElement('button'),photo=x=>'<img draggable="false" loading="lazy" src="assets/'+p.folder+'/'+x+'.webp" alt="'+p.name+'">';
b.innerHTML=photo(p.images[0])+p.name+' ↗';rail.append(b);b.onclick=()=>{if(drag)return;
$('dialog div').innerHTML='<h3>'+p.name+'</h3><p>'+tr(p.description,desc[i])+'</p><small>'+p.tech.slice(0,4).join(' · ')+'</small>'+(p.site?'<a target="_blank" href="'+p.site+'">'+tr('Visit website','Voir le site')+' ↗</a>':'<br>')+p.images.map(photo).join('');dialog.showModal();dialog.scrollTop=0}}
$('#close').onclick=()=>dialog.close();
rail.onpointerdown=e=>{drag=false;if(e.pointerType==='mouse'){down=e.clientX;offset=rail.scrollLeft}};
rail.onpointermove=e=>{if(down!=null&&e.buttons&&Math.abs(e.clientX-down)>5){drag=true;rail.setPointerCapture(e.pointerId);rail.scrollLeft=offset+down-e.clientX}};
window.onpointerup=()=>{down=null;setTimeout(()=>drag=false,80)};
for(let d of [-1,1])$(d<0?'.prev':'.next').onclick=()=>rail.scrollBy({left:d*(rail.children[1].offsetLeft-rail.children[0].offsetLeft),behavior:reduced?'instant':'smooth'})

