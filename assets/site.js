{
const hd=document.getElementById('hd');
const isSub=document.body.classList.contains('sub');
const onScroll=()=>hd.classList.toggle('solid',isSub||scrollY>40);
addEventListener('scroll',onScroll);onScroll();
hd.addEventListener('mouseleave',()=>hd.classList.remove('closed'));

// same-page anchors: smooth scroll under the header, close menus
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a)return;
  const id=a.getAttribute('href').slice(1);if(!id)return;
  const t=document.getElementById(id);if(!t)return;
  e.preventDefault();
  hd.classList.add('closed');hd.classList.remove('open');
  t.querySelectorAll('.rv').forEach(r=>r.classList.add('in'));t.classList.add('in');
  scrollTo({top:id==='top'?0:t.getBoundingClientRect().top+scrollY-84,behavior:'smooth'});
});
document.querySelectorAll('.mega a,.mnav a').forEach(a=>a.addEventListener('click',()=>{hd.classList.add('closed');hd.classList.remove('open')}));

// hero slider (home only)
const slides=[...document.querySelectorAll('.slide')],ctrls=[...document.querySelectorAll('.hc-item')];
if(slides.length){
  let cur=0,timer;
  const go=i=>{
    slides[cur].classList.remove('on');ctrls[cur].classList.remove('on');
    cur=(i+slides.length)%slides.length;
    slides[cur].classList.add('on');void ctrls[cur].offsetWidth;ctrls[cur].classList.add('on');
    clearTimeout(timer);timer=setTimeout(()=>go(cur+1),6000);
  };
  ctrls.forEach(c=>c.onclick=()=>go(+c.dataset.i));
  timer=setTimeout(()=>go(1),6000);
}

// reveal + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('in');
  e.target.querySelectorAll('.num').forEach(n=>{
    const end=+n.dataset.n,t0=performance.now();
    const f=t=>{const p=Math.min((t-t0)/1400,1);n.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};
    requestAnimationFrame(f);
  });
  io.unobserve(e.target);
}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
// arriving with #hash: reveal target right away
if(location.hash){const t=document.getElementById(location.hash.slice(1));if(t){t.classList.add('in');t.querySelectorAll('.rv').forEach(r=>r.classList.add('in'))}}

// inquiry
const inq=document.getElementById('inq');
window.openInq=()=>inq.classList.toggle('on');
window.sendInq=e=>{
  e.preventDefault();const f=e.target,d=new FormData(f);
  const en=document.documentElement.lang==='en';
  const L=en?['Topic','Company','Name','Phone','Email','[Website inquiry] ']:['문의유형','회사명','성함','연락처','이메일','[홈페이지 문의] '];
  const body=`${L[0]}: ${d.get('type')}\n${L[1]}: ${d.get('company')||''}\n${L[2]}: ${d.get('name')}\n${L[3]}: ${d.get('contact')}\n${L[4]}: ${d.get('email')||''}\n\n${d.get('msg')||''}`;
  location.href='mailto:carnot@carnot.co.kr?subject='+encodeURIComponent(L[5]+d.get('type'))+'&body='+encodeURIComponent(body);
};
}
