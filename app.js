const projectImage=(p,file)=>'assets/'+p.folder+'/'+file+(file.includes('.')?'':'.webp');
const $=s=>document.querySelector(s),v=$('video'),c=$('#portrait'),rail=$('#rail'),dialog=$('dialog'),nav=$('nav'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
let fr=false,pos=0,drag=false,down,offset,seen=false;
function seek(){if(!reduced&&v.readyState>=2&&!v.seeking&&Math.abs(v.currentTime-pos*(v.duration-.06))>.035)v.currentTime=pos*(v.duration-.06)}
v.onseeked=seek;v.onloadeddata=seek;
const show=$('#show'),mirror=$('#portrait svg'),player=v.cloneNode(true);
player.removeAttribute('src');player.preload='none';show.append(player);
function sync(){if(pos>.32&&!player.hasAttribute('src'))player.src=v.src;if(player.readyState>=2&&!player.seeking&&Math.abs(player.currentTime-pos*(player.duration-.06))>.05)player.currentTime=pos*(player.duration-.06)}
player.onloadeddata=player.onseeked=sync;
function scrollFilm(){
pos=Math.min(1,Math.max(0,(scrollY-$("#film").offsetTop)/($('#film').offsetHeight-$('#stage').offsetHeight)));
if(!reduced&&!v.dataset.started&&scrollY+innerHeight*1.25>=$('#film').offsetTop){
 v.dataset.started='1';v.preload='auto';v.load()
}
let t=reduced?0:pos;
let z=Math.min(1,t/.68),fade=Math.max(0,Math.min(1,(t-.4)/.24));
c.style.transform='translateY('+z*6+'vh) scale('+Math.pow(5,z*z)+')';
mirror.style.opacity=.58+.42*z;
show.style.opacity=fade;show.style.transform='scale('+(1.26-.26*t)+')';if(!reduced)sync();
$('#letters').style.transform='scale('+(1+t)+') rotate('+t*9+'deg)';
for(let e of document.querySelectorAll('aside,.hint')){e.style.opacity=Math.max(0,1-t*3);e.style.pointerEvents=t>.35?'none':''}
$('#reveal').style.opacity=Math.min(1,Math.max(0,t*5-4.2));$('header').classList.toggle('dark',scrollY<$('#film').offsetTop-35||pos>.41||!nav.hidden);seek()}
onscroll=scrollFilm;onresize=scrollFilm;scrollFilm();
const tr=(en,f)=>fr?f:en,certs=['Full-Stack Development 101','Introduction to MERN Stack','GitHub Basics','SEO, Data & IA','Orange Digital Center AI Week','WordPress & IA'];
function stats(t){$('#stats').innerHTML=[tr('Projects','Projets'),tr('Certificates','Certificats'),tr('Languages','Langues')].map((s,i)=>'<div><b>0'+Math.round(t*([projects.length,certs.length,3][i]))+'</b>'+s+'</div>').join('')}
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){seen=true;o.disconnect();let start=performance.now();function tick(n){let t=reduced?1:Math.min(1,(n-start)/950);stats(t);if(t<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}}).observe($('#stats'))
function render(){
document.documentElement.lang=fr?'fr':'en';$('#lang').textContent=fr?'◎ EN':'◎ FR';
document.querySelectorAll('[data-i]').forEach(e=>e.textContent=e.dataset.i.split('|')[+fr]);
nav.innerHTML=['top','about','skills','work','cert','contact'].map((x,i)=>'<a href="#'+x+'">'+tr(['Home','About','Skills','Projects','Certificates','Contact'],['Accueil','Profil','Compétences','Projets','Certificats','Contact'])[i]+'</a>').join('');
$('#awards').innerHTML=certs.map((x,i)=>'<a target="_blank" href="credential-'+i+'.pdf"><img loading="lazy" alt="" src="credential-'+i+'.webp"><div>'+x+'<small>'+(i<3?'Simplilearn SkillUp':'Orange Digital Center')+'</small></div><span>PDF ↗</span></a>').join('');stats(+seen)}
$('#lang').onclick=()=>{fr=!fr;render()};render();
nav.onclick=$('#menu').onclick=()=>{nav.hidden=!nav.hidden;$('#menu').textContent=nav.hidden?'☰':'×';scrollFilm()};
onkeydown=e=>{if(e.key==='Escape'&&!nav.hidden)$('#menu').click()};
const desc=['Boutique Shopify de pochettes et mallettes à verrou biométrique. Une démonstration du capteur précède le choix du modèle et de sa couleur.','Bibliothèque collaborative pour découvrir des recettes, enregistrer ses favoris et partager ses créations.','Boutique YouCan adaptée au mobile, avec ingrédients, questions fréquentes et commande directe.','Menu numérique pour un snack à Casablanca avec catégories, tarifs et commande via Glovo.','Portail de l’ISTA Roches Noires présentant les formations et la vie sur le campus.','Projet académique · 2025. Cet outil analyse les mouvements dans une vidéo sportive et estime la vitesse à partir d’une taille de référence et de la fréquence des images.'];

