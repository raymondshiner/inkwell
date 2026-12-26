const Desk=(()=>{
let model,frame,element,clock=0,playing=false,previous=0,options={},resize;
const accent='#7c55cc';
const path=(d,color='currentColor',cls='')=>'<path class="'+cls+'" fill="'+color+'" d="'+d+'"/>';
function layout(){
  if(!element||!element.isConnected)return;
  const {width:w,height:h}=element.getBoundingClientRect();
  if(!w||!h)return;
  const {key,minX:x0,maxX:x1,minY:y0,maxY:y1,flat,lines}=model;
  const small=w<530;
  const word=key.length>1&&!Pen.strokes[flat][key];
  const gap=small?36:64;
  const scale=Math.min((w-gap*2)/(x1-x0+18),h*(small?.445:.465)/100,(h-(small?77:102))/(y1-y0));
  const tx=w/2-(x0+x1)/2*scale-(key==='a'&&!flat?w*.012:0);
  const ty=h/2-(y0+y1)/2*scale+(word?0:5);
  const screen=(x,y)=>[x*scale+tx,y*scale+ty];
  const k=flat?.15:.7;
  let rules='',notes='';
  const pitch=Math.max(38,Math.min(76,scale*(flat?51:46)));
  for(let x=w/2-Math.ceil((w/2+h*k)/pitch)*pitch;x<w+h*k;x+=pitch){
    rules+='<path d="M'+(x+h*k/2)+' 0l'+(-h*k)+' '+h+'" stroke="#e5deef" stroke-width="1" stroke-dasharray="5 5"/>';
  }
  for(const [y,tag] of [[-100,''],[-50,''],[0,'x-height'],[100,'baseline'],[150,''],[200,'']]){
    const top=ty+y*scale;
    if(top<18||top>h-18||(!tag&&(scale<.62||y===-50&&ty>115||y===150&&h-ty-100*scale>115)))continue;
    const color=y===100?'#a590c6':tag?'#b6a6cd':'#e1daea';
    rules+='<path d="M0 '+top+'H'+w+'" stroke="'+color+'" stroke-width="'+(tag?1.25:1)+'" '+(y===0?'stroke-dasharray="7 6"':'')+'/>';
    if(tag&&!small&&!word){
      rules+='<text x="21" y="'+(top-10)+'" font-size="13" fill="#847890" font-weight="500">'+tag+'</text>';
    }
  }
  const occupied=[],points=lines.flatMap(l=>l.pts.map(p=>screen(p.x,p.y)));
  function mark(i,x,y,activePath){
    const r=small?10.6:12.5;
    occupied.push([x,y]);
    notes+='<g class="num n'+i+'">'+(activePath?'<path d="'+activePath+'" fill="none" stroke="'+accent+'" stroke-width="'+(small?1.65:2)+'" stroke-linecap="round" marker-end="url(#head)"/>':'')+'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+accent+'"/><text x="'+x+'" y="'+(y+.5)+'" text-anchor="middle" dominant-baseline="central" fill="white" font-weight="700" font-size="'+(small?12:14)+'">'+(i+1)+'</text></g>';
  }
  if(!word&&options.numbers){
    if(key==='a'&&!flat){
      const at=(x,y)=>screen(x,y).join(' ');
      mark(0,...screen(-59,78),'M'+at(-43,73)+' Q'+at(-25,65)+' '+at(-3,49));
      mark(1,...screen(96,-20),'M'+at(79,-18)+' Q'+at(55,-14)+' '+at(35,9));
      mark(2,...screen(166,-5),'M'+at(156,10)+' L'+at(129,49));
    }else if(key==='a'&&flat){
      const at=(x,y)=>screen(x,y).join(' ');
      mark(0,...screen(49,-20),'M'+at(32,-18)+' Q'+at(6,-13)+' '+at(-3,12));
      mark(1,...screen(108,4),'M'+at(105,20)+' L'+at(100,53));
    }else lines.forEach((line,i)=>{
      const start=line.pts[0],after=line.pts.find(p=>p.len>26/scale)||line.pts.at(-1);
      const [x,y]=screen(start.x,start.y);
      const angle=Math.atan2(start.y-after.y,start.x-after.x);
      let best=Infinity,location;
      for(let d of [26,34,45,56])for(let turn=0;turn<16;turn++){
        const a=angle+Math.PI*turn/8;
        const X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d;
        if(X<16||X>w-16||Y<16||Y>h-16)continue;
        const inkDist=Math.min(...points.map(([u,v])=>Math.hypot(u-X,v-Y)));
        const noteDist=Math.min(...occupied.map(([u,v])=>Math.hypot(u-X,v-Y)));
        const score=d+(1-Math.cos(a-angle))*9+Math.max(23-inkDist,0)*10+Math.max(32-noteDist,0)*15;
        if(score<best){best=score;location=[X,Y]}
      }
      if(location){
        const [X,Y]=location,dx=x-X,dy=y-Y,d=Math.hypot(dx,dy);
        const arrow=d>33?'M'+(X+dx*15/d)+' '+(Y+dy*15/d)+' L'+(x-dx*11/d)+' '+(y-dy*11/d):'';
        mark(i,X,Y,arrow);
      }
    });
  }
  element.innerHTML='<svg width="100%" height="100%" viewBox="0 0 '+w+' '+h+'" aria-hidden="true"><defs><marker id="head" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M.7.6L5.5 3 .7 5.4" fill="none" stroke="'+accent+'" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><g class="rules">'+rules+'</g><g transform="translate('+tx+' '+ty+') scale('+scale+')"><g class="ghost">'+lines.map(l=>path(l.d,'#e4ddef')).join('')+'</g><g class="ink">'+lines.map(l=>path(l.d)).join('')+'</g><circle class="tip" fill="#8856e0" stroke="white" stroke-width="'+2/scale+'" r="'+7/scale+'"/></g><g class="notes">'+notes+'</g></svg>';
  paint();
}
function paint(){
 const full=clock===0&&!playing||clock>=model.time,incoming=element.querySelectorAll('.ink path'),tip=element.querySelector('.tip');
 if(!tip)return;
 element.querySelector('.rules').style.display=options.guides?'':'none';
 element.querySelector('.ghost').style.display=full?'none':'';
 tip.style.display='none';
 model.lines.forEach((l,i)=>{
   const t=full?1:Math.min(1,Math.max(0,(clock-l.start)/l.time));
   let d='';
   if(t===1)d=l.d;
   else if(t>0){
     const n=l.pts.findIndex(pt=>pt.len>=l.len*t)+1;
     d=Pen.outline(l,n);
     tip.style.display='';
     tip.setAttribute('cx',l.pts[n-1].x);
     tip.setAttribute('cy',l.pts[n-1].y);
   }
   if(incoming[i].getAttribute('d')!==d)incoming[i].setAttribute('d',d);
   const num=element.querySelector('.n'+i);
   if(num)num.style.opacity=full||t>0&&t<1?'1':'.38';
 });
}
function indicator(){
 const btn=document.getElementById('play');
 if(btn)btn.innerHTML=icon(playing?'pause':'play',18)+'<span>'+(playing?'Pause':'Play strokes')+'</span>';
}
function tick(now){
 if(!playing)return;
 clock+=Math.min(120,now-previous)*options.speed;
 previous=now;
 if(clock>=model.time){
   if(options.repeat){
     if(clock>model.time+1100*options.speed)clock=0;
   }else{clock=model.time;playing=false;indicator()}
 }
 paint();
 if(playing)frame=requestAnimationFrame(tick);
}
function pause(){
 playing=false;
 cancelAnimationFrame(frame);
 indicator();
}
function toggle(){
 if(playing){pause();return}
 if(clock>=model.time)clock=0;
 previous=performance.now();
 playing=true;indicator();frame=requestAnimationFrame(tick);
}
function destroy(){
 pause();
 resize?.disconnect();
 clock=0;element=null;
}
function init(el,key,opts){
 destroy();options=opts;model=Pen.model(key,opts.nib);element=el;
 layout();indicator();resize=new ResizeObserver(layout);resize.observe(el);
}
return {init,toggle,destroy,layout,pause};
})();
