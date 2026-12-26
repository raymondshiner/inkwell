const $=s=>document.querySelector(s);
const paths={
 practice:'<path d="m13 5 6 6M4 20l4.7-1.1L21 6.6a2.1 2.1 0 0 0 0-3l-.6-.6a2.1 2.1 0 0 0-3 0L5.1 15.3 4 20Z"/><path d="M13 20h8M6 15l3 3"/>',
 library:'<path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14"/>',
 progress:'<path d="M4 20V10M12 20V4M20 20v-7" stroke-width="2.8"/>',
 clock:'<circle cx="12" cy="14" r="8.2"/><path d="M12 9v5l3 1.7M9 2h6m-3 0v3m6 3 2-2"/>',
 play:'<path d="M6 4.7c0-1 .9-1.4 1.7-.9l12 7.3c.7.4.7 1.4 0 1.8l-12 7.3c-.8.5-1.7.1-1.7-.9Z" fill="currentColor" stroke-width="1.2"/>',
 pause:'<path stroke-width="4.5" d="M7 5v14M17 5v14"/>',
 settings:'<path d="m10 2-.6 2.7-2.2 1.2-2.6-.8-2 3.5 2 2v2.8l-2 2 2 3.5 2.6-.8 2.2 1.2L10 22h4l.6-2.7 2.2-1.2 2.6.8 2-3.5-2-2v-2.8l2-2-2-3.5-2.6.8-2.2-1.2L14 2Z"/><circle cx="12" cy="12" r="3.4"/>',
 pointed:'<path d="M4 20 7 7l7-3 6 6-3 7-13 3Zm0 0 6-6m-3-7 10 10M14 4l2.2-2.2 6 6L20 10"/><circle cx="11" cy="13" r="1.65" fill="currentColor"/>',
 flat:'<path d="M2 16 12 6l6 6L8 22ZM12 6l4-4 6 6-4 4M8 10l6 6M5 19l4-4"/>',
 card:'<rect x="2" y="4" width="20" height="16" rx="2.2"/><path d="M2 9h20M6 13h12M6 16h8"/>',
 sheet:'<path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h8"/>',
 down:'<path d="m6 9 6 6 6-6"/>',left:'<path d="m14 6-6 6 6 6"/>',right:'<path d="m10 6 6 6-6 6"/>',
 repeat:'<path d="m15 2 4 4-4 4M4 11V9a3 3 0 0 1 3-3h12m-4 0h4M9 22l-4-4 4-4m11-1v2a3 3 0 0 1-3 3H5"/>',
 expand:'<path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/>',
 collapse:'<path d="M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3"/>',
 check:'<path stroke-width="2.3" d="m4 12 5 5L20 6"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',
 bulb:'<path d="M9 17c0-3-4-4-4-9a7 7 0 1 1 14 0c0 5-4 6-4 9ZM10 20h4m-3 2h2M12 17v-6m-2-2 2 2 2-2"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',undo:'<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/>',
 spark:'<path d="M10 4q0 10 8 10-8 0-8 8 0-8-8-8 8 0 8-10ZM19 1v7m-3.5-3.5h7"/>',
 heart:'<path d="M12 21 3 12a6 6 0 0 1 9-8 6 6 0 0 1 9 8Z"/>'
};
function icon(name,size=21){return '<svg class="ico" aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">'+paths[name]+'</svg>'}
const abc=[...'abcdefghijklmnopqrstuvwxyz'];
const groups=['Strokes','Lowercase','Uppercase','Words'];
const words=['ink','calm','grace','hello','quiet','paper','bloom','flow','time','daily','learn','dream'];
const defaults={nib:0,paper:0,group:1,key:'a',speed:1,repeat:false,guides:true,numbers:true,awake:false,minutes:5,history:[],checks:{},custom:[]};
let state={...defaults},canSave=true;
try{Object.assign(state,JSON.parse(localStorage.getItem('inkwell.practice.1')||'{}'))}catch{canSave=false}
function save(){try{localStorage.setItem('inkwell.practice.1',JSON.stringify(state))}catch{if(canSave)toast('Storage unavailable. Practice will last for this tab.');canSave=false}}
function items(group=state.group,nib=state.nib){
 return [Object.keys(Pen.strokes[nib]),abc,abc.map(c=>c.toUpperCase()),[...state.custom,...words]][group];
}
const title=(key=state.key,group=state.group)=>group===1||group===2?groups[group]+' '+key:key;
const styleName=(nib=state.nib)=>nib?'Italic':'Copperplate';
const nibName=()=>state.nib?'Flat nib':'Pointed nib';
const paperName=()=>state.paper?'Full sheet':'3 × 5 card';
const drillKey=()=>[state.nib,state.paper,state.group,state.key].join('.');
const getChecks=()=>state.checks[drillKey()]||[false,false,false];
let page='practice',focus=false;
function toast(message){
 const el=$('#messages');
 el.textContent=message;el.classList.add('show');
 clearTimeout(toast.id);toast.id=setTimeout(()=>el.classList.remove('show'),3600);
}
const btn=(action,iconName,label,cls='iconbtn',size=21)=>'<button type="button" data-click="'+action+'" class="'+cls+'" aria-label="'+label+'" title="'+label+'">'+icon(iconName,size)+'</button>';
const headerTitle=text=>'<h1>'+text+'<svg width="31" height="32" viewBox="0 0 31 32" aria-hidden="true"><path d="m5 15 3-11m4 15L24 7m-8 19 11-2" fill="none" stroke="#9972dc" stroke-width="3.3" stroke-linecap="round"/></svg></h1>';
function picker(kind,label,symbol,opts,value){
 return '<label class="picker '+kind+'">'+(symbol?icon(symbol):'')+'<span>'+label+'</span>'+icon('down',17)+'<select aria-label="'+({nib:'Nib type',paper:'Paper format',speed:'Playback speed'})[kind]+'" data-select="'+kind+'">'+opts.map(([v,l])=>'<option value="'+v+'" '+(v===value?'selected':'')+'>'+l+'</option>').join('')+'</select></label>';
}
function filters(paper=true){
 return '<div class="filters">'+picker('nib',nibName(),state.nib?'flat':'pointed',[[0,'Pointed nib · Copperplate'],[1,'Flat nib · Italic']],state.nib)+(paper?picker('paper',paperName(),state.paper?'sheet':'card',[[0,'3 × 5 index card'],[1,'Full sheet']],state.paper):'')+'</div>';
}
function desk(){
 const n=items().indexOf(state.key);
 return '<section class="panel demo" aria-label="Stroke demonstration"><div class="demo-head"><div class="letter-title"><h2 aria-live="polite">'+title()+'</h2><span class="tag">'+styleName()+'</span></div><div class="stepper">'+btn('prev','left','Previous exercise','circle')+'<span>'+(n+1)+' <em>/</em> '+items().length+'</span>'+btn('next','right','Next exercise','circle')+'</div></div>'+
 '<div id="stage" role="img" aria-label="'+styleName()+' '+title()+', '+Pen.model(state.key,state.nib).lines.length+' strokes"></div>'+
 '<div class="controls"><button class="primary play" data-click="play" id="play">'+icon('play',18)+'Play strokes</button>'+
 picker('speed',state.speed+'×',null,[[.25,'0.25×'],[.5,'0.5×'],[.75,'0.75×'],[1,'1×'],[1.5,'1.5×'],[2,'2×']],state.speed)+
 '<button class="iconbtn" aria-label="Loop strokes" title="Loop strokes" aria-pressed="'+state.repeat+'" data-click="repeat">'+icon('repeat',22)+'</button>'+
 '<button class="toggle" role="switch" aria-checked="'+state.guides+'" data-click="guides">Guides<span></span></button><i></i>'+btn('expand',focus?'collapse':'expand',focus?'Exit focus view':'Focus view')+'</div></section>';
}
function collection(g=state.group,all=false){
 const names=items(g);
 const list=names.map((name,i)=>{
  const active=state.key===name&&!all;
  const done=all&&state.history.some(l=>l.nib===state.nib&&l.key===name);
  const label=title(name,g);
  return '<button class="sample" title="'+label+'" aria-label="'+label+(done?', practiced':'')+'" data-click="pick" data-g="'+g+'" data-i="'+i+'" aria-pressed="'+active+'">'+Pen.graphic(Pen.model(name,state.nib))+(g===0||g===3?'<span>'+name+'</span>':'')+(done?'<b>'+icon('check',13)+'</b>':'')+'</button>';
 }).join('');
 return '<div class="samples group'+g+'">'+list+'</div>';
}
function quickSet(){
 return '<section class="panel quick"><div class="tabs" aria-label="Practice category">'+groups.map((g,i)=>'<button data-click="group" data-i="'+i+'" aria-pressed="'+(state.group===i)+'">'+g+'</button>').join('')+'</div>'+collection()+(state.group===3?wordButton():'')+'</section>';
}
const wordButton=()=>'<button class="textbtn" data-click="word">'+icon('plus',17)+'Add a word</button>';
const warmup=()=>{
 const {group,key,nib}=state;
 if(!group)return key;
 if(group===2)return nib?'Vertical':'Downstroke';
 const c=key[0];
 if('acdegoq'.includes(c))return 'Oval';
 if('bhklf'.includes(c))return nib?'Vertical':'Ascender';
 if('mnr'.includes(c))return nib?'Arch':'Overturn';
 if('jypz'.includes(c))return nib?'Vertical':'Descender';
 if('xs'.includes(c))return nib?'Diagonal':'Entrance';
 return nib?'Foot':'Underturn';
};
function tasks(){
 const {group,key,nib,paper}=state;
 const shape=warmup().toLowerCase();
 const stroke=({foot:'foot stroke',vertical:'vertical stroke',horizontal:'horizontal stroke',entrance:'entry stroke',arch:'arch stroke'})[shape]||shape;
 const count=paper?10:5;
 if(group===0)return ['Make 3 slow '+stroke+'s.','Repeat '+(paper?12:5)+' times at an even pace.','Circle your most even stroke.'];
 const wide=Pen.model(key,nib).maxX-Pen.model(key,nib).minX>275;
 if(group===3)return ['Warm up with '+count+' '+stroke+'s.','Copy “'+key+'” '+(paper?'4 times.':'once, slowly.'),'Write it again from memory.'];
 let pairs=group===2?key+key.toLowerCase():key+key;
 return ['Warm up with '+count+' '+stroke+'s.','Write “'+key+'” slowly '+(paper?12:wide||group===2?4:6)+' times.',(nib||group===2?'Write':'Join')+' “'+pairs+'” '+(paper?'5 times.':'twice.')];
}
function plan(){
 const checks=getChecks(),count=checks.filter(Boolean).length;
 return '<aside class="panel plan"><img src="inkwell.webp" height="400" width="1000" alt=""><div class="plan-title"><h2>'+(state.paper?'On your sheet':'On your card')+'</h2><span class="count">'+count+' / 3</span></div>'+
 '<div class="tasks">'+tasks().map((t,i)=>'<button role="checkbox" data-click="task" data-i="'+i+'" aria-checked="'+checks[i]+'"><span>'+icon('check',15)+'</span>'+t+'</button>').join('')+'</div>'+
 '<button data-click="finish" class="finish '+(count===3?'ready':'')+'">'+icon('check',19)+'Complete drill</button></aside>';
}
function penTip(){
 const rules={
 'Oval':'Start near the top right. Shade the left side of the oval, then ease off as you round the base.',
 'Downstroke':'Pull the nib toward you along the slant. Ease off before you lift it away.',
 'Entrance':'Skim the paper on the way up. Keep the tines together for a fine hairline.',
 'Ascender':'Keep the rising loop light. Add pressure once the nib turns back toward you.',
 'Descender':'Release pressure before the bottom curve so the loop returns as a hairline.',
 'Underturn':'Start with pressure and release just before the baseline. Rise with a light touch.',
 'Overturn':'Make a light arch. Wait until the tip starts moving down to add pressure.',
 'Compound curve':'Stay light as you rise, shade the falling stroke, then ease off before the next turn.'
 };
 if(state.nib)return warmup()==='Oval'?'Keep the edge at 45°. Pull each side of the oval separately and meet at the base.':'Hold the edge at 45° to the baseline. Keep both corners on the paper with light, even pressure.';
 if(state.key==='a')return 'Keep the upstroke light. Add pressure on the way down and release before the curve.';
 return rules[warmup()];
}
function tip(){
 return '<aside class="panel tipbox"><div class="row"><h3>'+icon('bulb',21)+'Nib tip</h3><button class="textbtn" data-click="setup">Pen setup</button></div><p>'+penTip()+'</p></aside>';
}
function practice(){
 return '<div class="page-title">'+headerTitle('Practice desk')+filters()+'</div><div class="dashboard">'+desk()+plan()+quickSet()+tip()+'</div>';
}
function library(){
 return '<div class="page-title">'+headerTitle('Library')+filters(false)+'</div><div class="library">'+groups.map((g,i)=>'<section class="panel"><div class="row"><h2>'+g+'</h2>'+(i===3?wordButton():'<span class="tag">'+styleName()+'</span>')+'</div>'+collection(i,true)+'</section>').join('')+'</div>';
}
function progress(){
 const log=state.history;
 const days=new Set(log.map(e=>new Date(e.date).toDateString()));
 const forms=new Set(log.filter(e=>e.group===1||e.group===2).map(e=>e.nib+e.key));
 let html='<div class="page-title">'+headerTitle('Progress')+'</div><div class="stats">'+[[log.length,'Drills complete'],[days.size,'Days practiced'],[forms.size,'Letterforms']].map(([n,t])=>'<div class="panel"><h2>'+n+'</h2>'+t+'</div>').join('')+'</div><section class="panel recent"><h2>Practice log</h2>';
 if(!log.length)html+='<div class="empty"><img width="240" src="inkwell.webp" alt=""><h3>Your first drill awaits</h3><p>Complete a drill at your desk to record it here.</p><a class="primary" href="#practice">Practice now</a></div>';
 else html+='<div class="entries">'+log.map(({nib,group,key,date,paper},i)=>'<div class="entry"><button data-click="revisit" data-i="'+i+'"><div>'+Pen.graphic(Pen.model(key,nib))+'</div><span><b>'+title(key,group)+'</b><small>'+styleName(nib)+' · '+(paper?'Full sheet':'3 × 5 card')+'</small></span><time>'+new Date(date).toLocaleDateString(undefined,{month:'short',day:'numeric'})+'</time></button>'+btn('undo','undo','Remove this drill','iconbtn',17).replace('data-click','data-i="'+i+'" data-click')+'</div>').join('')+'</div>';
 return html+'</section><p class="device">'+(canSave?'Your progress is stored in this browser on this device.':'Storage is unavailable. This log will only last for this tab.')+'</p>';
}
function render(){
 Desk.destroy();
 $('.head nav').innerHTML=['practice','library','progress'].map(p=>'<a href="#'+p+'" '+(page===p?'aria-current="page"':'')+'>'+icon(p,20)+p[0].toUpperCase()+p.slice(1)+'</a>').join('');
 document.body.classList.toggle('focused',focus);
 $('#main').innerHTML=({practice,library,progress})[page]();
 if(page==='practice')Desk.init($('#stage'),state.key,state);
 save();
}
function route(){
 page=['practice','library','progress'].find(p=>location.hash==='#'+p)||'practice';
 focus=false;
 render();window.scrollTo(0,0);
}
function choose(group,index){
 state.group=group;
 state.key=items()[index]||items()[0];
 if(page!=='practice')location.hash='practice';
 else render();
}
function step(delta){
 const list=items();
 choose(state.group,(list.indexOf(state.key)+delta+list.length)%list.length);
}
const modal=$('#modal');
function show(name,content,id=''){
 modal.innerHTML='<div class="row"><h2 id="modal-title">'+name+'</h2>'+btn('close','close','Close')+'</div>'+content;
 modal.dataset.view=id;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
function setting(prop,label,extra){
 return '<button data-click="'+prop+'" class="toggle pref" role="switch" aria-checked="'+state[prop]+'"><div>'+label+'<small>'+extra+'</small></div><span></span></button>';
}
function settings(){
 show('Desk settings',setting('numbers','Stroke numbers','Show the order for letters and strokes.')+setting('guides','Guidelines','Show slant, letter height and baseline.')+setting('repeat','Loop strokes','Repeat the demo until you pause it.')+('wakeLock'in navigator?setting('awake','Keep screen awake','Request a wake lock while this tab is open.'):'')+'<button class="secondary full" data-click="setup">'+icon('library')+'Pen and paper setup</button><p class="device">Settings and progress stay in this browser.</p>','settings');
}
function setup(){
 const wide=state.nib,card=!state.paper;
 show(nibName()+' setup','<div class="setup"><h3>'+(card?'Rule a 3 × 5 card':'Rule your sheet')+'</h3><p>'+(card?'Turn the card landscape. Leave a small margin on each side. Pencil in three baselines, about ¾ inch apart.':'Use smooth paper and draw loose pencil guidelines. Leave space above and below each row for loops.')+'</p><p>'+(wide?'For a lowercase body, stack five nib widths above the baseline. '+(card?'Try a 1–1.5 mm nib. Use fewer rows for wider nibs.':'Leave about three body heights between baselines.'):'Draw the x-height line about 5 mm above each baseline. Tilt the downstroke guides 55° from the baseline.')+'</p><a class="pdf-link" href="practice-cards.pdf" target="_blank" rel="noopener">'+icon('card',20)+'Printable 3 × 5 cards (PDF)</a><h3>Dip and test</h3><p>Use ink made for dip pens. '+(wide?'Load the reservoir with a small brush or dip just past its opening.':'Dip far enough to cover the vent hole. Keep ink off the holder.')+' Touch the nib to the inside rim, then try two strokes on a spare corner. If the ink feathers, switch to smoother stock.</p><h3>'+styleName()+' strokes</h3><p>'+(wide?'Keep the writing edge at about 45° to the baseline. Lean the stems slightly to the right. Move with light, even pressure to let the edge make the contrast.':'Align the slit with your slant lines. Pull toward you to spread the tines gently, then release before you turn. Keep the upstrokes light. Lift between numbered strokes.')+'</p><p>Rinse water-soluble ink off the nib and dry it well after practice. For permanent inks, follow the ink maker’s cleaning instructions.</p><p class="references">Further reading · <a href="'+(wide?'https://www.lettering-daily.com/italic-calligraphy/':'https://calligrascape.com/how-to-learn-copperplate-calligraphy/')+'" target="_blank" rel="noopener noreferrer">'+styleName()+' basics</a></p></div>');
}
let wakeLock;
async function keepAwake(){
 if(!navigator.wakeLock)return;
 try{
   if(!state.awake){await wakeLock?.release();wakeLock=null}
   else if(!document.hidden&&(!wakeLock||wakeLock.released))wakeLock=await navigator.wakeLock.request('screen');
 }catch{state.awake=false;save();if(modal.open&&modal.dataset.view==='settings'){settings();modal.insertAdjacentHTML('beforeend','<p>This browser could not keep the screen awake.</p>')}else toast('This browser could not keep the screen awake.')}
}
function finish(){
 const entry={group:state.group,key:state.key,nib:state.nib,paper:state.paper,date:Date.now()};
 state.history.unshift(entry);
 delete state.checks[drillKey()];
 save();Desk.pause();$('.plan').outerHTML=plan();
 const next=items()[(items().indexOf(state.key)+1)%items().length];
 show('Drill complete','<div class="success">'+Pen.graphic(Pen.model(state.key,state.nib))+'<p>'+title()+' added to your practice log.</p></div><button class="primary full" data-click="next-drill">Next drill · '+title(next)+'</button><button class="textbtn full" data-click="close">Practice again</button>');
}
function word(){
 show('Add a word','<form id="add-word"><p>Use up to 8 letters for an easy-to-read model.</p><input aria-label="Practice word" required minlength="2" maxlength="8" pattern="[A-Za-z]{2,8}" title="Enter 2 to 8 English letters" placeholder="Your word" autocomplete="off" autocapitalize="none"><p class="device">Words appear in lowercase.</p><button class="primary full">Practice word</button></form>');
 $('#add-word input').focus();
 $('#add-word').onsubmit=e=>{
  e.preventDefault();
  const name=$('#add-word input').value.toLowerCase();
  if(!items(3).includes(name))state.custom.unshift(name);
  modal.close();choose(3,items(3).indexOf(name));window.scrollTo(0,0);
 };
}
let remaining=state.minutes*60,endTime=0,interval;
const stamp=()=>String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0');
function timerPaint(){
 for(const el of document.querySelectorAll('.time'))el.textContent=stamp();
 const b=$('.timer-toggle');
 b.innerHTML=icon(endTime?'pause':'play',15);
 b.setAttribute('aria-label',endTime?'Pause timer':'Start timer');
 $('.timer').classList.toggle('counting',!!endTime);
}
function resetTimer(){
 endTime=0;remaining=state.minutes*60;clearInterval(interval);timerPaint();
}
function pulse(){
 if(!endTime)return;
 remaining=Math.max(0,Math.ceil((endTime-Date.now())/1000));
 if(!remaining){
   resetTimer();Desk.pause();
   if(!modal.open||modal.dataset.view==='timer')show('Time’s up','<p>Set your pen down and compare the first and last forms. Circle the one you’d like to repeat.</p><button class="primary full" data-click="close">Back to the desk</button><button class="textbtn full" data-click="timer-toggle">Start another '+state.minutes+' minutes</button>');
   else toast('Your practice timer has ended.');
 }
 timerPaint();
}
function toggleTimer(){
 if(endTime){endTime=0;clearInterval(interval)}
 else {endTime=Date.now()+remaining*1000;interval=setInterval(pulse,240)}
 timerPaint();
}
function timerDialog(){
 show('Practice timer','<div class="clockface time">'+stamp()+'</div><div class="durations">'+[1,3,5,10,15,20].map(n=>'<button data-click="duration" data-i="'+n+'" aria-pressed="'+(state.minutes===n)+'">'+n+' min</button>').join('')+'</div><div class="timer-actions"><button class="secondary" data-click="reset">Reset</button><button class="primary" data-click="timer-toggle">'+icon(endTime?'pause':'play',16)+(endTime?'Pause':remaining<state.minutes*60?'Resume':'Start timer')+'</button></div>','timer');
}
function setFocus(value){
 focus=value;document.body.classList.toggle('focused',focus);
 const b=$('[data-click=expand]');
 b.innerHTML=icon(focus?'collapse':'expand');
 b.setAttribute('aria-label',focus?'Exit focus view':'Focus view');
 b.title=b.ariaLabel;
 Desk.layout();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-click]');
 if(!b)return;
 const action=b.dataset.click,i=Number(b.dataset.i);
 switch(action){
  case 'close':modal.close();break;
  case 'timer':timerDialog();break;
  case 'timer-toggle':modal.close();toggleTimer();break;
  case 'duration':state.minutes=i;save();resetTimer();timerDialog();break;
  case 'reset':resetTimer();timerDialog();break;
  case 'settings':settings();break;
  case 'setup':setup();break;
  case 'word':word();break;
  case 'task':{
    const active=getChecks();
    active[i]=!active[i];
    state.checks[drillKey()]=active;save();
    b.setAttribute('aria-checked',active[i]);
    $('.count').textContent=active.filter(Boolean).length+' / 3';
    $('.finish').classList.toggle('ready',active.every(Boolean));break
  }
  case 'finish':finish();break;
  case 'next-drill':modal.close();step(1);window.scrollTo(0,0);break;
  case 'prev':step(-1);break;
  case 'next':step(1);break;
  case 'group':if(i!==state.group)choose(i,0);break;
  case 'pick':choose(Number(b.dataset.g),i);window.scrollTo(0,0);break;
  case 'play':Desk.toggle();break;
  case 'expand':setFocus(!focus);break;
  case 'guides':case 'numbers':case 'repeat':case 'awake':
    state[action]=!state[action];save();
    document.querySelectorAll('[data-click="'+action+'"]').forEach(el=>el.setAttribute(el.hasAttribute('aria-checked')?'aria-checked':'aria-pressed',state[action]));
    if(action==='awake')keepAwake();
    if(['numbers','guides'].includes(action))Desk.layout();
    break;
  case 'revisit':{
   const {key,group,nib,paper}=state.history[i];
   Object.assign(state,{key,group,nib,paper});
   location.hash='practice';break
  }
  case 'undo':show('Remove drill?','<p>Remove this '+title(state.history[i].key,state.history[i].group)+' drill from your log?</p><button class="primary full" data-click="delete" data-i="'+i+'">Remove drill</button><button class="textbtn full" data-click="close">Cancel</button>');break;
  case 'delete':state.history.splice(i,1);modal.close();render();break;
 }
});
document.addEventListener('change',e=>{
 const field=e.target.dataset.select;
 if(!field)return;
 state[field]=Number(e.target.value);
 if(field==='speed'){e.target.parentElement.querySelector('span').textContent=state.speed+'×';save();return}
 if(!items().includes(state.key))state.key=items()[0];
 render();
});
document.addEventListener('keydown',e=>{
 if(modal.open||page!=='practice'||e.target.matches('select,input,textarea'))return;
 if(e.key==='Escape'&&focus)setFocus(false);
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
 if(e.key===' '&&!e.target.closest('button,a')){e.preventDefault();Desk.toggle()}
});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
document.addEventListener('visibilitychange',()=>{keepAwake();pulse()});
window.addEventListener('hashchange',route);
document.querySelectorAll('[data-icon]').forEach(e=>e.replaceWith(document.createRange().createContextualFragment(icon(e.dataset.icon,e.dataset.icon==='clock'?20:23))));
timerPaint();route();keepAwake();