for(let i of [0,2,1,3,4,5]){
let p=projects[i],b=document.createElement('button'),photo=x=>'<img draggable="false" loading="lazy" src="'+projectImage(p,x)+'" alt="'+p.name+'">';
b.innerHTML=photo(p.images[0])+p.name+' ↗';rail.append(b);b.onclick=()=>{if(drag)return;
$('dialog div').innerHTML='<h3>'+p.name+'</h3><p>'+tr(p.description,desc[i])+'</p><small>'+p.tech.slice(0,4).join(' · ')+'</small>'+(p.site?'<a target="_blank" href="'+p.site+'">'+tr('Visit website','Voir le site')+' ↗</a>':'<br>')+p.images.map(photo).join('');projectControls(b);window.showCase?.(i);
if(!dialog.open)dialog.showModal();
dialog.scrollTop=0}}
$('#close').onclick=()=>dialog.close();
rail.onpointerdown=e=>{drag=false;if(e.pointerType==='mouse'){down=e.clientX;offset=rail.scrollLeft}};
rail.onpointermove=e=>{if(down!=null&&e.buttons&&Math.abs(e.clientX-down)>5){drag=true;rail.setPointerCapture(e.pointerId);rail.scrollLeft=offset+down-e.clientX}};
window.onpointerup=()=>{down=null;setTimeout(()=>drag=false,80)};
for(let d of [-1,1])$(d<0?'.prev':'.next').onclick=()=>rail.scrollBy({left:d*(rail.children[1].offsetLeft-rail.children[0].offsetLeft),behavior:reduced?'instant':'smooth'})


$('#featured').onclick=e=>{e.preventDefault();drag=false;rail.firstElementChild.click()}

const projectBar=document.createElement('section');
projectBar.id='projectBar';
projectBar.innerHTML='<button>←</button><output aria-live="polite"></output><button>→</button>';
dialog.prepend(projectBar);
let selected=0;
function projectControls(item){
 selected=[...rail.children].indexOf(item);
 const [back,next]=projectBar.querySelectorAll('button');
 back.setAttribute('aria-label',tr('Previous project','Projet précédent'));
 next.setAttribute('aria-label',tr('Next project','Projet suivant'));
 projectBar.querySelector('output').textContent=String(selected+1).padStart(2,'0')+' / '+String(rail.children.length).padStart(2,'0');
}
function stepProject(delta){
 drag=false;
 rail.children[(selected+delta+rail.children.length)%rail.children.length].click();
}
projectBar.firstChild.onclick=()=>stepProject(-1);
projectBar.lastChild.onclick=()=>stepProject(1);
dialog.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();stepProject(e.key==='ArrowRight'?1:-1);
 }
});
