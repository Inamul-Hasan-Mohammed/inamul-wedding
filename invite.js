const $ = selector => document.querySelector(selector);
const walima = document.body.dataset.version === 'walima';
const venue = 'N.R Convention, Attapur, Pillar Number 235, Opposite Fish Building, Hyderabad, Telangana, India';
const events = [
  {name:'Nikah', title:'Nikah & Dinner', day:'Sunday, 3 January 2027', start:'2027-01-03T20:30:00+05:30', time:'Nikah at 8:30 PM · Dinner follows'},
  {name:'Walima', title:'Walima', day:'Tuesday, 5 January 2027', start:'2027-01-05T21:00:00+05:30', time:'Dinner at 9:00 PM'}
].slice(walima ? 1 : 0);

$('#directions').href = 'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(venue);
const localPreview = location.protocol==='file:' || ['localhost','127.0.0.1'].includes(location.hostname);
const shareMessage = walima || localPreview ?
  'You are warmly invited to the '+events.map(e=>e.name).join(' and ')+' of Mohammed Inamul Hasan in Hyderabad.\n'+
  events.map(e=>e.title+' · '+e.day+' · '+e.time.replace(' PM',' PM IST')).join('\n')+'\n'+
  (localPreview ? venue : location.href.split(/[?#]/)[0]) :
  `*Assalamu Alaikum Wa Rahmatullahi Wa Barakatuh*

With the blessings of Almighty Allah, we cordially invite you and your family to celebrate the Nikah and Walima of

*Mohammed Inamul Hasan (Ishaq)*
&
*Javairia Mujahed*

Your gracious presence and heartfelt duas would mean a great deal to us.

💌 *A special invitation awaits you.*

Please tap the link below and open the envelope to experience our complete wedding invitation, including the ceremony details, venue directions and countdown.

👇 *Tap here to open your invitation*
${new URL('./', location.href).href}

We look forward to celebrating these blessed occasions with you and your family.

*JazakAllahu Khairan.*`;
$('#share').href = 'https://wa.me/?text='+encodeURIComponent(shareMessage);

function calendar(event) {
  const utc = date => date.toISOString().replace(/[-:]/g,'').replace('.000','');
  const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding Invitation//EN','BEGIN:VEVENT',
    'UID:'+event.name+'-202701-mohammed-inamul-hasan@invitation.local',
    'DTSTAMP:'+utc(new Date()),'DTSTART:'+utc(new Date(event.start)),
    'SUMMARY:'+event.title+' - Mohammed Inamul Hasan',
    'LOCATION:'+venue.replaceAll(',', '\\,'),'END:VEVENT','END:VCALENDAR',''];
  const data = lines.map(line=>line.replace(/(.{70})(?=.)/g,'$1\r\n ')).join('\r\n');
  return URL.createObjectURL(new Blob([data],{type:'text/calendar;charset=utf-8'}));
}
function countdown(){
  const now = Date.now();
  const next = events.find(e=>Date.parse(e.start)>now);
  if(!next){
    $('#until').textContent='Thank you for your duas';
    $('#count').parentNode.querySelector('small').hidden=true;
    $('#count').hidden=true;
    return;
  }
  $('#until').textContent='Time until the '+next.name;
  const s = Math.ceil((Date.parse(next.start)-now)/1000);
  $('#count').innerHTML=[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60]
    .map((v,i)=>`<div>${String(v).padStart(2,'0')}<span>${['Days','Hours','Minutes','Seconds'][i]}</span></div>`).join('');
}
let timer;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
// Count distinct touched cells so repeated strokes in one spot don't reveal the date.
const scratch=$('#scratch'), canvas=$('canvas'), ctx=canvas.getContext('2d');
const dateText=walima?'5 January 2027':'3 & 5 January 2027';
$('#scratch span').textContent=dateText;
const ratio=Math.max(2,Math.ceil(window.devicePixelRatio||1));
canvas.width=320*ratio;canvas.height=88*ratio;ctx.scale(ratio/2,ratio/2);
const gold=ctx.createLinearGradient(0,0,640,176);
['#bc8d42','#ffe8a8','#d7a356','#f7dc95'].forEach((c,i)=>gold.addColorStop(i/3,c));
ctx.fillStyle=gold;
ctx.fillRect(0,0,640,176);
for(let i=0;i<18000;i++){
  ctx.fillStyle=i%2?'#fff5':'#6522';
  ctx.fillRect(Math.random()*640,Math.random()*176,2,2);
}
ctx.fillStyle='#62461e';
ctx.font='40px Georgia';
ctx.textAlign='center';
ctx.fillText('✧   ✦   ✧',320,103);
ctx.globalCompositeOperation='destination-out';
const touched=new Set();
let dragging=false,moved=false;
function reveal(){
  scratch.classList.add('revealed');
  scratch.style.touchAction='auto';
  scratch.setAttribute('aria-label',dateText);
  $('#hint').textContent=dateText;
  $('#hint').style.clipPath='inset(100%)';
}
scratch.onpointerdown=e=>{
  if(scratch.classList.contains('revealed'))return;
  pauseTour();
  scratch.setPointerCapture(e.pointerId);
  dragging=true;
  moved=false;
};
scratch.onpointerup=scratch.onpointercancel=()=>dragging=false;
scratch.onpointermove=e=>{
  if(!dragging || scratch.classList.contains('revealed'))return;
  const box=canvas.getBoundingClientRect();
  const x=(e.clientX-box.left)*640/box.width, y=(e.clientY-box.top)*176/box.height;
  if(x<0||y<0||x>640||y>176)return;
  ctx.beginPath();
  ctx.arc(x,y,46,0,Math.PI*2);
  ctx.fill();
  touched.add(Math.floor(x/40)+16*Math.floor(y/44));
  moved=touched.size>1;
  if(touched.size>=12)reveal();
};
scratch.onclick=e=>{if(!moved||!e.detail)reveal()};

// Play directly from the envelope gesture so mobile browsers permit audio.
const sound=$('#sound');
const audio=new Audio();
audio.preload='none';
audio.loop=true;
audio.src=new URL('assets/ar-rum-30-21.mp3',document.currentScript.src).href;
function updateSound(){
  const playing=!audio.paused && !audio.ended;
  const label=(playing?'Pause':'Play')+' Surah Ar-Rum 30:21';
  sound.setAttribute('aria-pressed',String(playing));
  sound.setAttribute('aria-label',label);
  sound.title=label;
  $('#recite').textContent=playing?'Pause recitation':'Play recitation';
}
audio.onplay=audio.onpause=audio.onended=updateSound;
updateSound();
async function playRecitation(){
  try{
    await audio.play();
  }catch(error){
    if(error.name==='AbortError')return;
    updateSound();
    sound.title='Recitation unavailable. Tap to retry.';
    $('#recite').textContent=sound.title;
    sound.setAttribute('aria-label',sound.title);
  }
}
sound.onclick=()=>audio.paused?playRecitation():audio.pause();

// The two versions share a layout but only render events on this guest's invitation.
for(const event of events){
  const section=document.createElement('section');
  const nikah=event.name==='Nikah';
  section.id=event.name.toLowerCase();
  section.className=nikah?'event arch':'event white';
  section.dataset.title=event.title;
  section.innerHTML=`
    ${$('.crest').outerHTML}
    <h2>${event.title.replace('&','<span class="amp">&amp;</span>')}</h2>
    <div lang="ar" dir="rtl">إِنْ شَاءَ اللَّهُ</div>
    <em>Insha’Allah</em>
    <div class="label">${event.day.split(',')[0]}</div>
    <div class="rule number">${nikah?'03':'05'}</div>
    <div class="label">January 2027</div>
    <em>${nikah?'24th':'26th'} Rajab 1448 Hijri</em>
    <div class="rule" aria-hidden="true">❧</div>
    <strong>${event.time.split(' · ')[0]} IST</strong>
    ${nikah?'<em>Dinner follows</em>':''}
    <button class="action"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10H21M8 2V7M16 2V7M7 14h2m2 0h2m2 0h2M7 17h2m2 0h2"/></svg>Add to Calendar</button>
    <small>Hijri dates are subject to local moon sighting.</small>`;
  $('#events').append(section);
  const file=calendar(event);
  section.querySelector('button').onclick=()=>{
    const modal=$('#calendar');
    modal.querySelector('p').textContent=event.title+' · '+event.day;
    const [google,ics]=modal.querySelectorAll('a');
    const utc=new Date(event.start).toISOString().replace(/[-:]/g,'').replace('.000','');
    google.href='https://calendar.google.com/calendar/render?'+new URLSearchParams({
      action:'TEMPLATE',text:event.title+' – Mohammed Inamul Hasan (Ishaq)',location:venue,
      dates:utc+'/'+utc,ctz:'Asia/Kolkata',details:event.time+' (Indian Standard Time)'
    });
    ics.href=file;
    ics.download=event.name+'.ics';
    modal.showModal();
  };
}
const chapters=[...document.querySelectorAll('section')];
$('header').insertAdjacentHTML('afterbegin','<div class="paper" aria-hidden="true"></div>');
const go=section=>{
  section.focus({preventScroll:true});
  section.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
};
const observe=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting)entry.target.classList.add('seen');
},{threshold:.08});
const dots=chapters.map((section,i)=>{
  const content=document.createElement('div');
  content.className='content';
  content.append(...section.childNodes);
  section.append(content);
  section.insertAdjacentHTML('afterbegin','<div class="paper" aria-hidden="true"></div>');
  section.tabIndex=-1;
  section.setAttribute('aria-label',section.dataset.title);
  const dot=document.createElement('button');
  dot.title=section.dataset.title;
  dot.setAttribute('aria-label',dot.title);
  dot.onclick=()=>go(section);
  $('nav').append(dot);
  const link=document.createElement('button');
  link.textContent=dot.title;
  link.onclick=()=>{$('#chapters').close();go(section)};
  $('#chapters div').append(link);
  if(i<chapters.length-1){
    const next=document.createElement('button');
    next.className='next';
    next.setAttribute('aria-label','Next · '+chapters[i+1].dataset.title);
    next.innerHTML='<svg viewBox="0 0 24 24"><path d="m5 9 7 7 7-7"/></svg>';
    next.onclick=()=>go(chapters[i+1]);
    section.append(next);
  }
  observe.observe(section);
  return dot;
});
function markChapter(){
  if($('main').hidden)return;
  const current=chapters.findIndex(el=>el.getBoundingClientRect().bottom>innerHeight*.45);
  dots.forEach((dot,i)=>dot.setAttribute('aria-current',String(i===current)));
}
window.addEventListener('scroll',markChapter,{passive:true});
// The reading timer runs independently of the looping recitation.
const seconds={blessing:12,memory:10,mother:10,family:15,verse:12,date:10,
  nikah:12,walima:12,venue:12,compliments:10};
