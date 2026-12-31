(()=>{
const globe=$('#globe'),space=$('#space'),ring=$('#cursor'),dot=$('#dot'),clamp=x=>Math.min(1,Math.max(0,x));
let x=innerWidth/2,y=innerHeight/2,u=x,w=y,dx=0,dy=0,last=0,progress=0,draw;
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||reduced)return;
 document.body.classList.add('mouse');x=e.clientX;y=e.clientY;
 dot.style.transform='translate('+x+'px,'+y+'px)';
 ring.classList.toggle('hot',!!e.target.closest('button,a,#rail'));
});
document.documentElement.onmouseleave=()=>document.body.classList.remove('mouse');
function update(){
 progress=reduced?0:clamp(scrollY/Math.max(1,$('#orbit').offsetHeight-space.offsetHeight));
 $('header').classList.toggle('over',scrollY<$('#film').offsetTop-35&&nav.hidden);
 space.style.opacity=1-clamp((progress-.82)/.18);
 for(const el of [$('#pitch'),$('#side'),$('#scrolltip')]){
 el.style.transform='translateY('+(-progress*50)+'vh)';el.style.opacity=1-clamp(progress*3);el.style.visibility=progress>.34?'hidden':'visible'}
 $('#introName').style.opacity=clamp((progress-.52)*5);
 globe.style.opacity=1-.83*clamp((progress-.5)*4)
}
addEventListener('scroll',update);addEventListener('resize',update);update();
function tick(now){
 requestAnimationFrame(tick);
 let vx=x-u,vy=y-w;u+=vx*.17;w+=vy*.17;
 let stretch=Math.min(.55,Math.hypot(vx,vy)*.003);
 ring.style.transform='translate('+u+'px,'+w+'px) rotate('+Math.atan2(vy,vx)+'rad) scale('+(1+stretch)+','+(1-stretch*.65)+')';
 if(scrollY>$('#orbit').offsetHeight||now-last<24)return;last=now;
 dx+=((u/innerWidth-.5)*2-dx)*.08;dy+=((w/innerHeight-.5)*2-dy)*.08;
 if(draw)draw(reduced?0:now*.001)
}
requestAnimationFrame(tick);
try{
 const T=THREE,renderer=new T.WebGLRenderer({alpha:true,antialias:true}),scene=new T.Scene(),camera=new T.PerspectiveCamera(40,1,.1,20);
 globe.append(renderer.domElement);camera.position.z=5;
 let atlas=document.createElement('canvas');atlas.width=3072;atlas.height=1536;
 let a=atlas.getContext('2d');a.fillStyle='#171719';a.fillRect(0,0,3072,1536);
 let map=new T.CanvasTexture(atlas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const tiles=[];let pics=['adil.png','assets/marbell/collection.webp','LinkedIn-Adil.png',...projects.flatMap(p=>p.images.slice(0,2).map(i=>projectImage(p,i)))];
 pics.forEach((src,n)=>{let im=new Image();im.onload=()=>{
 for(let i=0;i<48;i++){let idx=(i*7+Math.floor(i/8))%pics.length;
 if(i===17||i===26)idx=0;if(i===18||i===25)idx=1;if(idx!==n)continue;tiles[i]=n===1?0:n<3?-1:Math.floor((n-3)/2);
 let l=i%8*384+5,t=Math.floor(i/8)*256+5;
 a.save();a.beginPath();a.roundRect(l,t,374,246,14);a.clip();a.fillStyle='#eeeae2';a.fillRect(l,t,374,246);
 let k=Math.max(374/im.width,246/im.height);a.drawImage(im,l+(374-im.width*k)/2,t+(246-im.height*k)*(n?.5:.08),im.width*k,im.height*k);a.restore()
 }map.needsUpdate=true};im.src=src});
 let geo=new T.SphereGeometry(1,144,96),mat=new T.MeshStandardMaterial({map,metalness:.12,roughness:.34}),ball=new T.Mesh(geo,mat);
 const ray=new T.Raycaster();
function hit(e){
 const r=renderer.domElement.getBoundingClientRect();
 ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},camera);
 const uv=ray.intersectObject(ball,false)[0]?.uv;
 return uv?tiles[Math.min(5,Math.floor((1-uv.y)*6))*8+Math.min(7,Math.floor(uv.x*8))]:undefined;
}
let grip=null,turned=false,manual=false,baseProgress=0;
let pitchSpeed=0,yawSpeed=0,drift=.16,previousFrame=0;
const axis=new T.Vector3(),turn=new T.Quaternion();
space.style.userSelect='none';
space.addEventListener('pointerdown',e=>{
 turned=false;
 if(e.button!==0||!e.isPrimary||e.pointerType==='touch'||progress>.65||e.target.closest('a,button')||hit(e)==null)return;
 grip={id:e.pointerId,x:e.clientX,y:e.clientY,time:performance.now()};
 pitchSpeed=yawSpeed=0;
 space.setPointerCapture(e.pointerId);
 ring.classList.add('hot');
});
space.addEventListener('pointermove',e=>{
 if(!grip||e.pointerId!==grip.id)return;
 const px=e.clientX-grip.x,py=e.clientY-grip.y,len=Math.hypot(px,py);
 if(!len||(!turned&&len<5))return;
 turned=manual=true;baseProgress=progress;
 const radius=Math.max(60,Math.min(space.clientWidth*.37,space.clientHeight*.28)*ball.scale.x);
 turn.setFromAxisAngle(axis.set(py,px,0).normalize(),len/radius);
 ball.quaternion.premultiply(turn).normalize();
 const now=performance.now(),dt=Math.max(.008,(now-grip.time)/1000);
 const weight=1-Math.exp(-dt/.045),gain=Math.min(1/(radius*dt),3.2/len);
 pitchSpeed+=(py*gain-pitchSpeed)*weight;
 yawSpeed+=(px*gain-yawSpeed)*weight;
 grip.x=e.clientX;grip.y=e.clientY;grip.time=now;
 document.getElementById('hoverName').textContent='';
});
function release(e){
 if(!grip||grip.id!==e.pointerId)return;
 const decay=Math.exp(-Math.max(0,performance.now()-grip.time-36)/65);
 pitchSpeed*=decay;yawSpeed*=decay;
 if(Math.abs(yawSpeed)>.08)drift=Math.sign(yawSpeed)*.16;
 grip=null;ring.classList.remove('hot');
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])space.addEventListener(type,release);
space.addEventListener('click',e=>{
 if(turned){turned=false;return}
 if(e.target.closest('a,button')||progress>.65)return;
 const id=hit(e);
 if(id===-1)location.hash='about';
 else if(id!=null){drag=false;rail.children[[0,3,1,2,4,5].indexOf(id)].click()}
});
space.addEventListener('pointermove',e=>{
 if(grip||e.pointerType!=='mouse')return;
 const id=progress<.6&&!e.target.closest('a,button')?hit(e):null;
 const label=document.getElementById('hoverName');
 if(label)label.textContent=id==null?'':(id<0?'Adil Aameur':projects[id].name)+' ↗';
});
space.onpointerleave=()=>{document.getElementById('hoverName').textContent=''};
scene.add(ball,new T.AmbientLight(0xffffff,1.05));
 for(let [xx,yy,zz,p] of [[-3,4,3,2],[3,-2,-1,3],[1,2,-3,4]]){let l=new T.DirectionalLight(0xfffafa,p);l.position.set(xx,yy,zz);scene.add(l)}
 let grid=new T.Mesh(new T.IcosahedronGeometry(1.003,30),new T.MeshBasicMaterial({color:0x010102,wireframe:true,transparent:true,opacity:.2}));ball.add(grid);
 const stars=new T.BufferGeometry(),points=[];for(let i=0;i<420;i++)points.push((Math.random()-.5)*12,(Math.random()-.5)*7,-Math.random()*4);
 stars.setAttribute('position',new T.Float32BufferAttribute(points,3));let dust=new T.Points(stars,new T.PointsMaterial({size:.011,color:0xcccccc,transparent:true,opacity:.72}));scene.add(dust);
 function size(){let width=space.clientWidth,height=space.clientHeight;renderer.setPixelRatio(Math.min(devicePixelRatio,1.35));renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix()}
 addEventListener('resize',size);size();
 draw=t=>{
 const dt=Math.min(.08,Math.max(0,t-previousFrame));previousFrame=t;
 let z=clamp((progress-.12)/.69);ball.scale.setScalar(Math.min(1.02,camera.aspect*1.32)*(1+3.84*z*z));
 if(manual){
  if(!grip&&!reduced){
   // Exponential easing keeps the current orientation and is independent of frame rate.
   const ease=1-Math.exp(-dt/.34);
   pitchSpeed*=1-ease;
   yawSpeed+=(drift-yawSpeed)*ease;
   ball.rotateOnWorldAxis(axis.set(1,0,0),pitchSpeed*dt);
   ball.rotateOnWorldAxis(axis.set(0,1,0),yawSpeed*dt);
  }
  ball.rotateOnWorldAxis(axis.set(0,1,0),(progress-baseProgress)*1.8);
  baseProgress=progress;
 }else if(!grip)ball.rotation.set(.09+dy*.36+Math.sin(t*.55)*.07,t*.16+dx*.45+progress*1.8,dx*.09);
 if(!manual&&!grip)ball.position.set(dx*.15,-dy*.1,0);dust.rotation.y=t*.024+dx*.06;dust.rotation.x=dy*.06;
 renderer.render(scene,camera)}
}catch(e){globe.classList.add('fallback')}
})();
const stack=document.createElement('section');
stack.id='stack';$('#work').before(stack);
[0,3,1,2,4,5].forEach((id,i)=>{
 const p=projects[id],card=document.createElement('button');
 card.style.setProperty('--n',i);
 card.innerHTML='<span>0'+(i+1)+' / 06　↗</span><strong>'+p.name+'</strong><span>'+p.tech.slice(0,3).join(' · ')+'</span><img alt="" loading="lazy" src="'+projectImage(p,p.images[0])+'">';
 card.onclick=()=>{drag=false;rail.children[i].click()};stack.append(card)
});
if(!reduced){
 const move=()=>{let r=stack.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)return;
 [...stack.children].forEach((el,i)=>{const next=stack.children[i+1];if(!next)return;
 let amount=Math.min(1,Math.max(0,1-(next.offsetTop+stack.offsetTop-scrollY-innerHeight*.17)/innerHeight));
 el.style.transform='scale('+(1-amount*.05)+')';el.style.filter='brightness('+(1-amount*.22)+')'})};
 addEventListener('scroll',move);move()
}

