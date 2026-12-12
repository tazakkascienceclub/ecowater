(function(){
var G=[['g1','assets/img/fig1.jpg','sys'],['g2','assets/img/fig2.jpg','sys'],['g3','assets/img/fig3.jpg','res'],['g4','assets/img/logo.png','inst']];
var cat='all',lb=-1,keyH=null,host=null;
function vis(){return G.map(function(g,i){return i}).filter(function(i){return cat==='all'||G[i][2]===cat})}
function show(i){lb=i;var o=host.querySelector('.lb');if(i<0){o.hidden=true;return}var g=G[i];o.hidden=false;o.querySelector('img').src=g[1];o.querySelector('img').alt=T(g[0]);o.querySelector('.cap').textContent=T(g[0]).replace(/<[^>]+>/g,'');}
function step(d){var v=vis(),k=v.indexOf(lb);if(k<0)return;show(v[(k+d+v.length)%v.length])}
window.PageGallery={
 render:function(el){
  this.destroy();host=el;
  el.innerHTML='<div class="page gal"><div class="wrap"><div class="rv"><div class="eyebrow">Eco Water</div><h2 class="pt">'+T('gal_t')+'</h2><p class="lead">'+T('gal_sub')+'</p></div><div class="filt rv">'+[['all','cat_all'],['sys','cat_sys'],['res','cat_res'],['inst','cat_inst']].map(function(c){return '<button data-c="'+c[0]+'" class="'+(c[0]===cat?'on':'')+'">'+T(c[1])+'</button>'}).join('')+'</div><div class="gg" id="gg"></div></div>'+
  '<div class="lb" hidden role="dialog" aria-modal="true"><button class="lbx ib" aria-label="'+A('close')+'">✕</button><button class="lbp ib" aria-label="'+A('prev')+'">‹</button><figure><img alt=""><figcaption class="cap"></figcaption></figure><button class="lbn ib" aria-label="'+A('next')+'">›</button></div></div>';
  var self=this;
  function grid(){el.querySelector('#gg').innerHTML=vis().map(function(i){return '<button class="gi" data-i="'+i+'"><span class="gim"><img loading="lazy" src="'+G[i][1]+'" alt="'+A(G[i][0])+'"></span><span class="gc">'+T(G[i][0])+'</span></button>'}).join('');el.querySelectorAll('.gi').forEach(function(b){b.onclick=function(){show(+b.dataset.i)}})}
  grid();
  el.querySelectorAll('.filt button').forEach(function(b){b.onclick=function(){cat=b.dataset.c;el.querySelectorAll('.filt button').forEach(function(x){x.classList.toggle('on',x===b)});grid()}});
  var lbx=el.querySelector('.lb');lbx.querySelector('.lbx').onclick=function(){show(-1)};lbx.querySelector('.lbp').onclick=function(){step(-1)};lbx.querySelector('.lbn').onclick=function(){step(1)};
  lbx.onclick=function(e){if(e.target===lbx)show(-1)};
  keyH=function(e){if(lb<0)return;var rtl=document.documentElement.dir==='rtl';if(e.key==='Escape')show(-1);else if(e.key==='ArrowRight')step(rtl?-1:1);else if(e.key==='ArrowLeft')step(rtl?1:-1)};
  document.addEventListener('keydown',keyH);
 },
 destroy:function(){if(keyH){document.removeEventListener('keydown',keyH);keyH=null}lb=-1;host=null}
};
})();