const tour=$('#tour');
let frame, running=false;
function setTour(active){
  running=active;
  cancelAnimationFrame(frame);
  tour.dataset.running=String(active);
  tour.title=active?'Pause automatic scrolling':'Resume automatic scrolling';
  tour.setAttribute('aria-label',tour.title);
}
function pauseTour(){
  setTour(false);
}
function startTour(){
  const index=chapters.findIndex(el=>el.getBoundingClientRect().bottom>innerHeight*.45);
  if(index<0 || index===chapters.length-1)return;
  setTour(true);
  readChapter(index);
}
function readChapter(index){
  const chapter=chapters[index];
  const next=chapters[index+1];
  if(!next){pauseTour();return}
  const duration=seconds[chapter.id]*1000;
  const top=scrollY;
  let elapsed=0,last=performance.now(),from=null;
  function tick(now){
    if(!running)return;
    const dt=Math.max(0,now-last);
    last=now;
    if(!document.hidden){
      elapsed+=dt;
      if(chapter===scratch.closest('section') && elapsed>=4500 && !scratch.classList.contains('revealed'))reveal();
      // Pan within taller pages so the bottom lines are readable on small screens.
      const bottom=chapter.getBoundingClientRect().bottom+scrollY-innerHeight;
      const pan=Math.min(1,Math.max(0,(elapsed/duration-.25)*2));
      if(elapsed<duration){
        if(!reduced.matches && bottom>top && pan>0)scrollTo(0,top+(bottom-top)*pan*pan*(3-2*pan));
      }else{
        if(from===null)from=scrollY;
        const p=reduced.matches?1:Math.min(1,(elapsed-duration)/1050);
        scrollTo(0,from+(next.getBoundingClientRect().top+scrollY-from)*p*p*(3-2*p));
        if(p===1){readChapter(index+1);return}
      }
    }
    frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
}
tour.onclick=()=>running?pauseTour():startTour();
function manual(event){
  if(!running)return;
  if(event.type==='click'){
    const control=event.target.closest?.('button,a');
    if(!control || control.matches('#tour,#sound,#recite,#open'))return;
  }
  pauseTour();
}
for(const type of ['wheel','touchmove','click']){
  document.addEventListener(type,manual,{passive:true});
}
document.addEventListener('keydown',e=>{
  if(['Tab','ArrowUp','ArrowDown','PageDown','PageUp','Home','End',' '].includes(e.key))pauseTour();
});
let resumeOnReturn=false;
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
    resumeOnReturn=running;
    pauseTour();
  }else if(resumeOnReturn && !$('main').hidden){
    resumeOnReturn=false;
    startTour();
  }
});

setTour(false);
window.addEventListener('scroll',()=>{
  const atEnd=$('#closing').getBoundingClientRect().top<innerHeight*.45;
  tour.hidden=atEnd;
},{passive:true});
$('#menu').onclick=()=>$('#chapters').showModal();
$('#open').onclick=()=>{
  if($('header').classList.contains('opening'))return;
  if(audio.paused)playRecitation();
  $('header').classList.add('opening');
  setTimeout(()=>{
    $('header').hidden=true;
    $('main').hidden=false;
    scrollTo({top:0,behavior:'instant'});
    chapters[0].focus({preventScroll:true});
    countdown();markChapter();
    timer=setInterval(countdown,1000);
    tour.hidden=false;
    startTour();
  },reduced.matches?0:1900);
};
$('#close').onclick=()=>{
  pauseTour();
  audio.pause();
  audio.currentTime=0;
  clearInterval(timer);
  $('main').hidden=true;
  $('header').hidden=false;
  $('header').classList.remove('opening');
  scrollTo({top:0,behavior:'instant'});
  $('#open').focus({preventScroll:true});
};
$('#recite').onclick=()=>sound.click();


