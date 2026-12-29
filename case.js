(function(){
var d=document,h=d.documentElement,$=function(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))},still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// headings: line-by-line reveal
$('.rise>span').forEach(function(s,i){var l=d.createElement('span');l.className='ln';while(s.firstChild)l.appendChild(s.firstChild);s.appendChild(l);var n=Array.prototype.indexOf.call(s.parentNode.children,s);l.style.transitionDelay=n*.12+'s'});
var seen='IntersectionObserver'in window&&!still?new IntersectionObserver(function(es){var k=0;es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;seen.unobserve(t);if(t.classList.contains('item')){var w=k++*90;setTimeout(function(){t.classList.remove('w')},w)}else t.classList.add('in')})},{threshold:.08,rootMargin:'0px 0px -5% 0px'}):null;
function watch(x){if(seen)seen.observe(x);else x.classList.add('in')}
$('.rise').forEach(watch);
var items=$('.item');if(seen)items.forEach(function(x){x.classList.add('w');watch(x)});
// header + depth scroll
var top=d.querySelector('.top'),fly=d.querySelector('.fly'),cards=$('.fc'),bar=d.querySelector('.bar i'),ly=scrollY,tick=0,P=[[-.62,-.3],[.64,.24],[.18,-.62],[-.5,.5],[.7,-.36],[-.76,.06],[.34,.6],[-.2,-.64],[.76,.02],[-.6,-.42],[-.08,.64],[.56,-.5],[-.7,.36],[.5,.46]];
function draw(){tick=0;var y=scrollY;top.classList.toggle('s',y>40);
 if(Math.abs(y-ly)>4){var hide=y>ly&&y>300;top.classList.toggle('h',hide);h.classList.toggle('nav-on',!hide);ly=y}
 if(!fly||still)return;var r=fly.getBoundingClientRect(),vh=innerHeight,vw=innerWidth;if(r.bottom<-vh||r.top>vh)return;
 var p=Math.min(1,Math.max(0,-r.top/(r.height-vh))),n=cards.length;bar.style.transform='scaleX('+p+')';
 cards.forEach(function(c,i){var t=p*(n+5)-i+1.2,q=t/6.2;if(q<=0||q>=1){c.style.visibility='hidden';c.style.opacity=0;return}
  var z=-2600+q*3420,a=P[i%P.length],sm=vw<700,k=(1100-z)/1100*(.46+q*q*.62),o=Math.min(1,q*5,(1-q)*7),X=a[0]*vw*(sm?.8:1),Y=sm?(a[1]<0?-1:1)*(.42+Math.abs(a[1])*.5)*vh:a[1]*vh*1.05;
  c.style.visibility='visible';c.style.opacity=o;c.style.zIndex=Math.round(q*100);c.style.pointerEvents=o>.6?'auto':'none';
  c.style.transform='translate3d('+X*k+'px,'+Y*k+'px,'+z+'px) rotateY('+(-a[0]*22)+'deg) rotateX('+a[1]*10+'deg)'})}
function req(){if(!tick)tick=requestAnimationFrame(draw)}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);h.classList.add('nav-on');draw();
// category rows: photo follows the pointer
var pk=d.querySelector('.peek');if(pk&&matchMedia('(hover:hover)').matches&&!still){var im=pk.querySelector('img'),mx=0,my=0,x=0,y=0,on=0,run=0;
 function go(){x+=(mx-x)*.14;y+=(my-y)*.14;pk.style.transform='translate('+(x+28)+'px,'+(y-112)+'px) rotate('+Math.max(-9,Math.min(9,(mx-x)*.05))+'deg)';run=on||Math.abs(mx-x)>1?requestAnimationFrame(go):0}
 $('.row').forEach(function(r){r.addEventListener('pointerenter',function(e){im.src=r.dataset.src;if(!on){x=e.clientX;y=e.clientY}on=1;pk.classList.add('on')});r.addEventListener('pointermove',function(e){mx=Math.min(e.clientX,innerWidth-360);my=e.clientY;if(!run)run=requestAnimationFrame(go)});r.addEventListener('pointerleave',function(){on=0;pk.classList.remove('on')})})}
