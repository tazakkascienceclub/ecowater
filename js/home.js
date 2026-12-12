(function(){
var K=[['k_mape',1.07,2,'%'],['k_pdr',95,0,'%'],['k_cons',120.5,1,''],['k_fri',179.6,1,''],['k_vol',160,0,''],['k_dist',250,0,''],['k_auto',5,0,''],['k_mnf',16.0,1,'']];
var raf=0,cv,cx,W,H,el=null;
function nf(v,d){var s=v.toFixed(d);return I18N.lang==='id'?s.replace('.',','):s}
function size(){if(!cv)return;var r=cv.parentNode.getBoundingClientRect(),dp=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*dp;cv.height=H*dp;cx.setTransform(dp,0,0,dp,0,0)}
function frame(ts){
  if(!el)return;var rtl=document.documentElement.dir==='rtl',X=function(x){return rtl?W-x:x},cs=getComputedStyle(document.documentElement),pri=cs.getPropertyValue('--pri').trim(),acc=cs.getPropertyValue('--acc').trim();
  cx.clearRect(0,0,W,H);var t=ts/1000,base=H*.9,lv=base-H*.05*(.5+.5*Math.sin(t*.35));
  [0,1,2].forEach(function(k){cx.beginPath();cx.moveTo(0,H);for(var x=0;x<=W;x+=6){cx.lineTo(x,lv+k*9+Math.sin(x/70+t*(1+k*.4))*(7-k*1.5)+Math.sin(x/23-t*1.7)*2)}cx.lineTo(W,H);cx.closePath();cx.fillStyle=pri;cx.globalAlpha=.16+k*.07;cx.fill()});cx.globalAlpha=1;
  var sm=W<700,nx=X(W*(sm?.78:.72)),gx=X(W*.95),ty=H*(sm?.74:.5);if(sm)cx.globalAlpha=.6;
  cx.strokeStyle=pri;cx.lineWidth=3;cx.beginPath();cx.moveTo(nx,ty+36);cx.lineTo(nx,lv);cx.stroke();
  cx.save();cx.translate(nx,ty);cx.rotate(rtl?.35:-.35);cx.fillStyle=acc;cx.globalAlpha=.9;cx.fillRect(-26,-10,52,14);cx.restore();cx.globalAlpha=1;
  cx.fillStyle=pri;cx.fillRect(nx-9,ty+14,18,22);cx.beginPath();cx.arc(nx,ty+8,3,0,6.3);cx.fill();
  cx.fillStyle=pri;cx.globalAlpha=.85;cx.fillRect(gx-18,ty+8,36,40);cx.fillStyle=acc;cx.fillRect(gx-4,ty-18,8,26);cx.globalAlpha=1;
  cx.lineWidth=2;for(var i=0;i<4;i++){var p=((t*.45+i/4)%1),r=p*(W*.12);cx.strokeStyle=acc;cx.globalAlpha=(1-p)*.7;cx.beginPath();cx.arc(nx,ty+8,r+6,rtl?Math.PI*.78:-Math.PI*.22,rtl?Math.PI*1.22:Math.PI*.22);cx.stroke()}
  var q=(t*.35)%1,px=nx+(gx-nx)*q,py=ty+8-Math.sin(q*Math.PI)*H*.12;cx.globalAlpha=1;cx.fillStyle=acc;cx.beginPath();cx.arc(px,py,5,0,6.3);cx.fill();cx.globalAlpha=.4;cx.beginPath();cx.arc(px-(gx-nx)*.02,py+2,3,0,6.3);cx.fill();cx.globalAlpha=1;
  raf=requestAnimationFrame(frame);
}
function count(e){
  var to=+e.dataset.to,d=+e.dataset.d,t0=null,u=e.dataset.u;
  function s(ts){if(t0===null)t0=ts;var p=Math.min(1,(ts-t0)/1400),v=to*(1-Math.pow(1-p,3));e.textContent=nf(v,d)+u;if(p<1)requestAnimationFrame(s)}requestAnimationFrame(s)}
window.PageHome={
 render:function(host){
  this.destroy();el=host;
  var go=[['article','nav_article','h_go_a'],['team','nav_team','h_go_t'],['institution','nav_inst','h_go_i'],['gallery','nav_gallery','h_go_g'],['dashboard','nav_dash','h_go_d'],['testimoni','nav_testi','h_go_s']];
  host.innerHTML='<div class="hero"><canvas id="hc"></canvas><div class="wrap hin"><div class="badge rv">'+T('h_badge')+'</div><h1 class="rv">'+T('art_title').replace('EcoWater','<span class="grad">EcoWater</span>')+'</h1><p class="lead rv">'+T('h_sum')+'</p><div class="rv"><a class="btn p" href="#article">'+T('h_cta1')+'</a> <a class="btn" href="#dashboard">'+T('h_cta2')+'</a></div></div></div>'+
  '<div class="wrap page"><h3 class="rv">'+T('h_keys')+'</h3><div class="keys">'+K.map(function(k){return '<div class="key rv"><b dir="ltr" class="cnt" data-to="'+k[1]+'" data-d="'+k[2]+'" data-u="'+k[3]+'">'+nf(k[1],k[2])+k[3]+'</b><span>'+T(k[0])+'</span></div>'}).join('')+'</div>'+
  '<h3 class="rv" style="margin-top:44px">'+T('h_go')+'</h3><div class="tiles">'+go.map(function(g){return '<a class="tile rv" href="#'+g[0]+'"><b>'+T(g[1])+'</b><span>'+T(g[2])+'</span></a>'}).join('')+'</div></div>';
  cv=host.querySelector('#hc');cx=cv.getContext('2d');size();window.addEventListener('resize',size);
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){frame(1000);cancelAnimationFrame(raf)}else raf=requestAnimationFrame(frame);
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);io.unobserve(e.target)}})},{threshold:.6});host.querySelectorAll('.cnt').forEach(function(c){io.observe(c)})}
 },
 destroy:function(){cancelAnimationFrame(raf);el=null;window.removeEventListener('resize',size)}
};
})();
