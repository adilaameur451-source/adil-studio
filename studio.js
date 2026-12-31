(()=>{
const doc=document.documentElement,body=document.body,all=s=>[...document.querySelectorAll(s)];
const add=(parent,tag,cls,text='')=>{let el=document.createElement(tag);el.className=cls;el.textContent=text;parent.append(el);return el};
add($('#space'),'span','').id='hoverName';
const palettes=['#264a70','#925638','#14574e','#243772','#a75432','#343785'];
const cases=[
['How can a shopper understand a fingerprint lock before choosing a bag?','Comment expliquer la serrure biométrique avant le choix du sac ?','I put the lock demo first, then paired the colour picker with product photos and a slide-out cart.','J’ai placé la démonstration avant les modèles, puis associé le choix de couleur aux photos et au panier latéral.'],
['How do you keep a growing recipe library easy to explore?','Comment faciliter la recherche parmi les recettes ?','I organised the recipes into categories and gave readers a way to save favourites and share their own dishes.','J’ai organisé les recettes par catégorie et ajouté les favoris et le partage de recettes.'],
['Which details does a customer need before ordering on a phone?','Quelles informations faut-il avant de commander sur mobile ?','I grouped ingredients and answers to common questions near the quantity and order controls.','J’ai rapproché les ingrédients et les questions fréquentes du sélecteur de quantité et de la commande.'],
['How do you estimate speed from a sports video?','Comment estimer la vitesse dans une vidéo de sport ?','MediaPipe tracks body landmarks. A reference height and frame rate help translate their movement into a speed estimate.','MediaPipe repère les articulations. La taille de référence et la fréquence des images permettent d’estimer la vitesse.'],
['How can diners get from a menu to delivery quickly?','Comment passer rapidement du menu à la livraison ?','I grouped dishes by category, kept prices visible and linked the menu to Glovo.','J’ai regroupé les plats par catégorie, affiché les prix et relié le menu à Glovo.'],
['How do applicants compare courses and picture campus life?','Comment choisir une formation et découvrir la vie sur le campus ?','I paired programme information with student testimonials in a single portal.','J’ai réuni les formations et les témoignages des étudiants sur un même portail.']
];
window.showCase=id=>{
 const box=dialog.querySelector('div'),shots=[...box.querySelectorAll('img')],c=cases[id],wrap=document.createElement('section');
 wrap.className='case';wrap.style.setProperty('--ink',palettes[id]);
 const rig=add(wrap,'section','devices');
 for(const [i,cls] of ['laptop','mobile'].entries()){
  const screen=add(rig,'section',cls),img=shots[i?shots.length-1:0].cloneNode();img.loading='eager';screen.append(img);
 }
 const note=add(wrap,'section','note');add(note,'small','',tr('BEHIND THE PROJECT','LES COULISSES'));add(note,'h4','',c[+fr]);add(note,'p','',c[2+Number(fr)]);
 box.querySelector('h3').after(wrap);
 rig.onpointermove=e=>{if(!reduced){let r=rig.getBoundingClientRect();rig.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*26+'deg')}};
 rig.onpointerleave=()=>rig.style.removeProperty('--ry');
};
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Casablanca',hour:'2-digit',hourCycle:'h23'});
let mode='auto';function theme(){
 let h=Number(clock.format(new Date())),light=mode==='auto'?h>=7&&h<19:mode==='day';
 doc.classList.toggle('day',light);$('#theme').textContent=mode==='auto'?'◐':light?'☀':'☾';
 $('#theme').title=tr('Casablanca • ','Casablanca • ')+tr(mode,({auto:'auto',day:'jour',night:'nuit'})[mode]);$('#theme').setAttribute('aria-label',$('#theme').title)
}
$('#theme').onclick=()=>{mode=({auto:'day',day:'night',night:'auto'})[mode];theme()};setInterval(theme,60000);
const skills=[
['React','Reusable interfaces and interactive views.','Interfaces réutilisables et vues interactives.'],
['Laravel','Server logic and routing for web applications.','Logique serveur et routage des applications web.'],
['PHP','Processing form data on the server.','Traitement des formulaires côté serveur.'],
['Python','Programming fundamentals and automation.','Bases de la programmation et automatisation.'],
['MySQL','Relational data and SQL queries.','Données relationnelles et requêtes SQL.'],
['JavaScript','Browser interactions, from events to animation.','Interactions dans le navigateur, des événements aux animations.']];
let active=0,year=0;
function choose(i){active=i;$('#skillInfo').textContent=skills[i][0]+' — '+skills[i][1+Number(fr)];all('#skillList button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
skills.forEach(([name],i)=>{
 let b=add($('#skillList'),'button','',name),tag=add($('#solar'),'button','planet'),im=add(tag,'img','');im.src='marks/'+name.toLowerCase()+'.svg';im.alt=name;tag.title=name;tag.style.setProperty('--angle',i*60+'deg');b.onclick=tag.onclick=()=>choose(i)
});
const events=[
['2025','I started studying Digital Development at ISTA Roches Noires in Casablanca and worked on SportSense AI.','J’ai commencé ma formation en développement digital à l’ISTA Roches Noires à Casablanca et travaillé sur SportSense AI.'],
['2026','I built two online stores as a freelancer, Marbell on Shopify and Pharmadev on YouCan.','J’ai réalisé deux boutiques en freelance, Marbell sur Shopify et Pharmadev sur YouCan.']];
function timeline(i){
 year=i;
 const m=$('#milestone');
 m.replaceChildren();
 if(i===0)m.textContent=events[i][1+Number(fr)];
 else {
  add(m,'small','',tr('FREELANCE PROJECTS','PROJETS FREELANCE'));
  m.append(events[i][1+Number(fr)]);
  const label=add(m,'small','',tr('TRAINING','FORMATION'));
  label.style.marginTop='1.6em';
  m.append(tr('I completed an SEO course at Orange Digital Center.','J’ai suivi une formation en référencement naturel (SEO) à Orange Digital Center.'));
 }
 all('#years button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
events.forEach(([n],i)=>add($('#years'),'button','',n).onclick=()=>timeline(i));
let github=[5,9,13,'2026-12-31'];
function gitText(){const [repos,push,count,date]=github;$('#gitInfo').textContent='GitHub ↗   ·   '+repos+tr(' public repositories',' dépôts publics')+'   ·   '+push+tr(' pushes in ',' envois sur ')+count+tr(' recent public events',' événements publics récents')+'   ·   '+date}
const api='https://api.github.com/users/adilaameur451-source';
new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();Promise.all(['','/events/public?per_page=100'].map(async path=>{let r=await fetch(api+path,{credentials:'omit'});if(!r.ok)throw Error();return r.json()})).then(([u,ev])=>{github=[u.public_repos,ev.filter(x=>x.type==='PushEvent').length,ev.length,new Date().toISOString().slice(0,10)];gitText()}).catch(gitText)}).observe($('#gitInfo'));
function localise(){$("#scrolltip").textContent=tr("Drag to rotate · Click to open","Glisser pour tourner · Cliquer pour ouvrir");choose(active);timeline(year);theme();gitText();$('#ask').textContent=tr('Ask Adil','Questions');$('#skills small').textContent=tr('02 / STACK','02 / OUTILS')}
$('#lang').addEventListener('click',localise);localise();
const panel=$('#panel'),input=panel.querySelector('input'),answer=$('#answer'),choices=$('#choices');
let terminal=false;
const links={home:'top',about:'about',skills:'skills',work:'work',certs:'cert',contact:'contact'};
const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const topics=[
['who bio background about adil personal profil presentation qui parcours yourself introduce','Profile','Profil',()=>$('.lead').textContent],
['email contact joindre contacter mail reach adresse linkedin','Contact','Contact',()=> 'adilaameur451@gmail.com · LinkedIn /in/adil-aameur-276632299'],
['stack skills competences outils tools technologies programming langages react laravel mysql php python javascript','Skills','Compétences',()=>skills.map(s=>s[0]).join(' · ')],
['study studies student school formation etudes ecole etudiant ista education','Education','Formation',()=>$('.story p:last-child').textContent],
['location where based casablanca ville maroc morocco habite ou situe','Location','Ville',()=>tr('Casablanca, Morocco.','Casablanca, Maroc.')],
['certificates certifications badges certificats diplome','Certificates','Certificats',()=>certs.join(' · ')],
['work portfolio projects projets websites sites','Projects','Projets',()=>projects.map(p=>p.name).join(' · ')],
['languages langues speak parle','Languages','Langues',()=>tr('Arabic, French and English.','Arabe, français et anglais.')],
['hobbies interests sport football passions loisirs','Interests','Passions',()=>$('.story p').textContent],
...projects.map((p,i)=>[p.name+' '+p.folder,p.name,p.name,()=>p.name+' — '+tr(p.description,desc[i])])];
// Local nearest-neighbour retrieval over bilingual topic examples.
const extra=[
 'who are you tell me about yourself qui est adil présente toi',
 'how can i get in touch contacter adil coordonnées adresse électronique',
 'what technologies do you use outils de développement logiciels framework coding',
 'where did you study études formation école cursus scolaire',
 'where do you live ville habites basé quelle ville',
 'which courses have you completed formation certif certificats obtenus',
 'show portfolio réalisations applications sites réalisés exemples travail',
 'what languages do you speak langues parles parle français anglais arabe',
 'what do you like outside work football passions hobbies interests',
 'marbell shopify bags sac fingerprint serrure',
 'recipehub cuisine recipe recette community cooking',
 'pharmadev parapharmacie soins pharmacy youcan',
 'sportsense speed mouvement mediapipe pose vision vitesse',
 'palmier restaurant glovo menu snack',
 'ista campus institute formations portail'
];
function features(text){
 const v=new Map();
 for(let token of normal(text).split(' ')){
  if(token.length<3||/^(the|are|est|que|les|des|une|vous|you|and|about|adil|what|comment|your|how|with|pour|dans|can|qui|son|ses|this|his|tell)$/.test(token))continue;
  v.set(token,3);const padded='^'+token+'$';
  for(let i=0;i+3<=padded.length;i++)v.set('#'+padded.slice(i,i+3),1)
 }return v
}
const examples=topics.flatMap(([words],i)=>[words,extra[i],...words.split(' ')].map(t=>[i,features(t)]));
const idf=new Map();
for(let [,v] of examples)for(let k of v.keys())idf.set(k,(idf.get(k)||0)+1);
function length(v){let n=0;for(const [k,w] of v){let f=w*Math.log(1+examples.length/(idf.get(k)||1));v.set(k,f);n+=f*f}return Math.sqrt(n)||1}
examples.forEach(e=>e.push(length(e[1])));
function ask(q){
 let input=features(q),norm=length(input),index=-1,best=.23;
 for(const [i,v,n] of examples){
  let score=0;for(const [k,w] of input)score+=w*(v.get(k)||0);
  score/=norm*n;
  if(i>=9&&normal(q).includes(normal(projects[i-9].name)))score+=1;
  if(score>best){index=i;best=score}
 }
 if(!input.size&&/adil|who|qui/i.test(q))index=0;
 answer.textContent=index>=0?topics[index][3]():tr('Try asking about Adil’s projects, skills, studies or contact details.','Posez une question sur les projets, les compétences, la formation ou les coordonnées d’Adil.');
}
function run(q){
 if(!terminal)return ask(q);q=normal(q);
 if(Object.hasOwn(links,q)){panel.close();location.hash=links[q];return}
 if(q==='exit'){panel.close();return}
 if(q==='cv'){panel.close();$('#about a[download]').click();return}
 if(q==='theme')$('#theme').click();
 if(q==='adil'){panel.close();particles(true);return}
 answer.textContent='> '+q+'\n'+(q==='whoami'?'Adil Aameur · Full-stack developer · Casablanca':q==='theme'?mode:'help  whoami  home  about  skills  work  certs  contact  cv  theme  exit');
}
function openPanel(dev){terminal=dev;panel.classList.toggle('console',dev);panel.querySelector('h3').textContent=dev?'adil@studio:~$':tr('Ask Adil','À propos d’Adil');input.placeholder=dev?'help':tr('Ask about a project…','Une question sur un projet ?');input.value='';choices.replaceChildren();
 if(dev)run('help');else{answer.textContent=tr('Local Q&A based on my portfolio.','Réponses locales basées sur mon portfolio.');topics.slice(0,7).forEach(t=>add(choices,'button','',t[1+Number(fr)]).onclick=()=>answer.textContent=t[3]())}
 panel.showModal();input.focus()
}
$('#ask').onclick=()=>openPanel(false);$('#dev').onclick=()=>openPanel(true);
panel.querySelector('.dismiss').onclick=()=>panel.close();panel.querySelector('form').onsubmit=e=>{e.preventDefault();run(input.value);input.value=''};
let secret='';
addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey||document.querySelector('dialog[open]'))return;secret=(secret+e.key.toLowerCase()).slice(-4);if(secret==='adil')particles(true)});
function particles(secretMode=false){
 if($('#burst'))return;
 const screen=add(body,'canvas','');screen.id='burst';screen.width=900;screen.height=540;
 const ctx=screen.getContext('2d');ctx.fillStyle='white';ctx.font='900 260px Arial';ctx.textAlign='center';ctx.fillText(secretMode?'ADIL':'AA',450,356);
 const mask=ctx.getImageData(0,0,900,540).data,pts=[];
 for(let y=70;y<400;y+=5)for(let x=50;x<850;x+=5)if(mask[(y*900+x)*4+3])pts.push([x,y,Math.random()*1400-700,Math.random()*1100-550]);
 const start=performance.now();screen.onclick=()=>screen.remove();
 function animate(now){
 let t=(now-start)/(secretMode?2100:1350);
 if(!screen.isConnected||t>=1){screen.remove();return}
 const f=reduced?0:Math.pow(Math.max(0,1-t*1.7),3)+Math.pow(Math.max(0,(t-.75)*4),3);
 ctx.clearRect(0,0,900,540);screen.style.opacity=Math.min(1,5*(1-t));for(let [x,y,a,b] of pts){ctx.fillStyle=x<450?'#78e6ff':'#ebddff';ctx.fillRect(x+a*f,y+b*f,4,4)}
 requestAnimationFrame(animate)
 }requestAnimationFrame(animate)
}
if(!location.hash&&!reduced&&!scrollY)particles();
if(!reduced){
 const seams=['skills','contact'].map(id=>{
  let el=document.getElementById(id),wave=document.createElementNS('http://www.w3.org/2000/svg','svg');
  wave.setAttribute('viewBox','0 0 1000 120');wave.setAttribute('preserveAspectRatio','none');wave.classList.add('wave');wave.setAttribute('aria-hidden','true');
  let path=document.createElementNS(wave.namespaceURI,'path');wave.append(path);el.before(wave);
  return [wave,path]
 });
 let pending=false;
 function liquid(){pending=false;for(let [wave,path] of seams){
  const y=wave.getBoundingClientRect().top;
  if(y>innerHeight||y< -200)continue;
  const bend=Math.sin(y/innerHeight*6.28)*85;
  path.setAttribute('d','M0 60 Q250 '+(60-bend)+' 500 60 T1000 60 V120 H0Z')
 }}
 addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(liquid)}},{passive:true});liquid()
}
if(!reduced){
 for(let el of all('#pitch a,#dock button,#about a,#contact>a,.next,.prev')){
 el.onpointermove=e=>{if(e.pointerType!=='mouse')return;let r=el.getBoundingClientRect();el.style.translate=(e.clientX-r.left-r.width/2)*.13+'px '+(e.clientY-r.top-r.height/2)*.23+'px'};
 el.onpointerleave=()=>el.style.translate=''
 }
 const watch=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('flow');watch.unobserve(e.target)}}),{threshold:.1});
 for(let el of all('#about h2,#skills h2,#work h2,#cert h2,#contact h2,.lead')){
 const reveal=()=>{const words=el.textContent.split(' ');el.replaceChildren();words.forEach((word,i)=>{let part=add(el,'span','word',word);part.style.transitionDelay=Math.min(500,i*32)+'ms';el.append(' ')})};reveal();watch.observe(el);$('#lang').addEventListener('click',reveal)
 }
}
const cards=all('#stack button');
const tint=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)stack.style.backgroundColor=palettes[[0,3,1,2,4,5][cards.indexOf(e.target)]]}),{rootMargin:'-40% 0px -45% 0px'});
cards.forEach(card=>tint.observe(card));
})();