// filter
var chips=$('.chips button'),grid=d.getElementById('grid');
function filter(f,jump){chips.forEach(function(b){var a=b.dataset.f===f;b.classList.toggle('on',a);b.setAttribute('aria-pressed',a)});
 var k=0;items.forEach(function(x){var ok=f==='all'||(' '+x.dataset.cats+' ').indexOf(' '+f+' ')>=0;if(seen)seen.unobserve(x);x.hidden=!ok;if(ok&&seen){x.style.transition='none';x.classList.add('w');x.offsetWidth;x.style.transition='';seen.observe(x)}});
 var s=grid.getBoundingClientRect().top;if(jump&&s<0)scrollTo({top:scrollY+s-150,behavior:'auto'})}
chips.forEach(function(b){b.addEventListener('click',function(){filter(b.dataset.f,1);b.scrollIntoView({block:'nearest',inline:'center'})})});
var act=d.querySelector('.chips a.on');if(act)act.parentNode.scrollLeft=act.offsetLeft-innerWidth/2+act.offsetWidth/2;
// case window
var m=d.createElement('div');m.className='cm';m.innerHTML='<div class="box" role="dialog" aria-modal="true" aria-labelledby="cst"><button type="button" class="x" aria-label="닫기">×</button><div class="ct"></div></div>';d.body.appendChild(m);var last,ct=m.querySelector('.ct');
function E(s){var t=d.createElement('i');t.textContent=s;return t.innerHTML}
function open(id,b){var c=window.CASES[id];if(!c)return;last=b;var plain=!c.st&&!c.gal.length;
 var s='<img class="cv'+(plain?' full':'')+'" src="'+c.i+'" alt=""><div class="cs" style="--c:'+c.c+';--b:'+c.g+'"><span class="tag">'+E(c.b)+'</span><h3 id="cst">'+E(c.n)+'</h3><p class="sb">'+E(c.s)+'</p>';
 if(c.st){s+='<ul class="st">'+c.st.map(function(x){return'<li><b><u style="text-decoration:none" data-c="'+x[0]+'">'+x[0]+'</u><i>'+E(x[1])+'</i></b><span>'+E(x[2])+'</span></li>'}).join('')+'</ul><p class="ds">'+E(c.ds)+'</p><h4>이렇게 진행했어요</h4><ul class="pt">'+c.pt.map(function(x){return'<li>'+E(x)+'</li>'}).join('')+'</ul>';
}
 if(c.gal.length)s+='<h4>대표 디자인</h4><div class="gal">'+c.gal.map(function(g){return'<a href="'+g+'" target="_blank" rel="noopener"><img src="'+g+'" alt="'+E(c.n)+' 디자인" loading="lazy"></a>'}).join('')+'</div>';
 if(c.st){if(c.ps)s+='<h4>'+(id==='hair-loss'?'대표 참여 블로거':'대표 블로그 3건')+'</h4><ul class="ps">'+c.ps.map(function(x){return'<li><div><b>'+E(x[0])+'</b><span>'+E(x[1])+'</span></div><em>ID ●●●●●●</em></li>'}).join('')+'</ul>'}
 
 var n=[];if(c.ps)n.push('참여자 보호를 위해 블로그 아이디는 가리고, 글 제목은 일부를 가리거나 주제로 표시했습니다.');if(c.ai)n.push('사진은 이해를 돕기 위한 연출 이미지입니다.');
 if(n.length)s+='<p class="nt">'+n.join(' ')+'</p>';ct.innerHTML=s+'</div>';
 m.classList.add('on');m.querySelector('.box').scrollTop=0;d.body.style.overflow='hidden';m.querySelector('.x').focus({preventScroll:true});
 if(!still)$('[data-c]',ct).forEach(function(u){var v=+u.dataset.c;if(!v||v<10)return;var t0=performance.now();(function f(t){var q=Math.min(1,Math.max(0,(t-t0)/900));u.textContent=Math.round(v*(1-Math.pow(1-q,3)));if(q<1)requestAnimationFrame(f)})(t0)})}
function close(){m.classList.remove('on');d.body.style.overflow='';if(last)last.focus({preventScroll:true})}
d.addEventListener('click',function(e){var b=e.target.closest('[data-id]');if(b)open(b.dataset.id,b);else if(e.target===m||e.target.className==='x')close()});
d.addEventListener('keydown',function(e){if(!m.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='Tab'){e.preventDefault();m.querySelector('.x').focus()}});
})();
