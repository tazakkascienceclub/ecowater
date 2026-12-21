(function(){
/* Order and bios from the team (PERKENALAN PERSONAL, English version). Videos: assets/team/<key>.mp4 = 720x2560, colour on top, alpha mask below. */
function P(k,o){o.video='assets/team/'+k+'.mp4';o.poster='assets/team/'+k+'.webp';o.thumb='assets/team/'+k+'-thumb.webp';return o}
var M=[
 ['Muhammad Afuza','Attaqi','#facc15',P('afuza',{bio:'My name is Muhammad Afuza Attaqi. You can call me Afuza. I am from class 4C. I come from Bandar, Batang. I was born on August 17th, 2011.',ig:'aafuzaa'})],
 ['Tafaul','Marwa','#7fe0a8',P('tafaul',{bio:'My name is Tafaul Marwa. You can call me Tafaul. I am from class 4C. I come from Batang. I was born in Batang, on September 29th, 2010.'})],
 ['Muhammad Faizul','Akbar','#f472b6',P('faizul',{bio:'My name is Muhammad Faizul Akbar. You can call me Faizul. I am from class 4C. I come from Bandar, Batang. I was born in Bogor, on June 14th, 2011.',ig:'Dazbar'})],
 ['Muhamad Zuhril','Anam','#ff8a3d',P('anam',{bio:'My name is Muhamad Zuhril Anam. You can call me Zuhril. I am from class 4B. I come from Tegal Regency. I was born in Tegal, on February 1st, 2011.',ig:'muzan_01'})],
 ['Fayyad Muhammad','Azka','#a78bfa',P('fayyad',{bio:'My name is Fayyad Muhammad Azka. You can call me Azka. I am from class 3 Intensive B, or 11B. I come from Samarinda, East Kalimantan. I was born on March 20th, 2010.',ig:'mhmmdazka_20'})],
 ['Muhammad Iqbal Al','Baihaqi','#4cc3ff',P('iqbal',{bio:'My name is Muhammad Iqbal Al Baihaqi. You can call me Iqbal. I am from class 4C. I come from Demak. I was born in Demak, on March 1st, 2011.',ig:'iqbalalbaihaqi'})]
];
var DUR=6000,dur=6000,cur=0,paused=false,t0=0,el=null,raf=0,cv,cx,parts=[],W=0,H=0,keyH=null,elapsed=0,last=0,vid=null;
function accent(){return M[cur][2]}
function rgba(h,a){var n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+((n>>8)&255)+','+(n&255)+','+a+')'}
function size(){var r=cv.parentNode.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);parts=[];for(var i=0;i<60;i++)parts.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.5,v:Math.random()*.4+.1,p:Math.random()*6})}
function draw(ts){
  var ac=accent(),g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#030c1c');g.addColorStop(1,'#0a2347');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  var rtl=document.documentElement.dir==='rtl',sw=Math.sin(ts/1800)*.05;
  [[.28,1],[.72,-1]].forEach(function(b,i){var x=(rtl?1-b[0]:b[0])*W,gr=cx.createLinearGradient(x,0,W/2,H*.85);gr.addColorStop(0,rgba(ac,.38));gr.addColorStop(1,rgba(ac,0));cx.fillStyle=gr;cx.beginPath();cx.moveTo(x-8,0);cx.lineTo(x+8,0);cx.lineTo(W/2+W*(.2+sw*(i?-1:1)),H*.9);cx.lineTo(W/2-W*(.2-sw*(i?-1:1)),H*.9);cx.closePath();cx.fill()});
  var hy=H*.72;cx.strokeStyle=rgba(ac,.35);cx.lineWidth=1;
  for(var i=0;i<14;i++){var p=((i+ts/1400)%14)/14,y=hy+(H-hy)*p*p;cx.globalAlpha=.15+p*.7;cx.beginPath();cx.moveTo(0,y);cx.lineTo(W,y);cx.stroke()}
  cx.globalAlpha=.6;for(var k=-12;k<=12;k++){cx.beginPath();cx.moveTo(W/2+k*W*.012,hy);cx.lineTo(W/2+k*W*.14,H);cx.stroke()}
  cx.globalAlpha=1;var gl=cx.createRadialGradient(W/2,hy,0,W/2,hy,W*.4);gl.addColorStop(0,rgba(ac,.35));gl.addColorStop(1,rgba(ac,0));cx.fillStyle=gl;cx.fillRect(0,hy-H*.2,W,H*.4);
  cx.fillStyle=rgba(ac,.8);parts.forEach(function(p){p.y-=p.v;if(p.y<0){p.y=H;p.x=Math.random()*W}cx.globalAlpha=.3+.4*Math.sin(ts/600+p.p);cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fill()});cx.globalAlpha=1;
}
function tick(ts){
  if(!el)return;draw(ts);
  var pr;if(vid&&vid.duration){pr=vid.currentTime/vid.duration}else{if(!paused){elapsed+=ts-(last||ts);if(elapsed>=dur)go(cur+1)}pr=elapsed/dur}last=ts;
  var bar=el.querySelector('.pbar i');if(bar)bar.style.width=Math.min(100,pr*100)+'%';
  raf=requestAnimationFrame(tick);
}
function ini(n){return n.split(' ').map(function(w){return w[0]}).slice(0,2).join('')}
function fig(i){
  var m=M[i],ac=m[2],ex=m[3];
  if(ex&&ex.video)return '<div class="fig e'+i+'" style="--ac:'+ac+'"><img class="vp" src="'+ex.poster+'" alt=""><canvas class="vc" width="720" height="1280"></canvas></div>';
  return '<div class="fig e'+i+'" style="--ac:'+ac+'"><svg class="sil" viewBox="0 0 200 340" aria-hidden="true"><defs><linearGradient id="sg'+i+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+ac+'" stop-opacity=".95"/><stop offset="1" stop-color="'+ac+'" stop-opacity=".25"/></linearGradient></defs><circle cx="100" cy="72" r="46" fill="url(#sg'+i+')"/><path d="M10 340V250c0-44 40-70 90-70s90 26 90 70v90z" fill="url(#sg'+i+')"/><path d="M100 184l-14 22 14 54 14-54z" fill="#06182f" opacity=".55"/></svg><span class="ph phl">'+T('team_ph')+'</span></div>';
}
function mountVideo(){
  var m=M[cur][3];if(!m||!m.video)return;var c=el.querySelector('.vc');if(!c)return;
  var v=document.createElement('video');v.src=m.video;v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';vid=v;
  v.addEventListener('ended',function(){if(vid===v&&!paused)go(cur+1)});
  v.addEventListener('error',function(){if(vid===v)vid=null});
  var gl=c.getContext('webgl',{premultipliedAlpha:true,alpha:true});
  if(!gl){vid=null;c.remove();return}
  function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
  var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision mediump float;uniform sampler2D t;varying vec2 u;void main(){vec3 c=texture2D(t,vec2(u.x,u.y*.5)).rgb;float a=texture2D(t,vec2(u.x,.5+u.y*.5)).r*smoothstep(1.,.93,u.y);gl_FragColor=vec4(c*a,a);}'));
  gl.linkProgram(p);gl.useProgram(p);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  var l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  var tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)});gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  if(!paused)v.play().catch(function(){});
  var pv=c.parentNode.querySelector('.vp'),shown=false;
  (function loop(){if(vid!==v)return;if(v.readyState>=2){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,v);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(!shown&&v.currentTime>0){shown=true;c.style.opacity=1;if(pv)pv.style.opacity=0}}requestAnimationFrame(loop)})();
}
function info(){
  var m=M[cur];
  el.querySelector('.who').innerHTML='<div class="lbl">'+T('team_lbl')+'</div><div class="fn" dir="ltr">'+m[0]+'</div><div class="ln" dir="ltr" style="color:'+m[2]+'">'+m[1]+'</div>';
  var x=m[3]||{};el.querySelector('.pcard').innerHTML='<b>'+T('team_role')+'</b><span>'+T('in_name')+'</span>'+(x.bio?'<p lang="en" dir="ltr">'+x.bio+'</p>':'<p><span class="ph">'+T('team_prof')+'</span></p>')+(x.ig?'<a class="ig" dir="ltr" href="https://www.instagram.com/'+x.ig+'/" target="_blank" rel="noopener">Instagram @'+x.ig+'</a>':'');
  el.querySelector('.pcard').style.setProperty('--ac',m[2]);
  el.querySelector('.cnt').textContent=(cur+1)+' / '+M.length;
  el.querySelectorAll('.th').forEach(function(t,i){t.classList.toggle('on',i===cur)});
  el.querySelector('.pbar i').style.background=m[2];
  var fh=el.querySelector('.figwrap');vid=null;fh.innerHTML=fig(cur);mountVideo();
}
function go(i){if(vid){vid.pause();vid.removeAttribute('src');vid.load()}cur=(i+M.length)%M.length;elapsed=0;last=0;info()}
window.PageTeam={
 render:function(host){
  this.destroy();cur=0;paused=false;elapsed=0;last=0;
  host.innerHTML='<div class="page team"><div class="wrap"><div class="rv"><div class="eyebrow">RIVORA</div><h2 class="pt">'+T('team_t')+'</h2><p class="lead">'+T('team_sub')+'</p></div>'+
  '<div class="stage"><canvas class="sc"></canvas><div class="figwrap"></div><div class="who"></div><div class="pcard"></div><div class="ctl"><button class="ib" id="tp" aria-label="'+A('prev')+'">‹</button><button class="ib" id="tpl" aria-label="'+A('pause')+'">❚❚</button><button class="ib" id="tn" aria-label="'+A('next')+'">›</button><span class="cnt" dir="ltr"></span></div><div class="pbar"><i></i></div></div>'+
  '<div class="thumbs">'+M.map(function(m,i){return '<button class="th" data-i="'+i+'" style="--ac:'+m[2]+'" aria-label="'+m[0]+' '+m[1]+'">'+(m[3]&&m[3].thumb?'<img src="'+m[3].thumb+'" alt="" loading="lazy">':'<span>'+ini(m[0]+' '+m[1])+'</span>')+'</button>'}).join('')+'</div></div></div>';
  el=host;cv=host.querySelector('.sc');cx=cv.getContext('2d');size();
  host.querySelector('#tp').onclick=function(){go(cur-1)};host.querySelector('#tn').onclick=function(){go(cur+1)};
  var pb=host.querySelector('#tpl');pb.onclick=function(){paused=!paused;if(vid){if(paused)vid.pause();else vid.play().catch(function(){})}pb.textContent=paused?'▶':'❚❚';pb.setAttribute('aria-label',A(paused?'play':'pause'))};
  host.querySelectorAll('.th').forEach(function(t){t.onclick=function(){go(+t.dataset.i)}});
  keyH=function(e){if(!el)return;var rtl=document.documentElement.dir==='rtl';if(e.key==='ArrowRight')go(cur+(rtl?-1:1));else if(e.key==='ArrowLeft')go(cur+(rtl?1:-1));else if(e.key===' '&&e.target===document.body){e.preventDefault();pb.onclick()}};
  document.addEventListener('keydown',keyH);window.addEventListener('resize',size);
  info();raf=requestAnimationFrame(tick);
 },
 destroy:function(){cancelAnimationFrame(raf);el=null;vid=null;if(keyH){document.removeEventListener('keydown',keyH);keyH=null}window.removeEventListener('resize',size)}
};
})();
