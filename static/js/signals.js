// Dinosaur by Takuto Nakamura (Kyome22), Apache-2.0. See static/assets/dinosaur-NOTICE.txt.
(() => {
  'use strict';
  const stage=document.getElementById('playground'), title=document.getElementById('toptitle');
  const heads=[title.querySelector('h1'),...document.querySelectorAll('main section h2')];
  const find=sel=>stage.querySelector(sel), clock=find('.clock'), line=find('.clock path');
  const rex=find('.rex'), dream=find('.dream');
  // One silhouette for the entire stride, including the stationary poses.
  const neck='M11 25Q14 21 22 21C29 21 28 14 31 11Q34 7 39 10L47 10Q51 10 50 16L49 19L41 19L45 21L39 21L36 19Q34 19 33 23L37 24L37 27L35 25L32 25Q30 29 26 29Q18 31 11 28Z';
  const feet=[
    ['M22 26L30 29L28 33L33 34L33 35H25L25 31L20 30Z','M17 26L11 30L6 28L5 30L11 34L21 29Z'],
    ['M22 26L28 30L26 34L30 35V36H22L23 31L19 29Z','M18 26L13 29L9 25L7 27L12 33L22 30Z'],
    ['M20 26L23 29L20 34L25 35V36H16L18 29Z','M20 26L25 29L21 32L26 32L26 34H17L19 30Z'],
    ['M18 26L19 30L15 34L19 35V36H10L11 33L16 27Z','M22 26L30 28L29 31L34 32V33H25L25 31L20 30Z'],
    ['M16 26L10 31L5 29L4 31L10 35L20 29Z','M23 26L31 29L30 33L35 34V35H26L26 31L21 30Z'],
    ['M17 26L12 30L8 26L6 28L12 34L21 28Z','M23 26L26 30L24 34L29 35V36H20L21 29Z'],
    ['M18 26L19 30L15 33L20 34V35H12V32L15 28Z','M22 26L23 30L21 34L26 35V36H17L18 29Z'],
    ['M16 26L19 30L16 33L20 34V35H13V32L15 29Z','M21 26L26 28L27 33L31 34V35H24L22 29Z']
  ];
  const poses=Array.from({length:10},(_,i)=>{
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    const sleep=i===8,dead=i===9,still=i>=7;
    svg.setAttribute('viewBox','0 0 51 36');svg.setAttribute('fill','currentColor');
    svg.setAttribute('class',(['rest','nap','belly'][i-7]||'stride'));
    const dy=[-1,0,1,0,-1,0,1,0][i]||0;
    const angle=[-7,-3,2,7,4,0,-5,0][i]||0;
    const body=dead?'translate(0 44) scale(1 -1)':sleep?'translate(0 10) rotate(10 21 23)':'translate(0 '+dy+')';
    const gaze=sleep?'<path d="M34 13q2.3 3 4.6 0" fill="none" stroke="white" stroke-width="1.8"/>':
      dead?'<path class="cross" d="M34.5 11l4 4m-4 0l4-4" stroke="white" stroke-width="1.65"/>':'';
    const legs=feet[still?7:i];
    svg.innerHTML='<g transform="'+body+'"><path class="'+(still?'tail':'')+'" transform="rotate('+angle+' 22 26)" d="M23 24C16 25 7 25 1 19Q3 27 21 30Z"/>'+
      '<path class="shape" d="'+neck+'"/>'+gaze+
      (sleep?'':'<circle class="'+(dead?'peek-eye':'eye')+'" cx="36.3" cy="13" r="1.95" fill="white"/>')+
      (dead?'<path class="foot" d="'+legs[0]+'"/><path d="'+legs[1]+'"/>':'')+'</g>'+
      (still&&i!==7?'':'<path d="'+legs.join('')+'"/>');
    return svg;
  });
  rex.replaceChildren(...poses);
  rex.style.willChange='auto';
  for(const eye of rex.querySelectorAll('.stride .eye'))eye.style.animation='none';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
  const step=(x,y,d)=>x+clamp(y-x,-d,d);
  let tracks=[],W=0,left=0,pulses=[],amplitude=0,home=0;
  let x=0,y=0,row=0,v=0,face=1,pose=-1,stride=0,flight=null;
  let now=0,last=0,raf=0,land=-1,idleAt=null,glitchAt=-100;
  let first=true,prevHeight=-1;
  const photo=document.querySelector('.profile-photo'),sum=find('.sum'),belly=find('.belly');
  const snacks=[],bits=[],puffs=[];
  let act=null,presses=0,pressUntil=0,hitX=0,hitY=0,spot=null,lastTap=null;
  let heat=0,heatDisplay=-1,wheelAt=-100,smoked=-100,dashDir=1;
  const ease=p=>p*p*(3-2*p);
  const unit=p=>clamp(p,0,1);
  function stopActivity(){
    act=null;
    photo.classList.remove('hideout');
    belly.classList.remove('checking');
    sum.style.display='none';
    delete rex.dataset.action;
  }
  function takeOver(kind){
    stopActivity();interrupt();
    idleAt=null;v=0;flight=null;
    act={kind,time:now,startX:x,startY:y};rex.dataset.action=kind;
    wake();return act;
  }
  function finish(){
    stopActivity();land=now;idleAt=now;v=0;
    y=ground(row,x);paint(7);
  }
  function resetExtra(){
    stopActivity();interrupt();presses=0;lastTap=null;
    for(const f of snacks)f.el.remove();
    snacks.length=0;bits.length=0;
    for(const m of puffs)m.el.remove();
    puffs.length=0;heat=0;heatDisplay=-1;
  }
  function edge(){
    const b=photo.getBoundingClientRect();
    return {x:b.right+scrollX-left,y:b.bottom+scrollY-17};
  }
  function startHide(){
    if(reduced.matches||snacks.length||act?.kind==='dead')return;
    const p=edge();
    if(p.y-scrollY<12||p.y-scrollY>innerHeight+15)return;
    const a=takeOver('hide');
    a.p=p;a.entry=clamp(Math.abs(x-p.x)/460,.63,1.6);
    a.returnRow=visible(tracks[0])?0:destination();
    a.endX=a.returnRow===0?home:tracks[a.returnRow].min+6;
    photo.classList.add('hideout');
  }
  function arc(ax,ay,bx,by,p,height){
    const top=Math.max(19,Math.min(ay,by)-height);
    const u=Math.sqrt(Math.max(0,ay-top)),w=Math.sqrt(Math.max(0,by-top));
    const z=(u+w)*p-u;
    x=ax+(bx-ax)*p;y=top+z*z;
    face=bx>=ax?1:-1;
    paint(p<.1?6:z<0?1:p<.82?4:3,clamp(z*1.4,-14,14)*Math.sin(Math.PI*p));
  }
  function hiding(a,t){
    const p=a.p,inside=p.x-17;
    if(t<a.entry){
      arc(a.startX,a.startY,inside,p.y,t/a.entry,19);return;
    }
    const age=t-a.entry;
    if(age<4.4){
      const poke=(s,d)=>ease(unit((age-s)/.32))*ease(unit((s+d-age)/.19));
      const peek=poke(.27,1.48)*.96+poke(2.02,2.12);
      x=inside+13.85*peek;y=p.y+Math.sin(age*4)*1.1-(age>1.8?13:0);
      face=1;paint(7,-7*peek);return;
    }
    row=a.returnRow;
    const back=unit((age-4.4)/.83);
    arc(inside,p.y-13,a.endX,ground(row,a.endX),back,14);
    if(back===1)finish();
  }
  function playDead(a,t){
    // Rotate about the body instead of the contact point during the flip.
    const base=a.floor,up=unit(t/.36),getUp=unit((t-3.18)/.37);
    if(up===1&&getUp===0){
      y=base;belly.classList.toggle('checking',t>2.47&&t<2.89||t>3.03);
      paint(9,0,t<.52?.17*Math.sin((t-.36)/.16*Math.PI):0);return;
    }
    const p=up<1?up:getUp;
    const ang=(up<1?0:180)+180*ease(p);
    const h=up<1?16:9;
    y=base-h*4*p*(1-p);
    paint(7);
    rex.style.transform='translate('+(x-12.75)+'px,'+(y-18)+'px) scaleX('+face+') translateY(-9px) rotate('+ang+'deg) translateY(9px)';
    if(getUp===1){presses=0;finish()}
  }
  function hit(px,py){
    const near=Math.abs(px-x)<=21&&Math.abs(py-y+8)<=17;
    const again=presses>0&&performance.now()<pressUntil&&Math.hypot(px-hitX,py-hitY)<23;
    if(!near&&!again)return false;
    if(act?.kind==='dead')return true;
    if(act?.kind==='hide'&&x<edge().x-10)return false;
    presses=again?presses+1:1;
    hitX=px;hitY=py;pressUntil=performance.now()+650;
    if(act?.kind!=='tapped'){
      const a=takeOver('tapped');
      const closest=tracks.filter(t=>t.min<=t.max).reduce((a,b)=>Math.abs(a.y-y)<Math.abs(b.y-y)?a:b);
      row=closest.id;
      a.floor=ground(row,x);
    }
    act.tap=now;
    if(presses>=3){
      const base=act.floor;
      const a=takeOver('dead');a.floor=base;presses=0;
    }
    return true;
  }
  function blank(e){
    if(!e.target.closest('body')||e.target.closest('a,button,img,input,textarea,select,[contenteditable]'))return false;
    if(e.clientX+scrollX<left-12||e.clientX+scrollX>left+W+12)return false;
    // A paragraph's box often extends far past its last glyph.
    const walker=document.createTreeWalker(e.target,NodeFilter.SHOW_TEXT);
    const range=document.createRange();
    for(let node;(node=walker.nextNode());){
      if(!node.textContent.trim())continue;
      range.selectNodeContents(node);
      for(const r of range.getClientRects()){
        if(e.clientX>=r.left-1&&e.clientX<=r.right+1&&e.clientY>=r.top-1&&e.clientY<=r.bottom+1)return false;
      }
    }
    return true;
  }
  function feed(px,py){
    if(snacks.length>=12)return;
    interrupt();idleAt=null;
    if(act?.kind==='hide'){row=destination();stopActivity()}
    const el=document.createElement('span'),value=Math.random()<.5?0:1;
    el.className='snack';el.textContent=value;
    const f={el,value,x:clamp(px,10,W-10),y:Math.max(12,py),born:now};
    const initial=f.x;
    for(let n=0;n<14&&snacks.some(q=>Math.hypot(q.x-f.x,q.y-f.y)<20);n++){
      f.x=initial+(n%2?1:-1)*(1+Math.floor(n/2))*22;
      if(f.x<10||f.x>W-10)f.x=initial;
    }
    snacks.push(f);stage.append(el);wake();
  }
  function placeSnacks(){
    for(const f of snacks){
      const age=now-f.born;
      const k=unit(age/.13),pulse=1+.15*Math.sin(k*Math.PI);
      f.el.style.transform='translate('+(f.x-9)+'px,'+(f.y-9+1.5*Math.sin(age*4))+'px) scale('+pulse+')';
    }
  }
  function startMeal(){
    const f=snacks[0];
    const a=takeOver('feed');
    const dir=f.x>=x?1:-1;
    const stopX=clamp(f.x-dir*10,13,W-13);
    const t=tracks[row];
    a.f=f;a.dir=dir;a.stopX=stopX;
    a.runX=safe(row,step(x,stopX,Math.max(0,Math.abs(stopX-x)-70)));
    if(x<t.min||x>t.max)a.runX=x;
    a.runTime=Math.abs(a.runX-x)/320;
    const nearest=tracks.filter(k=>k.max>=k.min).sort((u,v)=>Math.abs(u.y-f.y)-Math.abs(v.y-f.y))[0];
    a.drop=nearest.id;a.endX=safe(a.drop,stopX+dir*23);
    a.stopY=f.y+12;
    a.runY=ground(row,a.runX);
    a.up=clamp(Math.hypot(a.runX-stopX,a.runY-a.stopY)/590,.32,.88);
    a.down=clamp(Math.hypot(a.endX-stopX,ground(a.drop,a.endX)-a.stopY)/630,.30,.82);
  }
  function snackTime(a,t){
    if(t<a.runTime){
      const p=t/a.runTime;
      x=a.startX+(a.runX-a.startX)*p;face=a.dir;
      y=ground(row,x);paint(Math.floor(t*21)%7);return;
    }
    const past=t-a.runTime;
    if(past<a.up){
      arc(a.runX,a.runY,a.stopX,a.stopY,past/a.up,12);return;
    }
    if(!a.chewed){
      a.chewed=true;a.f.el.remove();snacks.shift();
      bits.push(a.f.value);
      const full=bits.length===3;
      sum.textContent=bits.join(' ⊕ ')+(full?' = ':' ⊕ …');
      if(full){
        const b=document.createElement('b');b.textContent=bits.reduce((m,n)=>m^n,0);
        sum.append(b);bits.length=0;
      }
      a.pause=full?1.85:.48;sum.style.display='block';
      a.half=sum.offsetWidth/2;
    }
    const age=past-a.up;
    if(age<.14){
      x=a.stopX;y=a.stopY;face=a.dir;paint(age<.07?3:7,7);
    }else if(age<a.down+.14){
      arc(a.stopX,a.stopY,a.endX,ground(a.drop,a.endX),(age-.14)/a.down,10);
    }else{
      row=a.drop;x=a.endX;y=ground(row,x);paint(7);
    }
    const cx=clamp(x,a.half+2,W-a.half-2);
    sum.style.transform='translate('+(cx-a.half)+'px,'+Math.max(scrollY+1,y-37)+'px)';
    if(age>=a.down+.14+a.pause)finish();
  }
  function special(){
    if(!act&&snacks.length)startMeal();
    if(!act)return false;
    const a=act,t=now-a.time;
    switch(a.kind){
      case 'dead':playDead(a,t);break;
      case 'tapped':
        y=a.startY-4*Math.sin(unit((now-a.tap)/.24)*Math.PI);
        paint(7,0,.17*Math.sin(unit((now-a.tap)/.16)*Math.PI));
        if(performance.now()>=pressUntil){presses=0;x=safe(row,x);finish()}
        break;
      case 'hide':hiding(a,t);break;
      case 'feed':snackTime(a,t);break;
    }
    return true;
  }
  function speedUp(distance){
    if(reduced.matches||!distance)return;
    const stamp=performance.now(),dt=clamp(stamp-wheelAt,14,100);
    const rate=Math.abs(distance)/dt;
    if(heat<.08)dashDir=x<W*.6?1:-1;
    heat=Math.min(1,heat*.82+Math.min(.92,rate*.24+Math.abs(distance)/650));
    wheelAt=stamp;idleAt=null;interrupt();wake();
  }
  function clockPath(h,boost){
    let path='M0 14';
    if(!pulses.length)return path+' H'+W;
    const start=pulses[0][0],end=pulses.at(-1)[1];
    const count=Math.max(1,Math.floor((end-start)/12));
    if(boost>.015){
      const pitch=(end-start)/(pulses.length+boost*(count-pulses.length));
      for(let a=start;a<end-2;a+=pitch){
        const b=Math.min(a+pitch*.51,end);
        path+=' H'+(a-1)+' l1 '+(-amplitude)+' H'+b+' l1 '+amplitude;
      }
    }else{
      for(const [i,[a,b]] of pulses.entries()){
        const up=i===1?h:amplitude;
        path+=' H'+(a-1)+' l1 '+(-up)+' H'+b+' l1 '+up;
      }
    }
    return path+' H'+W;
  }
  function exhaust(){
    for(let i=puffs.length-1;i>=0;i--){
      const m=puffs[i],p=(now-m.t)/.55;
      if(p>=1){m.el.remove();puffs.splice(i,1);continue}
      m.el.style.transform='translate('+clamp(m.x-m.dir*p*16,1,W-6)+'px,'+(m.y-p*m.r)+'px) scale('+(.48+p*1.35)+')';
      m.el.style.opacity=.59*(1-p);
    }
    if(heat<.52||now-smoked<.055||act||flight)return;
    const el=document.createElement('i');el.className='puff';el.style.opacity=0;
    find('.motes').append(el);
    puffs.push({el,dir:face,x:x-face*9-2,y:y-5,t:now,r:9+Math.random()*12});smoked=now;
  }
  function dash(dt){
    if(heat<.07||act||snacks.length)return false;
    const active=tracks.filter(visible);
    if(!active.length)return false;
    if(!visible(tracks[row])){
      row=active.reduce((a,b)=>Math.abs(a.y-y)<Math.abs(b.y-y)?a:b).id;
      x=safe(row,x);flight=null;
    }
    if(flight)return false;
    idleAt=null;
    const t=tracks[row],end=row||!pulses.length?t.max:Math.max(t.min+6,pulses[0][0]-12);
    if(x>end+2){dashDir=-1}
    else if(x>=end-1)dashDir=-1;
    if(x<=t.min+1)dashDir=1;
    const speed=93+413*heat;
    x=clamp(x+dashDir*speed*dt,t.min,Math.max(x,end));
    y=ground(row,x);face=dashDir;v=0;
    stride=(stride+dt*(12+21*heat))%7;
    paint(Math.floor(stride),dashDir===face?heat*4:0);
    return true;
  }
  function press(e){
    if(reduced.matches||e.button!==0||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||e.target.closest('a,button,input,textarea,select'))return;
    const px=e.clientX+scrollX-left,py=e.clientY+scrollY;
    const stamp=performance.now();
    if(e.target===photo){lastTap=null;spot='photo';return}
    if(hit(px,py)){
      lastTap=null;spot=null;
      if(e.cancelable)e.preventDefault();
      return;
    }
    spot=blank(e)?{px,py,stamp}:null;
    if(!spot)lastTap=null;
  }
  function release(e){
    if(reduced.matches)return;
    const tap=spot;spot=null;
    if(tap==='photo'){
      if(e.target===photo)startHide();
      return;
    }
    if(!tap||Math.hypot(e.clientX+scrollX-left-tap.px,e.clientY+scrollY-tap.py)>8||performance.now()-tap.stamp>450)return;
    if(lastTap&&tap.stamp-lastTap.stamp<460&&Math.hypot(lastTap.px-tap.px,lastTap.py-tap.py)<18){
      feed(tap.px,tap.py);lastTap=null;
    }else lastTap=tap;
  }
  addEventListener('wheel',e=>{
    if(!e.ctrlKey&&!e.metaKey)speedUp(e.deltaY*(e.deltaMode===1?17:e.deltaMode===2?innerHeight:1));
  },{passive:true});
  let touchY=null;
  addEventListener('touchstart',e=>{touchY=e.touches.length===1?e.touches[0].clientY:null},{passive:true});
  addEventListener('touchmove',e=>{
    if(touchY!==null&&e.touches.length===1){speedUp(touchY-e.touches[0].clientY);touchY=e.touches[0].clientY}
  },{passive:true});
  addEventListener('pointerdown',press);
  addEventListener('pointerup',release,{passive:true});
  addEventListener('pointercancel',()=>{spot=null;lastTap=null},{passive:true});

  // Autonomous time excludes user interactions and hidden tabs.
  const fx=document.createElement('canvas'),ctx=fx.getContext('2d');
  const aside=document.createElement('span');
  fx.className='effects';aside.className='aside';
  stage.insertBefore(fx,rex);stage.append(aside);
  const rand=(a,b)=>a+Math.random()*(b-a);
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>ease(unit(t));
  const TAU=Math.PI*2;
  const mood={energy:.93,curiosity:.6,hunger:.4,mischief:.9,alert:.5};
  let scene=null,lastGroup='',firstDay=true;
  const lastOf={},budget={rest:30,explore:40,trouble:25,rare:5};
  let leftInDay={...budget};
  function nextGroup(){
    if(Object.values(leftInDay).every(n=>n<.001))leftInDay={...budget};
    const groups=Object.keys(budget).filter(k=>leftInDay[k]>.001);
    if(firstDay&&eggStage<3&&flatLanes(tracks.filter(visible),68).length)return 'rest';
    if(firstDay)return visible(tracks[0])&&Math.random()<.55?'explore':'trouble';
    const urge={rest:1.5-mood.energy,explore:.55+mood.curiosity+mood.hunger/3,
      trouble:.6+mood.mischief,rare:1.2};
    const weights=groups.map(k=>leftInDay[k]*urge[k]*(k===lastGroup&&groups.length>1?0:1));
    let q=Math.random()*weights.reduce((a,b)=>a+b,0);
    return groups.find((k,i)=>(q-=weights[i])<0)||groups[0];
  }
  function nextTurn(group){
    const n=leftInDay[group];
    if(firstDay&&group==='explore')return rand(4.3,5.2);
    if(group==='rare'||n<8)return n;
    return Math.min(n-4,rand(4.2,6.15));
  }
  function interrupt(){
    if(!scene)return;
    const s=scene;scene=null;
    // Charge only time the animal actually got to play.
    leftInDay[s.group]=Math.max(0,leftInDay[s.group]-s.elapsed);
    fx.style.display=aside.style.display='none';
    delete rex.dataset.word;delete rex.dataset.egg;
    if(s.kind==='nest'&&!s.seen)played.delete('nest');
    s.buddy?.remove();s.bones?.remove();
    rex.style.clipPath='';rex.style.opacity='';
    if(s.letter){s.letter.remove();s.mask.remove()}
    photo.classList.remove('hideout');
    belly.classList.remove('checking');
    for(const anim of s.motion||[])anim.cancel();
    rex.style.filter='';
    delete rex.dataset.life;delete rex.dataset.group;
    v=0;idleAt=null;
  }
  function setupFx(s){
    const dpi=Math.min(2,window.devicePixelRatio||1);
    const top=Math.max(0,s.floor-85);
    const height=s.bottom?Math.max(135,Math.ceil(s.bottom-top+28)):135;
    const width=W+(s.kind==='fishing'||s.kind==='plane'?11:0);
    fx.width=Math.round(width*dpi);fx.height=Math.round(height*dpi);
    Object.assign(fx.style,{top:top+'px',left:'0',width:width+'px',height:height+'px',display:'block'});
    ctx.setTransform(dpi,0,0,dpi,0,-top*dpi);
    s.clear=()=>ctx.clearRect(0,top,width,height);
  }
  function say(message,cx,cy,alpha=1){
    aside.textContent=message;aside.style.display='block';
    aside.style.left=clamp(cx-aside.offsetWidth/2,0,W-aside.offsetWidth)+'px';
    aside.style.top=Math.max(0,cy-37)+'px';aside.style.opacity=alpha;
  }
  function travel(s,progress,mode='run'){
    const p=unit(progress),d=s.toX-s.fromX;
    if(s.src!==s.dest||mode==='leap'){
      arc(s.fromX,s.fromY,s.toX,s.toY,p,s.src===s.dest?21:32);
      if(p>=1)row=s.dest;
    }else{
      face=Math.sign(d)||face;
      x=mix(s.fromX,s.toX,p*p*(3-2*p));y=ground(row,x);
      const frame=Math.floor(Math.abs(x-s.fromX)/(mode==='walk'?4:7))%7;
      paint(p>.98?7:frame,0,0);
    }
  }
  function hop(a,b,id,p,h=23){
    arc(a,ground(row,a),b,ground(id,b),unit(p),h);
    if(p>=1)row=id;
  }
  function newScene(){
    const lanes=tracks.filter(visible);
    if(!lanes.length)return;
    if(!visible(tracks[row])){
      row=lanes[0].id;x=safe(row,x);y=ground(row,x);
    }
    const group=nextGroup(),duration=nextTurn(group);
    const top=lanes[0].id===0;
    const options={
      rest:['sniff','stroll','nap'],
      explore:['vault','hunt','inspect'],
      trouble:['breach','letter','burst'],
      rare:['overdrive','shock']
    }[group];
    if(group==='explore'&&top&&mood.alert>.6)options.push('peek','peek');
    if(top&&pulses.length)options.push(...(group==='explore'?['peek']:group==='trouble'?['glitch']:[]));
    if(group==='explore'&&mood.hunger>.6)options.push('hunt','hunt');
    if(group==='rest'&&mood.energy<.48)options.push('nap','nap');
    let kind=pick(options.filter(k=>k!==lastOf[group]));
    if(firstDay)kind=group==='explore'&&top?'vault':'letter';
    else if(group==='trouble'&&!lastOf.trouble)kind='letter';
    if(group==='explore'&&kind==='vault'&&lanes.length===1)kind=lastOf.explore==='hunt'?'inspect':'hunt';
    const trick=nextTrick(group,lanes,duration);
    if(trick)kind=trick;
    const s={kind,group,duration,elapsed:0,src:row,dest:row,fromX:x,fromY:y,dir:face,
      seed:Math.random()*100,lanes};
    if(['peek','glitch'].includes(kind))s.dest=0;
    if(kind==='letter'){
      s.word=pickWord(lanes);
      if(s.word){s.dest=s.word.id;rex.dataset.word=s.word.label}
      else kind=s.kind='burst';
    }
    if(kind==='inspect'){
      const dest=pick(lanes.filter(k=>k.id>0));
      if(dest)s.dest=dest.id;else kind=s.kind='stroll';
    }
    if(kind==='vault'&&lanes.length>1){
      s.dest=pick(lanes.filter(l=>l.id!==row&&Math.abs(l.id-row)<=2).map(l=>l.id))??lanes[0].id;
    }
    if(kind==='breach'||kind==='overdrive'){
      const roomy=lanes.filter(t=>flatEnd(t)-t.min>=85);
      const above=roomy.filter(t=>lanes.some(k=>k.id===t.id+1));
      const choices=above.length?above:roomy;
      if(choices.length)s.dest=(choices.find(t=>t.id===row)||pick(choices)).id;
      else kind=s.kind='burst';
    }
    const t=tracks[s.dest],range=t.max-t.min;
    s.toX=safe(s.dest,t.min+rand(.2,.8)*range);
    if(kind==='stroll')s.toX=safe(row,x+pick([-1,1])*rand(60,150));
    if(kind==='nap')s.toX=safe(row,x+rand(-72,53));
    if(kind==='sniff')s.toX=safe(row,x+face*rand(13,33));
    if(kind==='letter')s.toX=safe(s.dest,s.word.body?s.word.x+8:t.min+3);
    if(kind==='inspect')s.toX=safe(s.dest,t.min+2);
    if(kind==='glitch')s.toX=pulses[0][1]-4;
    if(kind==='peek'){s.p=edge();s.toX=home;photo.classList.add('hideout')}
    if(kind==='vault'){
      s.back=pick(lanes.filter(k=>k.id!==s.dest))||t;
      s.backX=safe(s.back.id,s.toX+pick([1,-1])*rand(63,211));
    }
    s.floor=t.y+(t.id?.5:0);
    if(['breach','overdrive','burst','shock','glitch','hunt','letter'].includes(kind))setupFx(s);
    if(kind==='breach'||kind==='overdrive'){
      const right=flatEnd(t),room=right-t.min;
      s.dir=s.fromX<t.min+room*.58?1:-1;
      s.reach=clamp(room*.38,38,70);
      const pad=s.reach+11,span=clamp(room*.12,14,29);
      s.gap=span;
      s.cut=s.dir>0?rand(t.min+pad,right-span):rand(t.min+span,right-pad);
      // On wide screens, prefer the clear space to the right of the profile.
      if(!t.id&&room>410)s.cut=clamp(s.cut,t.min+room*.56,right-(s.dir>0?span:pad));
      s.toX=s.cut-s.dir*s.reach;
      s.below=lanes.find(k=>k.id===t.id+1)||t;
      s.landX=safe(s.below.id,s.cut+s.dir*rand(12,32));
    }
    if(['burst','hunt','shock'].includes(kind)){
      s.dir=s.fromX<t.min+range*.52?1:-1;
      s.toX=safe(s.dest,t.min+range*(s.dir>0?.25:.75));
      s.reach=Math.min(79,range*.5);
    }
    if(trick)prepareTrick(s);
    s.toY=ground(s.dest,s.toX);
    s.sparks=Array.from({length:48},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);
    s.char=pick(['0','1']);
    scene=s;lastGroup=group;lastOf[group]=kind;firstDay=false;
    rex.dataset.life=kind;rex.dataset.group=group;
  }
  function flatEnd(t){return t.id===0&&pulses.length?pulses[0][0]-14:t.max}
  function live(dt){
    if(!scene)newScene();
    if(!scene)return false;
    const s=scene;
    const spill=Math.max(0,s.elapsed+dt-s.duration);
    s.elapsed=Math.min(s.elapsed+dt,s.duration);
    const p=s.elapsed/s.duration;
    const tired=s.group==='rest';
    mood.energy=unit(mood.energy+dt*(tired?.135:s.group==='explore'?-.035:-.082));
    mood.curiosity=unit(mood.curiosity+dt*(tired?.11:s.group==='explore'?-.09:.02));
    mood.hunger=unit(mood.hunger+dt*(s.kind==='hunt'?-.25:.032));
    mood.mischief=unit(mood.mischief+dt*(s.group==='trouble'?-.17:.055));
    mood.alert=unit(mood.alert-dt*.035);
    if(s.clear)s.clear();
    aside.style.display='none';
    switch(s.kind){
      case 'peek': peek(s,p);break;
      case 'vault': parkour(s,p);break;
      case 'breach':case 'overdrive':breakRule(s,p);break;
      case 'letter': letter(s,p);break;
      case 'glitch': glitch(s,p);break;
      case 'hunt':case 'burst':case 'shock': targets(s,p);break;
      default: if(s.play)s.play(s,p);else quiet(s,p);
    }
    if(p>=1){
      row=visible(tracks[row])?row:s.dest;
      x=safe(row,x);y=ground(row,x);interrupt();
      if(spill>0)newScene();
      if(scene)scene.elapsed=spill;
    }
    return true;
  }
  // Keep the existing time budgets. Interleave the new games with familiar ones.
  const stories={shadow,synthesis,plane,invert,meteor,nest};
  const tricks={swing,tunnel,fishing,twin,sneeze,shortCircuit,...stories};
  const menus={
    rest:['sneeze','fishing','nest'],explore:['swing','tunnel','plane','invert'],
    trouble:['twin','shortCircuit','shadow','synthesis'],rare:['meteor']
  };
  const played=new Set();
  function flatLanes(lanes,span){
    return lanes.filter(t=>flatEnd(t)-t.min>=span&&t.y-scrollY>=43);
  }
  function available(kind,lanes){
    const top=lanes[0].id===0;
    switch(kind){
      case 'plane':return launchRails(lanes).length>0;
      case 'invert':return top&&tracks[0].y-scrollY>=33&&flatEnd(tracks[0])-tracks[0].min>=19;
      case 'meteor':case 'nest':case 'shadow':case 'synthesis':return flatLanes(lanes,68).length>0;
      case 'swing':return top&&tracks[0].max-tracks[0].min>65&&tracks[0].y-scrollY>=35;
      case 'tunnel':return flatLanes(lanes,28).length>1;
      case 'fishing':return lanes.some(t=>t.max-t.min>=44&&t.y-scrollY>=42&&
        lanes.some(b=>b.id===t.id+1&&b.y-t.y<590));
      case 'twin':return flatLanes(lanes,76).length>0;
      default:return flatLanes(lanes,49).length>0;
    }
  }
  function nextTrick(group,lanes,duration){
    if(!menus[group]||duration<3.3)return;
    const menu=menus[group];
    if(menu.every(k=>played.has(k)||!available(k,lanes))){
      if(tricks[lastOf[group]]||Math.random()<.47)return;
      menu.forEach(k=>played.delete(k));
    }
    const ready=menu.filter(k=>!played.has(k)&&available(k,lanes));
    if(!ready.length)return;
    const k=eggStage<3&&!eggSeen&&ready.includes('nest')?'nest':pick(ready);
    played.add(k);return k;
  }
  function prepareTrick(s){
    const {kind,lanes}=s;
    s.play=tricks[kind];
    let rail;
    if(stories[kind]){
      rail=planStory(s);
    }else if(kind==='swing'){
      rail=tracks[0];
      const end=flatEnd(rail),room=end-rail.min;
      // On a phone take in a few clock steps, both ends on low levels.
      const start=rail.min+2;
      const nearProfile=innerWidth>600&&end-154<570;
      s.right=room>=110&&!nearProfile?end:W-3;
      s.left=Math.max(start,s.right-154);
      for(const [a,b] of pulses){
        if(s.left>=a-2&&s.left<b+3)s.left=b+3;
      }
      // Leave the first profile line clear even at tablet widths.
      const range=document.createRange();
      range.selectNodeContents(document.querySelector('.profile-details p'));
      const obstacle=[...range.getClientRects()].filter(r=>r.right+scrollX-left>s.left-6)
        .reduce((limit,r)=>Math.min(limit,r.top+scrollY-rail.y),90);
      s.depth=clamp(obstacle-16,15,43);
      s.center=(s.left+s.right)/2;
      s.toX=safe(0,s.center-10);
      s.bottom=rail.y+67;
    }else if(kind==='fishing'){
      const options=lanes.filter(t=>t.max-t.min>=44&&t.y-scrollY>=42&&
        lanes.some(b=>b.id===t.id+1&&b.y-t.y<590));
      rail=pick(options);
      s.bottom=tracks[rail.id+1].y+.5;
      s.toX=safe(rail.id,rail.max-27);
    }else if(kind==='tunnel'){
      const open=flatLanes(lanes,28);
      rail=open.find(t=>t.id===row)||pick(open);
      s.exit=pick(open.filter(t=>t!==rail));
      s.toX=mix(rail.min,flatEnd(rail),rand(.22,.78));
      s.exitX=mix(s.exit.min,flatEnd(s.exit),rand(.22,.78));
    }else{
      const open=flatLanes(lanes,kind==='twin'?76:49);
      rail=open.find(t=>t.id===row)||pick(open);
      const end=flatEnd(rail),space=end-rail.min;
      s.dir=x<(end+rail.min)/2?1:-1;
      if(kind==='twin'){
        s.toX=s.dir>0?rail.min+30:end-30;
        s.run=Math.min(space-34,164);
      }else{
        s.run=Math.min(space-22,kind==='sneeze'?92:129);
        s.toX=(s.dir>0?end-20:rail.min+20);
      }
    }
    s.dest=rail.id;s.floor=rail.y+(rail.id?.5:0);
    setupFx(s);
  }
  function ellipse(cx,cy,w,h,color){
    if(w<=0||h<=0)return;
    ctx.beginPath();ctx.ellipse(cx,cy,w,h,0,0,TAU);ctx.fillStyle=color;ctx.fill();
  }
  function swing(s,p){
    if(p<.18){travel(s,p/.18);return}
    row=0;face=1;
    const t=unit((p-.18)/.56),reach=smooth(t/.19);
    const wave=Math.sin(t*TAU*1.5),span=s.right-s.left;
    const grip=s.center+span*.235*wave*reach;
    const drop=reach*s.depth*(1-.26*wave*wave)*(1-smooth((t-.86)/.14));
    const py=s.floor+drop;
    const snap=unit((p-.74)/.18);
    if(p<.92){
      const spring=-8*Math.sin(snap*TAU*1.5)*(1-snap);
      const tension=py+spring;
      ctx.save();
      ctx.globalAlpha=smooth(t/.09)*(1-smooth((p-.84)/.08));
      ctx.fillStyle='white';ctx.fillRect(s.left,s.floor-12,span,14);
      ctx.beginPath();ctx.moveTo(s.left,s.floor);
      ctx.bezierCurveTo(s.left+span*.17,s.floor,grip-span*.19,tension,grip,tension);
      ctx.bezierCurveTo(grip+span*.19,tension,s.right-span*.17,s.floor,s.right,s.floor);
      ctx.strokeStyle='#a5a7ab';ctx.lineWidth=1.5;ctx.stroke();
      ctx.restore();
    }
    if(p<.74){
      // Pivot around the mouth at (11,-10) in local CSS pixels.
      const angle=reach*(36+wave*27)*Math.PI/180;
      x=mix(s.toX,grip-11*Math.cos(angle)-10*Math.sin(angle),reach);
      y=mix(s.toY,py+10*Math.cos(angle)-11*Math.sin(angle),reach);
      paint(7,angle*180/Math.PI);
    }else{
      const u=unit((p-.74)/.22);
      const end=safe(0,s.left+13);
      x=mix(s.center-14.8,end,u);
      y=mix(s.floor+1.6,ground(0,end),u)-Math.min(34,s.floor-21)*4*u*(1-u);
      paint(u<1?4:7,36+324*smooth(u),.21*Math.sin(Math.PI*unit((p-.96)/.04)));
    }
  }
  function tunnel(s,p){
    if(p<.17){travel(s,p/.17);return}
    const out=p>=.5;
    if(out&&!s.switched){
      s.switched=true;s.floor=s.exit.y+(s.exit.id?.5:0);setupFx(s);
    }
    row=out?s.exit.id:s.dest;
    x=out?s.exitX:s.toX;y=tracks[row].y;
    const u=out?(p-.5)*2:(p-.17)/.33;
    const hole=smooth(u/.22)*(1-smooth((u-.76)/.24));
    ellipse(x,s.floor,15*hole,3.4*hole,'#a3a9b2');
    ellipse(x,s.floor,13*hole,2.55*hole,'#25272a');
    if(!out){
      const digging=unit(u/.47);
      face=1;
      const scoop=Math.sin(digging*Math.PI*6);
      for(let i=0;i<14&&u<.63;i++){
        const [a,b,c]=s.sparks[i],age=unit((u-a*.4)/.21);
        ctx.fillStyle=i%4?'#969da4':'#ec862d';
        const size=2.7*Math.sin(age*Math.PI);
        ctx.fillRect(x-5-age*(6+20*b),y-(7+c*9)*4*age*(1-age),size,size);
      }
      y+=18*smooth((u-.41)/.31);
      paint(4,12+17*scoop,.14*(1-scoop));
    }else{
      const peek=smooth((u-.08)/.14)-smooth((u-.38)/.09);
      const leap=unit((u-.48)/.39);
      y+=18*(1-smooth(leap*4))-11*peek-18*Math.sin(leap*Math.PI);
      face=u<.3?1:-1;
      paint(leap>0&&leap<1?1:7,0,.24*Math.sin(Math.PI*unit((u-.87)/.13)));
    }
    const under=clamp(y-s.floor,0,18);
    rex.style.clipPath='inset(-3px -3px '+under+'px -3px)';
    rex.style.opacity=under>=17?'0':'';
  }
  function fishing(s,p){
    if(p<.18){travel(s,p/.18);return}
    row=s.dest;face=1;x=s.toX;y=s.toY;
    const cast=smooth((p-.2)/.19),pull=smooth((p-.57)/.20);
    const tug=Math.sin(5*TAU*unit((p-.455)/.135))*Math.sin(Math.PI*unit((p-.455)/.135));
    const lift=Math.sin(Math.PI*pull);
    const hold=smooth((p-.18)/.06)*(1-smooth((p-.8)/.09));
    paint(7,7*cast+6*tug-22*lift,.17*hold);
    ctx.save();ctx.globalAlpha=hold;
    const tip=W+5,top=y-19+3*tug-7*lift;
    const hook=mix(top+3,s.bottom-3,cast*(1-pull))+3*tug;
    ctx.beginPath();ctx.moveTo(x+5,y-5);
    ctx.quadraticCurveTo(x+20,y-28-9*lift,tip,top);
    ctx.strokeStyle='#484e54';ctx.lineWidth=1.6;ctx.stroke();
    trace([[tip,top],[tip,hook]],1,'#99a1ac',1);
    ctx.beginPath();ctx.arc(tip-2,hook,2,0,Math.PI);
    ctx.strokeStyle='#7d8690';ctx.lineWidth=1.1;ctx.stroke();
    if(p>.38&&p<.59){
      const ripple=((p-.38)*14)%1;
      ctx.globalAlpha=1-ripple;
      ellipse(tip,s.bottom,4+11*ripple,1.8*ripple,'#92b6de');
    }
    ctx.restore();
    if(p>.52&&p<.925){
      const toss=unit((p-.77)/.15);
      const bx=mix(tip,x+10,toss),by=mix(hook-6,y-8,toss)-17*Math.sin(toss*Math.PI);
      ctx.save();ctx.globalAlpha=smooth((p-.52)/.05)*(1-smooth((p-.9)/.025));
      ctx.font='bold 14px Menlo,monospace';ctx.textAlign='center';ctx.fillStyle='#dd6b13';
      ctx.fillText(s.char,bx,by);ctx.restore();
    }
    if(p>.92)paint(7,10*Math.sin((p-.92)*25*Math.PI));
  }
  function twin(s,p){
    if(p<.16){travel(s,p/.16);return}
    row=s.dest;
    if(!s.buddy){
      const mini=rex.cloneNode(true);
      mini.removeAttribute('data-life');mini.removeAttribute('data-group');
      mini.classList.add('mini');stage.append(mini);s.buddy=mini;
    }
    const d=s.dir;
    const strideAt=t=>{
      const a=unit((t-.24)/.32),h=unit((t-.34)/.13);
      const pos=s.toX+d*s.run*smooth(a);
      const frame=h>0&&h<1?1:a<=0||a>=1?7:Math.floor(a*22)%7;
      return [pos,s.toY-19*Math.sin(Math.PI*h),frame];
    };
    const [px,py,i]=strideAt(p);
    x=px;y=py;face=p>.67?-d:d;
    const startled=unit((p-.68)/.11);
    y-=8*Math.sin(Math.PI*startled);
    paint(i,p>.77?-12:0);
    if(p>.69&&p<.84)say('!',x,y+1,Math.sin(Math.PI*(p-.69)/.15));
    const [bx,by,j]=strideAt(p-.078);
    const emerge=smooth((p-.17)/.08),escape=unit((p-.76)/.22);
    const mx=mix(bx-24*d*emerge,s.toX-d*25,escape*escape);
    const my=by-8*Math.sin(Math.PI*unit((p-.728)/.09));
    const scale=.69*emerge*(1-smooth((p-.93)/.05));
    const sprite=s.buddy.children[escape?Math.floor(escape*20)%7:j];
    if(!sprite.classList.contains('shown')){
      s.buddy.querySelector('.shown')?.classList.remove('shown');
      sprite.classList.add('shown');
    }
    s.buddy.style.transform='translate('+(mx-12.75)+'px,'+(my-18)+'px) scale('+(scale*(p>.74?-d:d))+','+scale+')';
  }
  function sneeze(s,p){
    if(p<.20){travel(s,p/.20);return}
    row=s.dest;face=s.dir;
    const inhale=Math.sin(Math.PI*unit((p-.2)/.15))*.5+Math.sin(Math.PI*unit((p-.35)/.18));
    const sneeze=unit((p-.515)/.11),kick=Math.sin(Math.PI*sneeze);
    const slide=unit((p-.54)/.29),distance=1-(1-slide)**3;
    x=s.toX-face*s.run*distance;y=s.toY-7*kick;
    paint(kick>.3?4:7,28*kick-24*inhale-9*Math.sin(Math.PI*slide),.19*inhale+.25*kick);
    if(inhale>.12){
      for(let i=0;i<3;i++){
        const a=12+(1-inhale)*9;
        trace([[x+face*a,y-14+i*4],[x+face*(a+4),y-16+i*5]],1,'#879bad',1);
      }
    }
    const gust=unit((p-.535)/.18);
    if(gust>0&&gust<1){
      ctx.save();ctx.globalAlpha=1-gust*gust;
      for(let i=0;i<11;i++){
        const [a,b,c]=s.sparks[i],r=(2+c*4)*Math.sin(Math.PI*gust);
        const cx=s.toX+face*(10+gust*(8+18*b));
        ellipse(cx,s.toY-11+gust*(a-.5)*26,r,r*.78,i%3?'#c7d8e3':'#96b2c5');
      }
      ctx.restore();
    }
    if(slide>0&&slide<1){
      for(let i=0;i<3;i++){
        const a=x+face*(7+i*5);
        trace([[a,y-2-i*3],[a+face*17*(1-slide),y-2-i*3]],1,'#9aa4af',1);
      }
    }
    if(p>.85)paint(7,7*Math.sin((p-.85)*TAU*12)*(1-smooth((p-.85)/.15)));
  }
  function shortCircuit(s,p){
    if(p<.18){travel(s,p/.18);return}
    row=s.dest;
    const d=s.dir,cut=s.toX+11*d,base=s.floor;
    const bite=smooth((p-.21)/.09)-smooth((p-.31)/.06);
    const jolt=unit((p-.31)/.245),hot=jolt>0&&jolt<1;
    const run=unit((p-.62)/.32);
    const flicker=hot&&jolt<.68&&Math.sin(jolt*TAU*3)>-.3;
    x=s.toX-d*s.run*run+d*(hot?1.2*Math.sin(jolt*TAU*13):0);
    y=s.toY-(hot?13*Math.sin(Math.PI*jolt)+Math.sin(39*jolt)*1.6:0);
    face=p<.61?d:-d;
    paint(run>0&&run<1?Math.floor(run*28)%7:7,43*bite+(hot?9*Math.sin(43*jolt):0),.21*bite);
    const size=8*smooth((p-.29)/.055)*(1-smooth((p-.72)/.18));
    if(size>.01){
      ctx.fillStyle='white';ctx.fillRect(cut-size,base-1.8,2*size,3.6);
      for(const dir of [-1,1]){
        const end=cut+dir*size;
        ellipse(end,base,1.8,1.8,'#e78121');
        if(hot){
          const bolt=[[end,base],[end+dir*4,base-6],[end-dir*2,base-9],[x+d*10,y-9]];
          trace(bolt,1,'#6792c6',2.4);trace(bolt,1,'#d9f9ff',1);
        }
      }
    }
    if(!s.bones){
      s.bones=document.createElementNS('http://www.w3.org/2000/svg','g');
      s.bones.innerHTML='<path d="M6 25L15 27L26 25L33 16M16 24L17 28M21 23L22 28M26 22L27 26M17 28L15 33H18M24 28L26 34H29" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/><path fill="white" d="M32 15Q32 8 40 11H48V16H39L37 18Z"/><circle cx="36" cy="13" r="2" fill="#222"/>';
      poses[7].append(s.bones);
    }
    s.bones.style.display=flicker?'':'none';
    if(hot){
      for(let i=0;i<6;i++){
        const a=TAU*(i/6+jolt*.23),r=13+3*Math.sin(i+27*jolt);
        const at=k=>[x+k*Math.cos(a),y-8+k*Math.sin(a)];
        trace([at(r),at(r+4)],1,i%2?'#ee8c23':'#709cd0',1.5);
      }
    }
    smoke(s,cut,base-6,(p-.44)/.36);
    if(run>0&&run<1){
      for(let i=0;i<9;i++){
        const age=(run*3+i/9)%1;
        const px=x+d*(11+Math.min(age,run*3)*26);
        ellipse(px,y-7-age*16,3*(1-age),3*(1-age),i%2?'#505459':'#83898f');
      }
    }
  }

  // A stage number is the only progress saved. Count the visit once the
  // animation was actually seen, including on a reload but not on tab focus.
  const eggKey='tongkai.dino.egg.v1';
  function readEgg(){
    try{return [0,1,2,3][Number(localStorage.getItem(eggKey))]||0}
    catch{return 0}
  }
  let eggStage=readEgg(),eggSeen=false;
  function saveEgg(s){
    s.seen=true;
    if(eggSeen)return;
    eggSeen=true;
    const next=Math.min(3,eggStage+1);
    try{localStorage.setItem(eggKey,String(Math.max(next,readEgg())))}
    catch{eggStage=next;eggSeen=false}
  }
  function launchRails(lanes){
    return lanes.filter(t=>t.y-scrollY>=42&&flatEnd(t)-t.min>=18&&
      lanes.some(b=>b.id===t.id+1&&b.y-t.y<620&&b.max-b.min>=52));
  }
  function planStory(s){
    const {kind,lanes}=s;
    if(kind==='plane'){
      const rail=pick(launchRails(lanes)),end=flatEnd(rail);
      s.landing=tracks[rail.id+1];s.bottom=s.landing.y;
      s.toX=Math.max(rail.min,end-37);
      s.finish=s.landing.max-Math.min(100,(s.landing.max-s.landing.min)*.62);
      return rail;
    }
    if(kind==='invert'){
      const rail=tracks[0],end=flatEnd(rail);
      s.run=Math.min(200,end-rail.min);
      s.toX=end-s.run;
      return rail;
    }
    const open=flatLanes(lanes,68);
    const rail=open.find(t=>t.id===row)||pick(open);
    const limit=flatEnd(rail),span=limit-rail.min;
    s.run=Math.min(span-4,kind==='synthesis'?128:kind==='nest'?154:198);
    s.toX=clamp(x-s.run*.35,rail.min+2,limit-s.run-2);
    if(kind==='meteor')s.toX+=s.run*.68;
    if(kind==='nest'){
      s.stage=eggStage;
      rex.dataset.egg=['whole','crack','hatch','little'][s.stage];
    }
    return rail;
  }
  function partner(s,px,py,dir,frame,sx,sy,opacity,shade){
    if(!s.buddy){
      const copy=rex.cloneNode(true);
      copy.removeAttribute('data-life');copy.removeAttribute('data-group');copy.removeAttribute('data-egg');
      copy.classList.add('mini');
      if(shade){
        copy.style.color='#758390';
        for(const eye of copy.querySelectorAll('.eye'))eye.style.display='none';
      }
      stage.insertBefore(copy,aside);s.buddy=copy;
    }
    const el=s.buddy,pose=el.children[frame];
    if(!pose.classList.contains('shown')){
      el.querySelector('.shown')?.classList.remove('shown');pose.classList.add('shown');
    }
    el.style.opacity=opacity;
    el.style.transform='translate('+(px-12.75)+'px,'+(py-18)+'px) scale('+dir*sx+','+sy+')';
  }
  function strideFrame(t){return t>0&&t<1?Math.floor(t*28)%7:7}
  function shadow(s,p){
    if(p<.15){travel(s,p/.15);return}
    row=s.dest;
    const away=smooth((p-.27)/.31),chase=smooth((p-.47)/.31);
    const jump=unit((p-.68)/.17),squash=Math.sin(Math.PI*unit((p-.85)/.07));
    const slip=smooth((p-.53)/.13);
    const run=s.run*.78;
    const target=s.toX+run;
    const mx=s.toX+run*away+s.run*.19*Math.sin(slip*Math.PI);
    const rise=smooth((p-.19)/.10)*(1-smooth((p-.78)/.07));
    const spread=1-smooth((p-.89)/.11);
    partner(s,mx,s.toY,slip>.5?-1:1,strideFrame(away),1+.4*(1-rise),.10+.76*rise,
      .63*smooth((p-.15)/.07)*spread,true);
    x=mix(s.toX,target,chase);y=s.toY-20*4*jump*(1-jump);face=1;
    paint(jump>0&&jump<1?1:strideFrame(chase),p>.86?14:0,squash*.32);
    if(p>.32&&p<.47)say('?!',x+6,y+1,Math.sin((p-.32)/.15*Math.PI));
  }
  // Six pixel rows and a pair of alternating feet survive synthesis.
  const tiny=['     #### ','    ## ## ','    ##### ','#  ###    ','##### #   ',' ###      '];
  function tinyRex(cx,base,dir,frame){
    ctx.save();ctx.translate(Math.round(cx),Math.round(base));ctx.scale(dir,1);
    ctx.fillStyle='#202123';
    const rows=tiny.concat(frame%2?['  # #     ',' ## ##    ']:[' #  #     ',' #   #    ']);
    rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='#')ctx.fillRect(i-5,j-8,1.15,1.15)});
    ctx.restore();
  }
  function synthesis(s,p){
    if(p<.14){travel(s,p/.14);return}
    row=s.dest;
    const box=s.toX+s.run*.48;
    const forward=smooth((p-.20)/.27),back=smooth((p-.62)/.27);
    x=s.toX+s.run*(forward-back);y=s.toY;face=p<.55?1:-1;
    const pos=x-box,gate=smooth((p-.14)/.07)*(1-smooth((p-.88)/.11));
    const mini=pos>0;
    const frame=strideFrame(p<.55?forward:back);
    paint(frame,p>.89?-12:0);
    rex.style.opacity=String(smooth((-pos-2)/10));
    if(mini){
      ctx.save();ctx.globalAlpha=smooth((pos-4)/7);
      tinyRex(x,y,face,frame);ctx.restore();
    }
    ctx.save();ctx.globalAlpha=gate;ctx.translate(Math.round(box),Math.round(y));ctx.scale(gate,gate);
    ctx.fillStyle='#f0f4fa';ctx.fillRect(-12,-24,24,24);
    ctx.strokeStyle='#556c89';ctx.lineWidth=1.35;ctx.strokeRect(-12,-24,24,24);
    // Tiny logic symbol and the sweep of the active column.
    ctx.fillStyle='#506685';ctx.fillRect(-8,-17,5,1);ctx.fillRect(-8,-11,5,1);ctx.fillRect(5,-14,4,1);
    ctx.beginPath();ctx.moveTo(-4,-19);ctx.lineTo(0,-19);ctx.arc(0,-13.5,5.5,-Math.PI/2,Math.PI/2);ctx.lineTo(-4,-8);ctx.closePath();ctx.stroke();
    if(Math.abs(pos)<14){
      ctx.fillStyle='rgba(65,132,214,.45)';ctx.fillRect(clamp(pos,-11,9),-23,2,22);
    }
    ctx.restore();
    if(p>.47&&p<.61)say('?',x,y+11,Math.sin(Math.PI*(p-.47)/.14));
  }
  function invert(s,p){
    if(p<.17){travel(s,p/.17);return}
    row=0;
    const turn=unit((p-.18)/.14),returning=unit((p-.74)/.18);
    const run=smooth((p-.32)/.39);
    const angle=180*(smooth(turn)+smooth(returning));
    const flipped=turn===1&&returning===0;
    x=s.toX+s.run*run;y=s.toY+Math.sin(Math.PI*turn)*3-10*Math.sin(Math.PI*returning);
    face=flipped?-1:1;
    paint(strideFrame(run),flipped?-angle:angle,.25*Math.sin(Math.PI*unit((p-.92)/.08)));
    if(p>.67&&p<.76)say('?',x,y+1,Math.sin(Math.PI*(p-.67)/.09));
  }
  function plane(s,p){
    if(p<.14){travel(s,p/.14);return}
    row=s.dest;face=1;
    const fold=smooth((p-.2)/.16),launch=unit((p-.37)/.52);
    const tear=smooth((p-.15)/.07)*(1-smooth((p-.35)/.12));
    ctx.fillStyle='white';ctx.fillRect(s.toX-7,s.floor-1.8,27*tear,3.6);
    const lift=unit((p-.24)/.15),land=unit((p-.86)/.12);
    const bank=smooth((launch-.46)/.21);
    const right=W+1,edgeX=mix(s.toX,right,smooth(launch/.33));
    const descent=smooth((launch-.28)/.45);
    const ax=mix(edgeX,s.finish,smooth((launch-.73)/.27));
    const ay=mix(s.toY,s.bottom-10,descent)-6*fold-14*Math.sin(Math.PI*launch);
    if(p<.37){
      x=s.toX;y=s.toY-5*lift-14*Math.sin(Math.PI*lift);
      paint(7,19*Math.sin(Math.PI*unit((p-.14)/.11)));
    }else{
      const tilt=12*Math.sin(TAU*launch)-8;
      face=bank>.5?-1:1;
      x=Math.min(W-1,ax);y=mix(ay-1,s.landing.y,land)-11*4*land*(1-land);
      paint(land>0&&land<1?4:7,tilt*(1-land),.17*Math.sin(Math.PI*unit((p-.98)/.02)));
      if(p>=.89)row=s.landing.id;
    }
    ctx.save();ctx.translate(ax,ay);
    ctx.rotate(.38*Math.sin(TAU*launch)-.08);
    ctx.scale((1-2*bank)*(1-.44*Math.sin(Math.PI*launch)),1);
    ctx.globalAlpha=smooth((p-.16)/.06)*(1-smooth((p-.86)/.1));
    ctx.lineWidth=1;ctx.lineJoin='round';ctx.strokeStyle='#526d96';
    const polygon=(pts,color)=>{
      ctx.fillStyle=color;ctx.beginPath();for(const [a,b] of pts)ctx.lineTo(a,b*fold);
      ctx.closePath();ctx.fill();ctx.stroke();
    };
    polygon([[-16,-3],[18,-2],[-4,8],[-5,3]],'#f3f8ff');
    polygon([[-5,3],[-4,8],[18,-2]],'#7292be');
    polygon([[-5,3],[18,-2],[-11,5]],'#c0d5ee');
    ctx.restore();
  }
  function meteor(s,p){
    if(p<.14){travel(s,p/.14);return}
    row=s.dest;
    const impact=s.toX+9,base=s.toY;
    const fall=unit((p-.22)/.29),bounce=unit((p-.51)/.14),kick=unit((p-.82)/.16);
    const run=smooth((p-.28)/.21),back=smooth((p-.62)/.19);
    const turn=unit((p-.50)/.09);
    x=s.toX-s.run*.64*(run-back);
    y=base-6*Math.sin(turn*Math.PI)-5*Math.sin(Math.PI*unit((p-.785)/.085));
    face=p<.28||p>.545?1:-1;
    const pose=strideFrame(p<.56?run:back);
    paint(pose,p<.28?-24:p>.78?20*Math.sin(kick*TAU):0);
    if(p>.2&&p<.32)say('!',x-4,y+1,Math.sin(Math.PI*(p-.2)/.12));
    if(p>.55&&p<.68)say('?',x+8,y+1,Math.sin(Math.PI*(p-.55)/.13));
    if(p<.17||p>.98)return;
    const radius=2+8*(1-smooth((fall-.63)/.37));
    const cx=impact+Math.min(90,W-impact-8)*(1-fall)+kick*79;
    const cy=base-radius-(1-fall)*Math.min(66,base-14)-8*4*bounce*(1-bounce)-kick*57;
    ctx.save();ctx.globalAlpha=smooth((p-.17)/.055)*(1-smooth((p-.92)/.06));
    ctx.translate(cx,cy);
    if(fall<1){
      for(let i=0;i<3;i++){
        const k=(radius-2)/8;
        trace([[0,0],[k*(24+i*5),k*(-13-i*7)]],1,['#a4b5c7','#6382a4','#d7e2ee'][i],1+i);
      }
    }
    ctx.rotate(fall*7+kick*12);ctx.scale(radius/10,radius/10);
    ctx.fillStyle='#404a59';ctx.beginPath();
    for(const [a,b] of [[-10,2],[-7,-6],[1,-10],[8,-7],[10,2],[5,9],[-4,9]])ctx.lineTo(a,b);
    ctx.closePath();ctx.fill();ellipse(-3,-3,3,2.5,'#a4afbc');ellipse(4,2,2,2,'#77869b');
    ctx.restore();
    if(bounce>0&&bounce<1)for(let i=0;i<6;i++){
      const [a,b]=s.sparks[i];ctx.fillStyle='#94a1b1';
      ctx.fillRect(impact+(a-.5)*36*bounce,base-(4+9*b)*4*bounce*(1-bounce),2,1);
    }
  }
  function nest(s,p){
    if(p<.14){travel(s,p/.14);return}
    row=s.dest;
    const origin=s.toX+23,base=s.toY;
    const stage=s.stage,baby=stage>=2;
    const sit=smooth((p-.24)/.14)-smooth((p-.45)/.11);
    const settle=unit((p-.24)/.14),startle=unit((p-.45)/.11);
    const lead=baby?smooth((p-.66)/.30):0;
    const walk=s.run-40;
    x=s.toX+22*sit+lead*walk;
    y=base-6*sit-11*Math.sin(Math.PI*settle)-11*Math.sin(Math.PI*startle);
    face=1;
    if(baby&&p>=.50){
      face=p<.60||p>.92?-1:1;
      x+=40*smooth((p-.50)/.12);
      y-=15*Math.sin(Math.PI*unit((p-.50)/.12));
    }
    paint(strideFrame(lead),p>.17&&p<.24?17:0,.23*sit);
    if(p>.63&&!s.seen)saveEgg(s);
    const crack=stage>=1?smooth((p-.43)/.12):0;
    const hatch=baby?unit((p-.56)/.12):0;
    const sway=Math.sin(p*87)*Math.sin(Math.PI*unit((p-.4)/.23));
    ctx.save();ctx.translate(origin,base);ctx.rotate(.19*sway);
    ctx.globalAlpha=smooth((p-.14)/.075)*(1-smooth((p-(baby?.57:.86))/.12));
    ctx.lineWidth=1.25;ctx.strokeStyle='#395476';ctx.fillStyle='#edf4ff';
    ctx.beginPath();ctx.moveTo(-6,-6);ctx.bezierCurveTo(-6,-16,4,-20,6,-7);
    ctx.bezierCurveTo(8,1,-6,3,-6,-6);ctx.fill();ctx.stroke();
    ellipse(-2,-10,1.5,1.7,'#7693bc');ellipse(3,-6,1.6,1.3,'#819fc2');
    ellipse(-2,-4,1,1,'#5475a2');
    if(crack)trace([[0,-15],[-1,-11],[1,-9],[-2,-7],[1,-5],[0,-2]],crack,'#344863',1.3);
    ctx.restore();
    if(!baby){
      if(p>.57&&p<.84)paint(7,17*Math.sin(Math.PI*(p-.57)/.27));
      return;
    }
    if(!hatch)return;
    const follow=smooth((p-.69)/.29);
    const cx=origin+follow*(walk-3);
    const cy=base-16*Math.sin(Math.PI*hatch)-3*Math.abs(Math.sin(follow*Math.PI*3));
    partner(s,cx,cy,1,strideFrame(follow),.56,.56,smooth(hatch*3)*(1-smooth((p-.95)/.05)),false);
    if(hatch<1)for(const d of [-1,1]){
      const ex=origin+d*12*hatch,ey=base-9-10*Math.sin(Math.PI*hatch);
      trace([[ex-2,ey],[ex,ey-2],[ex+2,ey]],1,'#728caf',1.35);
    }
  }

  function quiet(s,p){
    if(p<.32){travel(s,p/.32,'walk');return}
    face=s.kind==='inspect'?-1:s.dir;
    if(s.kind==='nap'){
      if(p>.39&&p<.92){paint(8);return}
      paint(7,0,.32*Math.sin(Math.PI*unit((p-.32)/.07)));return;
    }
    if(s.kind==='stroll'&&p>.58){
      const stop=safe(row,s.toX-s.dir*67);
      x=mix(s.toX,stop,smooth((p-.58)/.39));face=Math.sign(stop-s.toX)||face;
      y=ground(row,x);paint(p>.95?7:Math.floor(s.elapsed*8)%7);return;
    }
    if(s.kind==='sniff'&&p>.78)face=-s.dir;
    const bend=Math.sin(Math.PI*unit((p-.41)/.32));
    paint(7,(s.kind==='inspect'?-17:14)*bend+3*Math.sin(p*36),.13*bend);
  }
  function peek(s,p){
    const dest=s.p.x-17;
    if(p<.24)arc(s.fromX,s.fromY,dest,s.p.y,p/.24,20);
    else if(p<.79){
      const out=smooth((p-.28)/.055)-smooth((p-.45)/.045)+smooth((p-.54)/.045)-smooth((p-.73)/.04);
      face=1;x=dest+14*out;y=s.p.y-(p>.5?14:0)+Math.sin(31*p);
      paint(7,-9*out);
    }else{row=0;arc(dest,s.p.y-14,home,tracks[0].y,(p-.79)/.21,18)}
  }
  function parkour(s,p){
    if(p<.25){travel(s,p/.25,'leap');return}
    const t=tracks[s.dest],j=s.back,dir=s.toX<(t.min+t.max)/2?1:-1;
    const edge=safe(t.id,s.toX+dir*Math.min(200,(t.max-t.min)*.42));
    if(p<.53){
      row=s.dest;face=dir;x=mix(s.toX,edge,smooth((p-.26)/.26));y=ground(row,x);
      paint(Math.floor(s.elapsed*19)%7);return;
    }
    if(p<.77){
      arc(edge,ground(s.dest,edge),s.backX,ground(j.id,s.backX),(p-.53)/.24,36);return;
    }
    row=j.id;x=s.backX;y=ground(row,x);face=-dir;
    paint(7,p>.84?-9:0,.26*Math.sin(Math.PI*unit((p-.77)/.045)));
  }
  // Render a short pixel plume in the mouth's coordinate system. The molten
  // core expands first, then sparks escape and the ash drifts upwards.
  function fire(s,px,py,tx,ty,p,blue=false){
    if(p<=0||p>=1)return;
    const palette=blue?['#316ad4','#2494ed','#55dcff','#dbfbff']:['#dc4721','#f77b19','#ffba22','#ffef85'];
    const u=smooth(p/.32),tail=smooth((p-.68)/.32);
    const time=s.elapsed;
    ctx.save();ctx.translate(px,py);ctx.rotate(Math.atan2(ty-py,tx-px));
    const len=Math.hypot(tx-px,ty-py);
    for(let layer=0;layer<4;layer++){
      ctx.fillStyle=palette[layer];
      for(let k=0;k<len+3;k+=1.5){
        const q=k/len;
        if(q<tail||q>u*(1-layer*.095)+.042*Math.sin(37*time+layer))continue;
        const bend=1.25*Math.sin(17*time-q*9)*q;
        const wide=(1.05+Math.sin(q*2.18)*7.5)*(.87+.14*Math.sin(35*time-q*16)+.12*Math.sin(q*34-time*21));
        const radius=Math.max(.6,wide*(1-layer*.24))*(1-tail*.6);
        ctx.fillRect(Math.round(k),Math.round(bend-radius),2.3,Math.ceil(2*radius));
      }
    }
    for(const [n,b,c,d] of s.sparks){
      const q=(n+time*(1.45+b*.95))%1;
      if(q>u||q<tail)continue;
      ctx.fillStyle=palette[Math.floor(d*3)];
      ctx.fillRect(Math.round(q*(len+6)),Math.round((c-.54)*q*29),1.5+b*2,1.4+b);
    }
    ctx.restore();
  }
  function scatter(s,px,py,t,style='ash'){
    if(t<=0||t>=1)return;
    ctx.save();
    for(let i=0;i<(style==='digits'?13:25);i++){
      const [a,b,c,d]=s.sparks[i],q=unit(t*(1+b*.6));
      const dx=(a-.5)*q*107,dy=-q*(14+52*c)+q*q*(style==='ash'?15:63);
      ctx.globalAlpha=(1-q*q)*.94;
      ctx.fillStyle=style==='blue'?['#3f79bc','#22b7d2','#5a7fa4'][i%3]:
        q>.6||i%4===1?'#79828c':i%3?'#e9731a':'#ffb441';
      if(style==='digits'){
        ctx.font='bold '+(8+Math.floor(4*d))+'px Menlo,monospace';
        ctx.fillText(a>.5?'1':'0',px+dx,py+dy);
      }else{
        ctx.save();ctx.translate(px+dx,py+dy);ctx.rotate(q*12*b);
        ctx.fillRect(-1,-1,1.4+d*3,1.4+c*2);ctx.restore();
      }
    }
    ctx.restore();
  }
  function smoke(s,px,py,t){
    if(t<=0||t>=1)return;
    ctx.save();
    for(let i=0;i<9;i++){
      const a=unit((t-i*.052)*1.92),k=s.sparks[i];
      ctx.globalAlpha=Math.sin(a*Math.PI)*.4;
      ctx.fillStyle=i%2?'#6f7981':'#a6a6a6';
      ctx.beginPath();ctx.arc(px+(k[1]-.5)*a*21,py-a*(18+k[0]*17),1.5+3*a,0,TAU);ctx.fill();
    }
    ctx.restore();
  }
  function trace(points,portion,colour,width=1.4){
    const dist=[0];
    for(let i=1;i<points.length;i++)dist.push(dist.at(-1)+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));
    const at=unit(portion)*dist.at(-1);
    ctx.beginPath();ctx.moveTo(...points[0]);
    let tip=points[0];
    for(let i=1;i<points.length;i++){
      const f=unit((at-dist[i-1])/(dist[i]-dist[i-1]));
      tip=points[i].map((n,j)=>mix(points[i-1][j],n,f));ctx.lineTo(...tip);
      if(f<1)break;
    }
    ctx.strokeStyle=colour;ctx.lineWidth=width;ctx.lineJoin='round';ctx.stroke();
    return tip;
  }
  function mend(s,p){
    if(p<=.29||p>=.985)return;
    const t=unit((p-.29)/.075),restore=smooth((p-.91)/.075);
    const half=s.gap*t*(1-restore),px=s.cut,py=s.floor;
    const a=px-half,b=px+half;
    ctx.fillStyle='white';ctx.fillRect(a,py-1.8,2*half,3.6);
    const repair=unit((p-.56)/.20);
    for(const [u,d] of [[a,-1],[b,1]]){
      if(repair<1){
        ctx.fillStyle=p<.46?'#ef7821':'#767f8a';
        ctx.fillRect(u-1.5,py-1.5,3,3);
        ctx.fillStyle='#ad8b6c';ctx.fillRect(u+d*2-1,py-.5,2,1);
      }
    }
    if(!repair)return;
    const lift=Math.min(12,s.gap*.6)*(1-restore);
    const path=[[a,py],[a+lift,py-lift],[b-lift,py-lift],[b,py]];
    ctx.save();ctx.globalAlpha=1-restore;
    trace(path,repair,'#8898a9',1.5);
    if(repair===1&&p<.93){
      const q=unit((p-.76)/.17);
      const pts=[[a-24,py],...path,[b+24,py]];
      trace(pts,q,'#a3a9ae',1.15);
    }
    ctx.restore();
  }
  function breakRule(s,p){
    const blue=s.kind==='overdrive',dir=s.dir,px=s.cut,py=s.floor;
    if(p<.16){travel(s,p/.16);return}
    row=s.dest;face=dir;
    const breath=(p-.219)/.173;
    if(p<.41){
      const lean=Math.sin(Math.PI*unit((p-.16)/.059));
      const kick=5*Math.sin(Math.PI*unit(breath));
      x=s.toX-dir*kick;y=s.toY;
      paint(p<.22?7:4,lean*-17+7,lean*.17);
      if(lean>0){
        ctx.fillStyle=blue?'#25abff':'#ff8b23';
        ctx.beginPath();ctx.arc(x+dir*13,y-13,1+lean*2,0,TAU);ctx.fill();
      }
      fire(s,x+dir*11,y-11,px,py,breath,blue);
    }
    mend(s,p);
    scatter(s,px,py,(p-.295)/.2,blue?'blue':'ash');
    smoke(s,px,py,(p-.355)/.26);
    if(p<.41)return;
    if(p<.56){
      const u=smooth((p-.425)/.133);
      x=mix(s.toX,px,u);y=s.toY;
      paint(p<.43?7:Math.floor(s.elapsed*16)%7,p>.535?15:0);return;
    }
    const b=s.below,drop=b.id!==s.dest;
    const bottom=ground(b.id,s.landX);
    if(p<.705){
      const u=unit((p-.56)/.145);
      x=mix(px,s.landX,u);y=mix(s.toY,bottom,u*u)-(drop?0:19)*4*u*(1-u);
      paint(1,360*smooth(u)+9*Math.sin(Math.PI*u));return;
    }
    row=b.id;x=s.landX;y=bottom;
    if(p<.787){paint(5,0,.4*Math.sin(Math.PI*(p-.705)/.082));return}
    face=-dir;
    if(blue){paint(p<.94?9:7);return}
    paint(7,-19*Math.sin(Math.PI*unit((p-.79)/.2)));
    if(p<.914)say('?',x,y+3,Math.sin(Math.PI*(p-.787)/.127));
  }
  function glitch(s,p){
    if(p<.23){travel(s,p/.23,'leap');return}
    row=0;face=1;x=s.toX;y=s.toY;
    const target=pulses[1][0]+5;
    if(p<.4){
      paint(4,0);fire(s,x+11,y-12,target+6,y+4,(p-.25)/.15);
      if(p>.32&&!s.glitched){s.glitched=true;glitchAt=now}
    }else{
      scatter(s,target,y,(p-.37)/.18,'digits');
      const u=unit((p-.38)/.27);
      const back=clamp(s.toX-73,tracks[0].min,s.toX);
      x=mix(s.toX,back,u);y=mix(s.toY,ground(0,back),u)-18*4*u*(1-u);
      if(u<1)paint(1,-360*u);else paint(p<.82?9:7);
      if(p>.55&&p<.95)say('Timing Violation',x,y+2,unit((.95-p)/.08));
    }
  }
  function targets(s,p){
    if(p<.22){travel(s,p/.22);return}
    row=s.dest;face=s.dir;
    const q=s.dir,px=clamp(s.toX+s.reach*q,11,W-12),py=s.toY-12;
    const hunt=s.kind==='hunt',blast=s.kind==='shock';
    if(p<(hunt?.56:.435)){
      ctx.fillStyle='#e87321';ctx.font='bold 14px Menlo,monospace';
      ctx.fillText(s.char,px-4,py+Math.sin(p*43)*2+5);
    }
    if(hunt){
      const dst=safe(row,px-q*10);
      const u=smooth((p-.29)/.28);
      x=mix(s.toX,dst,u);y=ground(row,x);
      paint(p<.29?7:p<.57?Math.floor(s.elapsed*14)%7:p<.63?4:7,p>.6?8*Math.sin(46*p):0);
      if(p>.59&&p<.86)say('+ '+s.char,x,y+2,unit((.86-p)/.06));return;
    }
    x=s.toX;y=s.toY;
    if(p<.58){
      paint(p<.305?7:4,-8);
      fire(s,x+q*11,y-11,px,py,(p-.31)/.234,blast);
    }else paint(blast&&p<.9?9:7,0);
    scatter(s,px,py,(p-.427)/.30,'digits');
    smoke(s,x+q*12,y-11,(p-.565)/.30);
    if(blast&&p>.43&&!s.motion){
      s.motion=heads.filter((_,i)=>i>0&&visible(tracks[i])).map((h,i)=>h.animate(
        [{transform:'translateY(0)'},{transform:'translateY(-6px)',offset:.27},{transform:'translateY(1px)',offset:.58},{transform:'translateY(0)'}],
        {duration:465,delay:i*87,easing:'ease-out'}));
      if(visible(tracks[0]))s.motion.push(photo.animate([
        {transform:'rotate(0)'},{transform:'rotate(-3deg)'},{transform:'rotate(2deg)'},
        {transform:'rotate(-.8deg)'},{transform:'rotate(.4deg)'},{transform:'rotate(0)'}
      ],{duration:1000,easing:'ease-out'}));
    }
  }
  // Clip the entire animation layer behind names, including wrapped bylines.
  function protectNames(width){
    const walker=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT);
    const range=document.createRange();
    let path='M-60 0H'+(width+60)+'V'+(document.documentElement.scrollHeight+80)+'H-60Z';
    for(let node; (node=walker.nextNode());){
      for(const m of node.data.matchAll(/Tongkai\s*Wu|吴同凯/gi)){
        range.setStart(node,m.index);range.setEnd(node,m.index+m[0].length);
        for(const r of range.getClientRects()){
          path+='M'+(r.left+scrollX-left-1)+' '+(r.top+scrollY)+'h'+(r.width+2)+'v'+r.height+'h-'+(r.width+2)+'Z';
        }
      }
    }
    stage.style.clipPath='path(evenodd, "'+path+'")';
  }
  let previousWord='';
  const headingWords=['BIOGRAPHY','EDUCATION','RESEARCH INTERESTS','PUBLICATIONS','SELECTED AWARDS','SERVICES'];
  function pickWord(lanes){
    const titles=[],words=[],range=document.createRange();
    function offer(node,start,length,label,id,body){
      range.setStart(node,start);range.setEnd(node,start+length);
      const boxes=range.getClientRects();
      if(boxes.length!==1)return;
      const r=boxes[0];
      if(r.top<38||r.bottom>innerHeight-8||!r.width)return;
      if(body&&r.top>node.parentElement.getBoundingClientRect().top+6)return;
      (body?words:titles).push({id,label,body,node,start,length,x:r.left+scrollX-left,y:r.top+scrollY,w:r.width,h:r.height});
    }
    for(const {id} of lanes){
      if(!id)continue;
      const node=heads[id].firstChild;
      if(node?.nodeType!==3||!headingWords.includes(node.data))continue;
      const i=node.data.indexOf('O');
      offer(node,i<0?node.length-1:i,1,node.data,id,false);
      if(node.data!=='BIOGRAPHY')continue;
      for(const para of heads[id].parentElement.querySelectorAll('p')){
        for(const text of para.childNodes){
          if(text.nodeType!==3)continue;
          for(const match of text.data.matchAll(/\b(basketball|fitness|tennis|hiking|research)\b/g)){
            offer(text,match.index,match[0].length,match[0],id,true);
          }
        }
      }
    }
    const pool=words.length&&(!titles.length||Math.random()<.46)?words:titles;
    const options=pool.filter(w=>w.label!==previousWord);
    const choice=pick(options.length?options:pool);
    if(choice)previousWord=choice.label;
    return choice;
  }
  function copyWord(s){
    const w=s.word,style=getComputedStyle(w.node.parentElement);
    const make=()=>{
      const span=document.createElement('span');
      span.className='loose';
      Object.assign(span.style,{left:w.x+'px',top:w.y+'px',height:w.h+'px'});
      stage.insertBefore(span,fx);return span;
    };
    s.mask=make();
    Object.assign(s.mask.style,{width:w.w+'px',height:(w.body?w.h:Math.min(w.h,s.toY-w.y-1))+'px',background:'white'});
    s.letter=make();
    Object.assign(s.letter.style,{fontFamily:style.fontFamily,fontSize:style.fontSize,fontWeight:style.fontWeight,
      letterSpacing:style.letterSpacing,color:style.color,lineHeight:w.h+'px',transformOrigin:'center'});
    s.letter.textContent=w.node.data.slice(w.start,w.start+w.length);
  }
  function letter(s,p){
    if(p<.24){travel(s,p/.24);return}
    row=s.dest;x=s.toX;y=s.toY;face=-1;
    const w=s.word;
    if(w.body){
      const a=w.x+7,b=w.x+w.w-7,top=w.y+3;
      if(p<.43){arc(x,y,a,top,(p-.24)/.19,8);return}
      if(p>.77){arc(b,top,x,y,unit((p-.77)/.2),10);return}
      if(!s.letter)copyWord(s);
      // A word briefly flexes like a springboard under two small steps.
      const t=unit((p-.43)/.34),phase=t*2;
      const bend=3*Math.sin(phase*TAU)*Math.sin(Math.PI*t);
      const tilt=3*(t*2-1)*Math.sin(Math.PI*t);
      x=mix(a,b,t);face=1;
      y=top+bend+tilt*(x-a-(b-a)/2)*Math.PI/180-3*Math.pow(Math.sin(phase*Math.PI),2);
      s.letter.style.transform='translateY('+bend+'px) rotate('+tilt+'deg)';
      paint(Math.floor(t*14)%7,tilt,.05*Math.max(0,bend));return;
    }
    if(p<.29||p>.93){paint(7);return}
    if(!s.letter)copyWord(s);
    const t=unit((p-.29)/.64);
    const u=t<.4?t/.4:t>.6?(1-t)/.4:1;
    const dx=s.toX-12-w.x-w.w*.5;
    const bounce=t>=.4&&t<=.6?Math.sin((t-.4)*5*Math.PI):0;
    const dy=-4*u*(1-u)*21-2*u-14*bounce;
    s.letter.style.transform='translate('+dx*u+'px,'+dy+'px) rotate('+(u*360)+'deg)';
    const nod=Math.max(0,1-Math.min(Math.abs(t-.4),Math.abs(t-.6))*24);
    y-=3*bounce;
    paint(nod>.4?5:7,-11*nod,.17*nod);
  }

  function setPose(i){
    if(i===pose)return;
    if(pose>=0)poses[pose].classList.remove('shown');
    poses[i].classList.add('shown');pose=i;
  }
  // One continuous stroke, with the final stretch of the title rule acting as a clock.
  function paintClock(){
    const age=now-glitchAt;
    const h=amplitude*(age<0?1:age<.14?1-age/.14:clamp((age-2)/.35,0,1));
    const boost=Math.round(heat*50)/50;
    if(h!==prevHeight||heatDisplay!==boost){
      heatDisplay=boost;prevHeight=h;
      line.setAttribute('d',clockPath(h,boost));
    }
  }
  function ground(i,pos){
    if(i)return tracks[i].y;
    const index=pulses.findIndex(([a,b])=>pos>=a&&pos<=b);
    return tracks[i].y-(index===1?prevHeight:index<0?0:amplitude);
  }
  // Keep feet clear of the heading and off a vertical signal edge.
  function safe(i,pos){
    const t=tracks[i];pos=clamp(pos,t.min,t.max);
    if(!i)for(const [a,b] of pulses){
      if(pos>=a-4&&pos<a+4)pos=pos<a?a-4:a+4;
      if(pos>b-4&&pos<=b+4)pos=pos>b?b+4:b-4;
    }
    return clamp(pos,t.min,t.max);
  }
  function measure(){
    const r=title.getBoundingClientRect(),w=r.width;
    const newTracks=heads.map((el,i)=>{
      const range=document.createRange();range.selectNodeContents(el);
      const edge=Array.from(range.getClientRects()).at(-1).right-r.left;
      const bottom=(i?el:title).getBoundingClientRect().bottom+scrollY;
      return {id:i,y:bottom-(i?1:2),min:Math.ceil(edge)+23,max:w-15};
    });
    left=r.left+scrollX;stage.style.left=left+'px';
    protectNames(w);
    if(w===W&&tracks.length&&newTracks.every((t,i)=>Math.abs(tracks[i].y-t.y)<.01&&tracks[i].min===t.min))return;
    resetExtra();
    const ratio=x/(W||1);
    tracks=newTracks;W=w;
    stage.style.width=W+'px';clock.style.top=tracks[0].y-14+'px';
    const available=tracks[0].max-tracks[0].min;
    const pattern=available>=340?[32,11,17,24,44,18,17,17,33,25,17]:
                  available>=172?[25,11,15,17,32,16,16]:available>=59?[18,10,13]:[];
    const span=pattern.reduce((a,b)=>a+b,0);
    let start=W-span-Math.min(28,Math.max(17,available*.10));
    pulses=[];
    for(let k=0;k<pattern.length;k+=2){
      pulses.push([start,start+pattern[k]]);start+=pattern[k]+(pattern[k+1]||0);
    }
    amplitude=available>=340?10:8;
    home=tracks[0].min+Math.min(9,Math.max(0,available*.06));
    if(tracks[row].min>tracks[row].max)row=tracks.find(t=>t.max>=t.min)?.id??0;
    x=first?(pulses.length&&!reduced.matches?Math.max(home,pulses[0][0]-151):home):safe(row,ratio*W);
    first=false;flight=null;v=0;prevHeight=-1;
    title.classList.add('play');stage.classList.add('ready');
    paintClock();y=ground(row,x);paint(7);wake();
  }
  function paint(i,tilt=0,press=0){
    const sleep=i===8;
    setPose(i);
    rex.style.visibility=tracks[row].max<tracks[row].min?'hidden':'';
    const dpr=window.devicePixelRatio||1;
    const xx=Math.round((x-12.75)*dpr)/dpr, yy=Math.round((y-18)*dpr)/dpr;
    rex.style.transform='translate('+xx+'px,'+yy+'px) scaleX('+face+') rotate('+tilt+'deg) scale('+(1+press*.35)+','+(1-press)+')';
    dream.style.display=sleep&&x<W-33?'block':'none';
    if(sleep)dream.style.transform='translate('+(x+8)+'px,'+(y-6)+'px)';
  }
  function visible(t){
    const bottom=t.y-scrollY;
    return bottom>=20&&bottom<=innerHeight-3&&t.min<=t.max;
  }
  function destination(){return tracks.find(visible)?.id??row}
  function leap(id,end,extra=0){
    end=safe(id,end);
    const bottom=ground(id,end),dy=bottom-y,dx=end-x;
    const lift=id===row?12:Math.min(48,18+Math.abs(dy)*.072);
    const apex=Math.max(19,Math.min(y,bottom)-lift-extra);
    const up=Math.sqrt(Math.max(0,y-apex)),down=Math.sqrt(Math.max(0,bottom-apex));
    const duration=clamp(Math.max((up+down)*.036,Math.abs(dx)/230),.31,1.18);
    flight={id,start:now+.068,apex,up,down,duration,from:x,end};
    if(Math.abs(dx)>2)face=Math.sign(dx);
    v=0;idleAt=null;
  }
  function fly(){
    const j=flight,p=clamp((now-j.start)/j.duration,0,1);
    if(now<j.start){paint(5,0,.17*Math.sin((j.start-now)/.068*Math.PI));return}
    // Two halves share gravity, even for jumps between unevenly spaced sections.
    const z=(j.up+j.down)*p-j.up;
    x=j.from+(j.end-j.from)*p;y=j.apex+z*z;
    if(p>=1){
      row=j.id;x=j.end;y=ground(row,x);land=now;flight=null;paint(5);return;
    }
    paint(p<.1?6:z<0?1:p<.84?4:3,clamp(z*2,-15,14)*Math.sin(Math.PI*p));
  }
  function crossPulse(goal){
    if(row||!pulses.length||Math.abs(goal-x)<2)return false;
    const dir=Math.sign(goal-x);
    for(const [a,b] of (dir>0?pulses:[...pulses].reverse())){
      const on=x>=a&&x<=b;
      const enter=dir>0?a:b,exit=dir>0?b:a;
      const edge=on?exit:enter;
      if((edge-x)*dir>=0&&(edge-x)*dir<=10&&(goal-edge)*dir>=0){
        let end=goal;
        if(Math.abs(goal-x)>60){
          end=on?exit+dir*8:(a+b)/2;
          const next=pulses.find(p=>dir>0?p[0]>exit&&p[0]-exit<28:p[1]<exit&&exit-p[1]<28);
          if(on&&next)end=(next[0]+next[1])/2;
        }
        leap(0,end);return true;
      }
    }
    return false;
  }
  function tick(stamp){
    raf=0;
    if(document.hidden||!tracks.length)return;
    const dt=last?clamp((stamp-last)/1000,0,.04):0;
    now+=dt;last=stamp;
    if(stamp-wheelAt>95)heat=Math.max(0,heat-dt*.92);
    exhaust();placeSnacks();
    if(reduced.matches){
      resetExtra();flight=null;row=0;x=home;y=tracks[0].y;face=1;v=0;
      paintClock();paint(7);return;
    }
    paintClock();
    if(special()||dash(dt)){wake();return}
    if(flight){fly();wake();return}
    if(heat<.07&&live(dt)){wake();return}
    const goal=destination();
    if(goal!==row&&now-land>.13){
      const dir=Math.sign(goal-row);
      let next=row+dir;
      while(next!==goal&&!visible(tracks[next]))next+=dir;
      const target=next===0?home:tracks[next].min+20;
      const reach=clamp(Math.abs(tracks[next].y-y)*.35+82,75,205);
      leap(next,x+clamp(target-x,-reach,reach));fly();wake();return;
    }
    const t=tracks[row];
    const goalX=safe(row,row?t.min+8:home),limit=117;
    if(now-land>.115&&crossPulse(goalX)){fly();wake();return}
    const diff=goalX-x;
    const desired=Math.abs(diff)<.8?0:Math.sign(diff)*Math.min(limit,Math.sqrt(1300*Math.max(0,Math.abs(diff)-.4)));
    v=step(v,desired,(v*desired<=0?995:690)*dt);
    if(now-land<.095)v=0;
    if(Math.abs(v)>3)face=Math.sign(v);
    const advance=v*dt;
    if(Math.abs(advance)>=Math.abs(diff)&&advance*diff>=0){x=goalX;v=0}
    else x=clamp(x+advance,t.min,t.max);
    y=ground(row,x);
    const press=now-land<.12?.14*Math.sin(Math.PI*(now-land)/.12):0;
    if(Math.abs(v)>3){
      idleAt=null;stride=(stride+dt*clamp(Math.abs(v)/7.4,8,22))%7;
      paint(Math.floor(stride),0,press);
    }else{
      if(idleAt===null)idleAt=now;
      const nap=goal===row&&now-idleAt>1.15&&Math.abs(diff)<2;
      if(now-idleAt>.5)face=1;
      paint(nap?8:7,0,press);
      if(nap&&now-glitchAt>2.4&&!puffs.length&&!heat){if(visible(tracks[0]))wake();else last=0;return}
    }
    wake();
  }
  function wake(){if(!raf&&!document.hidden)raf=requestAnimationFrame(tick)}
  addEventListener('scroll',()=>{if(scene&&!visible(tracks[row]))interrupt();wake()},{passive:true});
  addEventListener('resize',measure);
  document.addEventListener('visibilitychange',()=>{last=0;wake()});
  reduced.addEventListener('change',()=>{resetExtra();wake()});
  if('ResizeObserver' in window){
    const ro=new ResizeObserver(measure);
    for(const el of [title,document.querySelector('.imgtable'),...document.querySelectorAll('section')])ro.observe(el);
  }
  measure();document.fonts.ready.then(measure);
})();
