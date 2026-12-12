(function(){
var R={home:PageHome,article:PageArticle,team:PageTeam,institution:PageInstitution,gallery:PageGallery,dashboard:PageDashboard,testimoni:PageTestimoni};
var NAV=[['home','nav_home'],['article','nav_article'],['team','nav_team'],['institution','nav_inst'],['gallery','nav_gallery'],['dashboard','nav_dash'],['testimoni','nav_testi']];
var view=document.getElementById('view'),cur='home',rio=null;
function route(){var h=(location.hash||'#home').slice(1);return R[h]?h:'home'}
function reveal(){
  if(rio)rio.disconnect();var els=view.querySelectorAll('.rv');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  rio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}})},{threshold:.08});
  els.forEach(function(e){rio.observe(e)});setTimeout(function(){els.forEach(function(e){e.classList.add('in')})},2500);
}
function chrome(){
  document.getElementById('menu').innerHTML=NAV.map(function(n){return '<a href="#'+n[0]+'" data-r="'+n[0]+'" class="'+(n[0]===cur?'on':'')+'">'+T(n[1])+'</a>'}).join('');
  document.querySelectorAll('#langs button').forEach(function(b){b.classList.toggle('on',b.dataset.l===I18N.lang)});
  document.getElementById('foot').textContent=I18N.raw('foot');
  document.title='Eco Water · '+I18N.raw(NAV.filter(function(n){return n[0]===cur})[0][1]);
  var tb=document.getElementById('themeBtn');tb.textContent=document.documentElement.dataset.theme==='dark'?'☾':'☀';
}
function show(scroll){
  var n=route();if(cur&&R[cur]&&cur!==n&&R[cur].destroy)R[cur].destroy();cur=n;chrome();
  R[cur].render(view);reveal();if(scroll)window.scrollTo(0,0);
  var a=document.querySelector('#menu a.on');if(a&&a.scrollIntoView)try{a.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}
}
window.addEventListener('hashchange',function(){show(true)});
document.querySelectorAll('#langs button').forEach(function(b){b.onclick=function(){I18N.set(b.dataset.l);var y=scrollY;show(false);window.scrollTo(0,y)}});
document.getElementById('themeBtn').onclick=function(){var h=document.documentElement,t=h.dataset.theme==='dark'?'light':'dark';h.dataset.theme=t;try{localStorage.setItem('ew-theme',t)}catch(e){}chrome()};
try{var l=localStorage.getItem('ew-lang');if(l&&I18N.D[l])I18N.set(l);else I18N.set('id');var t=localStorage.getItem('ew-theme');if(t)document.documentElement.dataset.theme=t}catch(e){I18N.set('id')}
cur=null;show(true);
})();
