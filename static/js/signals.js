(() => {
  const $=s=>document.querySelector(s),art=$('.silicon'),svg=art.querySelector('svg');
  const title=$('#toptitle'),table=$('table.imgtable'),photo=$('.profile-photo'),sections=[...document.querySelectorAll('main section')];
  const heads=sections.map(s=>s.querySelector('h2'));
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const blue='#4675b7',teal='#228b91',ice='#82a9ce',orange='#ed791b';
  // Match the original jemdoc section rules.
  const wire='#aaaaaa',graphite='#7e8185',weight=2;
  let selected=-1,frame=0;
  const names=heads.map(h=>h.textContent.toLowerCase().replace(/(^| )\w/g,s=>s.toUpperCase()));
  const hint=document.createElement('span');
  hint.className='route-name';hint.setAttribute('aria-hidden','true');art.append(hint);
  let reading=-1,hover=-1,navUntil=0,raf=0;
  const controls=sections.map((s,i)=>{
    const el=document.createElement('button');
    el.type='button';el.className='block';el.setAttribute('aria-label','Jump to '+names[i]);
    el.onpointerenter=el.onfocus=()=>{hover=i;choose(i)};
    el.onpointerleave=el.onblur=()=>{hover=-1;if(performance.now()>navUntil)choose(reading)};
    el.onclick=()=>{
      navUntil=performance.now()+800;hover=-1;choose(i);
      heads[i].scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});
      heads[i].setAttribute('tabindex','-1');
      heads[i].focus({preventScroll:true,focusVisible:false});
      heads[i].addEventListener('blur',()=>heads[i].removeAttribute('tabindex'),{once:true});
    };
    art.append(el);
    // Interaction is limited to the six headings and their six chip regions.
    const h=heads[i];
    h.addEventListener('pointerenter',()=>{if(performance.now()>navUntil){hover=i;choose(i)}});
    h.addEventListener('pointerleave',()=>{hover=-1;if(performance.now()>navUntil)choose(reading)});
    return el;
  });
  function follow(){
    raf=0;reading=-1;
    if(scrollY>10){
      const line=Math.min(innerHeight*.33,235);
      heads.forEach((h,i)=>{if(h.getBoundingClientRect().top<=line)reading=i});
      if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)reading=5;
    }
    if(hover<0&&performance.now()>navUntil)choose(reading)
  }
  addEventListener('scroll',()=>{hover=-1;if(!raf)raf=requestAnimationFrame(follow)},{passive:true});
  function choose(i,force=false){
    if(!force&&selected===i)return;
    selected=i;hint.textContent=names[i]||'';
    svg.querySelectorAll('.select').forEach((el,k)=>el.classList.toggle('hot',k===i));
    if(i>=0&&!document.hidden){
      const pulse=svg.querySelector('#send'+i);
      if(pulse&&pulse.beginElement)pulse.beginElement();
    }
  }
  function render(){
    const mobile=matchMedia('(max-width:600px)').matches;
    const header=title.getBoundingClientRect(),profile=(mobile?photo:table).getBoundingClientRect();
    // Align both edges of each two-pixel rule to physical pixels at common zoom levels.
    const dpr=window.devicePixelRatio||1;
    const snap=v=>Math.round(v*dpr)/dpr;
    const W=header.width,top=header.bottom-6.5;
    const alignY=y=>snap(y+scrollY)-scrollY-top;
    const Y=alignY(header.bottom-1.5);
    const H=heads.map(h=>alignY(h.getBoundingClientRect().bottom-.5));
    Object.assign(art.style,{top:(top+scrollY)+'px',left:(header.left+scrollX)+'px',width:W+'px',height:(H[H.length-1]+5)+'px'});
    svg.setAttribute('viewBox','0 0 '+W+' '+(H[H.length-1]+5));
    const space=W-(profile.right-header.left)-8;
    const die=space>(mobile?115:168);
    const scale=die?Math.min(1,space/475,profile.height/182):0;
    const cx=W-space*.49,cy=profile.top-top+profile.height*.50;
    const sy=die?Math.min(1,scale*1.4):0;
    const X=x=>cx+x*scale,U=y=>cy+y*sy;
    const pad=Math.min(8,(document.body.getBoundingClientRect().right-header.right)*.50),rail=snap(header.right+scrollX+pad)-header.left-scrollX;
    const down=U(72);
    const left=X(-102),right=X(102);
    const back=[],traces=[],banks=[],active=[],effects=[],ports=[],out=[],links=[];
    const rect=(x,y,w,h,c,o=1,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" opacity="${o}"/>`;
    const path=(d,c,w=1,a=.5)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${a}" stroke-linejoin="round" stroke-linecap="round"/>`;
    const dot=(x,y,c,r=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="white" stroke="${c}" stroke-width="1.45"/>`;
    const flash=(d,col,s,begin,id='')=>{
      const loop=id?'1':'indefinite',event=id?id+'.begin':begin;
      const timing=`dur="${s}s" repeatCount="${loop}"`;
      return `<g opacity="0" class="pulse">
        <animate attributeName="opacity" ${timing} values="0;1;1;0" keyTimes="0;.065;.93;1" begin="${event}"/>
        <g><animateMotion ${id?'id="'+id+'"':''} path="${d}" begin="${begin}" ${timing}/>
          <circle r="8" fill="${col}" opacity=".10"/><circle r="5.1" fill="${col}" opacity=".19"/>
          <circle r="3.2" fill="${col}"/><circle r="1.15" fill="white"/>
        </g></g>`
    };
    back.push(`<defs>
      <radialGradient id="mist"><stop stop-color="#d0e7fa" stop-opacity=".65"/><stop offset="1" stop-color="#d0e7fa" stop-opacity="0"/></radialGradient>
      <linearGradient id="film" x2="100%" y2="70%"><stop stop-color="#dbeafa"/><stop offset=".5" stop-color="#f6faff"/><stop offset="1" stop-color="#d7e9f9"/></linearGradient>
      </defs>`);
    if(die){
      const open=`<g transform="translate(${cx} ${cy}) scale(${scale} ${sy})">`;
      // A pair of woven signal bands. The open space below the contact
      // details changes with the font metrics, so measure it on each resize.
      const origin=photo.getBoundingClientRect().right-header.left+12;
      const span=X(-180)-origin;
      const textBottom=table.querySelector('p').getBoundingClientRect().bottom-top;
      const gap=profile.bottom-top-textBottom;
      if(mobile){
        const edge=profile.right-header.left,foot=profile.bottom-top;
        const start=edge-32,room=left-edge;
        const fade=(edge-start)/(left-start);
        const blend=t=>{const v=Math.max(0,Math.min(t,1));return v*v*(3-2*v)};
        back.push(`<defs>
          <linearGradient id="inlet" gradientUnits="userSpaceOnUse" x1="${start}" x2="${left}">
            <stop stop-color="#fff" stop-opacity="0"/>
            <stop offset="${fade*.57}" stop-color="#fff" stop-opacity=".035"/>
            <stop offset="${fade}" stop-color="#fff" stop-opacity=".36"/>
            <stop offset="${fade+(1-fade)*.27}" stop-color="#fff"/>
          </linearGradient>
          <mask id="soft" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${foot+12}">
            <rect width="${W}" height="${foot+12}" fill="url(#inlet)"/>
          </mask>
        </defs><g class="mobile-waves" mask="url(#soft)">`);
        // Match the desktop treatment: only the highlights move.
        const steps=Math.ceil((left-start)/2.5);
        for(let band=0;band<2;band++){
          const colour=band?'#149ca4':'#477fd3';
          const line=u=>{
            const points=[];
            for(let k=0;k<=steps;k++){
              const x=start+(left-start)*k/steps;
              const q=(x-edge)/room;
              const lift=blend((x-start)/(room*.65+edge-start));
              const turn=blend((q-.39)/.61);
              const beat=Math.sin(2*Math.PI*(q*.68-.35)+band*Math.PI);
              const center=cy+13*(1-lift);
              const spread=11+3*Math.cos(2*Math.PI*(q*.68-.35)+band);
              const dy=(band?1:-1)*3+beat*8.5+u*spread;
              const target=Math.abs(u)>.5?Math.sign(u)*49*sy:0;
              const y=center+dy*(1-turn)+target*turn;
              points.push(x.toFixed(1)+' '+y.toFixed(1));
            }
            return 'M'+points.join(' L');
          };
          for(let j=0;j<13;j++){
            const u=j/6-1;
            const d=line(u);
            back.push(`<path d="${d}" stroke="${colour}" stroke-width=".92" opacity="${.37-.135*u*u}" fill="none"></path>`);
            if(j===4||j===10){
              const i=band+(j===4?0:2);
              back.push(`<path class="pulse" d="${d}" pathLength="100" fill="none" stroke="${colour}" opacity=".9" stroke-linecap="round" stroke-width="2.1" stroke-dasharray="4 2 .5 113.5">
              <animate attributeName="stroke-dashoffset" from="7" to="-113" dur="4.8s" begin="-${i*1.2+.1}s" repeatCount="indefinite"/></path>`);
            }
          }
        }
        back.push('</g>');
      }
      else if(gap>40 && span>250){
        const base=textBottom+gap*.58;
        const strength=Math.min(1,gap/76);
        const blend=t=>Math.min(1,Math.max(0,t))**2*(3-2*Math.min(1,Math.max(0,t)));
        const limit=Math.min(.86,(profile.right-header.left-origin)/span);
        const enter=Math.min(.62,limit-.19);
        const rgb=['#417aca','#239eac'];
        const point=(t,u,b)=>{
          const a=blend((t-enter)/(1-enter));
          const twist=Math.sin((t*.97-.04)*2*Math.PI);
          const wave=(b?1:-1)*twist*(12+4*t);
          const spread=(b?11:17)*(1+.33*Math.cos(10*t+(b?1:0)));
          const y=base+(wave+u*spread-10*t)*strength;
          return [(origin+t*span).toFixed(2),(y+(cy-y)*a).toFixed(2)]
        };
        back.push(`<defs>
          <linearGradient id="drift">
            <stop stop-color="#fff" stop-opacity="0"/>
            <stop offset=".25" stop-color="#fff" stop-opacity=".5"/>
            <stop offset=".76" stop-color="#fff"/>
            <stop offset="1" stop-color="#fff" stop-opacity=".85"/>
          </linearGradient>
          <mask id="veil" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${profile.height+60}"><rect x="${origin}" y="${Y+4}" width="${span+42}" height="${profile.height+55}" fill="url(#drift)"/></mask>
          </defs><g mask="url(#veil)">`);
        const spine=Array.from({length:101},(_,i)=>point(i/100,0,1));
        const crest=Array.from({length:101},(_,i)=>point(i/100,0,0));
        const center=spine.map(([x,y],i)=>[x,(+y + +crest[i][1])/2]);
        for(let w=8;w<=78;w+=8){
          back.push(path('M'+center.join(' L'),'#75b9e0',w,.014));
        }
        for(const b of [0,1]){
          const count=b?7:10;
          const n=Math.ceil(span/5);
          for(let i=0;i<count;i++){
            const u=2*i/(count-1)-1;
            const pts=Array.from({length:n+1},(_,k)=>point(k/n,u,b));
            const d='M'+pts.join(' L');
            const strand=Math.abs(u)>.55?graphite:rgb[b];
            back.push(path(d,strand,1.15,.24+.1*(1-u*u)));
            if(i%3===0){
              back.push(`<path d="${d}" stroke="${strand}" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-dasharray="2 5 10 6 3 5 4 6 2 16 20 40" stroke-dashoffset="${7*i}" opacity=".28"/>`);
            }
            if(i===2||i===count-2){
              back.push(`<path class="pulse" d="${d}" pathLength="100" fill="none" stroke="${b?'#ed841c':'#5286d0'}" stroke-width="2.5" stroke-linecap="round" opacity=".9" stroke-dasharray="1.55 1 .5 127.65">
              <animate attributeName="stroke-dashoffset" from="4" to="-126.7" dur="6.5s" begin="-${(b?1.6:0)+(i===2?0:3.25)}s" repeatCount="indefinite"/></path>`);
            }
          }
          // The outer rows fragment into progressively smaller cells.
          for(const side of [-1,1]){
            for(let row=0;row<5;row++){
              for(let j=0;j<span/8;j++){
                const v=(j*71+row*29+b*17+side*9+30)%23;
                const t=(j*8+row%2*4)/span;
                if(t>.95||v<row*3+3||t<.04)continue;
                const [x,y]=point(t,side*(1+(row+1)*(b?.46:.31)),b);
                const safe=blend((y-textBottom-2)/15+blend((x-(profile.right-header.left))/28))*blend((profile.bottom-top+9-y)/16);
                if(safe>0)back.push(rect(+x,+y,2+v%5,2.7,rgb[b],safe*.19*(1-row/5),.55));
              }
            }
          }
        }
        back.push('</g>');
        // Echo the register cells in the negative space above the stream.
        const free=X(-110)-(profile.right-header.left);
        const px=profile.right-header.left;
        back.push(`<ellipse cx="${X(-118)}" cy="${cy}" rx="${free+8*scale}" ry="${115*sy}" fill="url(#mist)" opacity=".5"/>`);
        for(let j=0;j<7;j++){
          for(let k=0;k<free/8-1;k++){
            const t=k*8/free;
            const v=(k*7+j*11)%17;
            const y=U(-86+7*j+27*(1-t)*(1-t));
            const a=Math.sin(Math.PI*t)**1.7*(1-Math.abs(j-3)/4);
            if(v>3)back.push(rect(px+8*k,y,2+v%5,3.5*sy,v%4?blue:teal,.17*a,.65));
          }
        }
      }
      back.push(open,'<ellipse rx="238" ry="126" fill="url(#mist)"/>');
      // Side structures repeat the memory-cell pitch and taper gradually into the page.
      for(let side of [-1,1]){
        back.push(`<g transform="scale(${side} 1)">`);
        for(let a=0;a<13;a++){
          for(let j=-10;j<=10;j++){
            const v=Math.max(0,1-(a/13)**2-(j/11)**2);
            if(v>0)back.push(rect(109+a*9,j*9-1,2,2,ice,.38*v,1))
          }
        }
        for(let k=0;k<2;k++){
          back.push(`<g transform="scale(1 ${k?-1:1})">`);
          for(let i=0;i<17;i++){
            const h= i<6 ? 13 : i<10 ? 9 : 6;
            back.push(rect(4+i*6,77,3,h,i%6===2?teal:blue,.2*(1-i/23),.6));
          }
          for(let j=0;j<4;j++)for(let i=0;i<8;i++)
            back.push(rect(108+i*6,59+j*6,4,4,blue,(1-i/9)*.16,.5));
          back.push('</g>')
        }
        back.push('</g>');
      }
      back.push('</g>');
      // The page and die share one opaque stroke. Horizontal tangents at both
      // ends of each S curve keep the traces smooth where they meet.
      const forkX=X(-180),join=X(180);
      const radius=Math.min(rail-join,42*scale);
      const exit=` H${rail-radius} a${radius} ${radius} 0 0 1 ${radius} ${radius}`;
      for(let k=-1;k<=1;k++){
        const y=U(k*49);
        const fork=`M${forkX} ${cy} C${X(-144)} ${cy} ${X(-145)} ${y} ${left} ${y}`;
        const output=`M${right} ${y} C${X(145)} ${y} ${X(144)} ${cy} ${join} ${cy}`;
        if(!mobile)links.push(fork);
        links.push(output);
        out.push(output+exit);
        const innerRoute=` H${X(-83)} L${X(-77)} ${y-6*sy} H${X(-42)} L${X(-36)} ${y} H${X(37)} L${X(43)} ${y+6*sy} H${X(78)} L${X(84)} ${y} H${right}`;
        const stream=(mobile?`M${left} ${y}`:fork)+innerRoute+output.slice(output.indexOf(' C'));
        effects.push(flash(stream,orange,5,(-2.6+k*1.6)+'s'));
      }
      traces.push(dot(join,cy,orange,2.9));
      if(!mobile)traces.push(dot(forkX,cy,orange,2.9));
      banks.push(open);
      banks.push(path('M-99 -72H99L103 -68V68L99 72H-99L-103 68V-68Z',blue,1.3,.68));
      banks.push(rect(-103,-72,206,144,'url(#film)',.9,4));
      for(let s of [-1,1]){
        banks.push(`<g transform="scale(1 ${s})">`);
        banks.push(path('M-116 66 H-103 L-97 72 H97 L103 66 H116',blue,1.6,.66));
        for(let x=-95;x<96;x+=5)banks.push(rect(x,69,2,5,blue,.48,.35));
        banks.push('</g>');
      }
      const tiles=[[-96,-66,70,34],[-17,-66,113,34],[-96,-18,110,36],[23,-18,73,36],[-96,32,83,34],[-4,32,100,34]];
      for(let i=0;i<6;i++){
        const [x,y,w,h]=tiles[i],c=i===1||i===4?teal:blue;
        ports.push({x:X(x),y:U(y),w:w*scale,h:h*sy});
        banks.push(rect(x,y,w,h,c,.11,1.6));
        const nx=[5,17,9,3,6,12][i],ny=[2,2,4,2,3,1][i];
        const dx=(w-3)/nx,dy=(h-3)/ny;
        for(let u=0;u<nx;u++)for(let v=0;v<ny;v++){
          const px=x+2+dx*u,py=y+2+dy*v;
          banks.push(rect(px,py,dx-1.35,dy-1.35,c,.20+((u*7+v*3+i)%5)*.082,.55));
          if(ny===1||nx===3||nx===4){
            for(let m=0;m<3;m++)banks.push(rect(px+1.4,py+2+m*(dy-4)/3,dx-4,1.5,'#fff',.42));
          }
        }
      }
      banks.push(path('M-103 -25 H103 M-103 25 H103 M-21 -72 V-25 M18 -25 V25 M-9 25 V72',graphite,1.25,.52));
      for(let k of [-1,0,1]){
        const pos=k*49;
        banks.push(path('M-101 '+pos+'h18l6 -6h35l6 6 h73l6 6h35l6 -6h17','#ffffff',2,.78));
        banks.push(path('M-101 '+pos+'h18l6 -6h35l6 6 h73l6 6h35l6 -6h17',graphite,.85,.84));
      }
      for(let x of [-101,101]){
        for(let y of [-49,0,49]){
          banks.push(rect(x-3,y-6,6,12,'#f9fcff',1,1),rect(x-2,y-5,4,10,blue,.63,.6));
        }
      }
      banks.push('</g>');
    }
    // A straight interval separates the orange ring from the tangent of each bend.
    const elbow=13,terminal=rail-elbow-12;
    const end=` a${elbow} ${elbow} 0 0 1 -${elbow} ${elbow} H1`;
    // The main conductor and its elbows are a single SVG path with no seam.
    const radius=Math.min(rail-X(180),42*scale);
    const stem=die?`M${X(180)} ${cy} H${rail-radius} a${radius} ${radius} 0 0 1 ${radius} ${radius}`:`M${W-32} ${Y} H${rail-14} a14 14 0 0 1 14 14`;
    links.push(stem+` V${H.at(-1)-elbow}`+end);
    links.push(`M1 ${Y} H${W-1}`);
    Object.assign(hint.style,{display:die?'block':'none',top:down+Math.max(5,scale*10)+'px',left:cx-64+'px'});
    for(let i=0;i<6;i++){
      const y=H[i],p=ports[i],button=controls[i];
      if(p)Object.assign(button.style,{display:'block',left:p.x+'px',top:p.y+'px',width:p.w+'px',height:p.h+'px'});
      else button.style.display='none';
      if(i<H.length-1)links.push(`M${rail} ${y-elbow}`+end);
      traces.push(dot(terminal,y,orange,2.9));
      const row=Math.floor(i/2);
      const lead=die?out[row]:stem;
      const full=lead+` V${y-elbow}`+end;
      const lit=p?rect(p.x,p.y,p.w,p.h,orange,.26,1)+
        `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="none" stroke="${orange}" stroke-width="1.45" rx="1"/>`:'';
      active.push(`<g class="select">${lit}<circle cx="${terminal}" cy="${y}" r="6.5" fill="${orange}" opacity=".15"/><circle cx="${terminal}" cy="${y}" r="3.75" fill="${orange}" stroke="white" stroke-width="1.25"/></g>`);
      effects.push(flash(full,orange,2.5,'indefinite','send'+i));
      if(i===0||i===3)effects.push(flash(full,orange,12,i===0?'-1s':'-7s'));
    }
    svg.innerHTML=back.join('')+'<g class="network">'+path(links.join(' '),wire,weight,1)+'</g>'+traces.join('')+banks.join('')+active.join('')+effects.join('');
    $('#layout-content').classList.add('has-signals');
    if(selected>=0)choose(selected,true);else follow();
  }
  function fit(){cancelAnimationFrame(frame);frame=requestAnimationFrame(render)}
  if('ResizeObserver' in window){const ro=new ResizeObserver(fit);[table,photo,title,...sections].forEach(el=>ro.observe(el))}
  addEventListener('resize',fit);document.fonts.ready.then(fit);
  render()
})();
