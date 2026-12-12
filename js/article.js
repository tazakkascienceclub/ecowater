(function(){
var tab='abs',io=null;
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function cell(c,num){
  if(typeof c!=='string')return c;
  if(c.charAt(0)==='@')return T(c.slice(1));
  if(c.charAt(0)==='#'){c=c.slice(1);if(I18N.lang==='id')c=c.replace(/[.,]/g,function(x){return x==='.'?',':'.'});return '<span class="num" dir="ltr">'+c+'</span>'}
  if(I18N.D[I18N.lang]&&I18N.D[I18N.lang][c]!==undefined||I18N.D.en[c]!==undefined)return T(c);
  return /^[A-Za-z0-9 ,.±×+\-–:%()²³≈|]*$/.test(c)?'<bdi dir="ltr">'+esc(c)+'</bdi>':esc(c);
}
function table(id){
  var t=ART.tables[id],h='<figure class="tbf"><figcaption>'+T('cap_'+id)+'</figcaption><div class="tw"><table><thead><tr>'+t.h.map(function(x){return '<th>'+cell(x)+'</th>'}).join('')+'</tr></thead><tbody>';
  t.r.forEach(function(r){h+='<tr>'+r.map(function(c,i){return '<td'+(t.num&&i>0&&String(c).charAt(0)==='#'?' class="n"':'')+'>'+cell(c)+'</td>'}).join('')+'</tr>'});
  return h+'</tbody></table></div></figure>';
}
function build(id){
  var out='',toc=[];
  ART.body[id].forEach(function(b){
    var k=b[0];
    if(k==='h'){var hid=id+'-h';toc.push([hid,T(b[1])]);out+='<h3 class="ch" id="'+hid+'">'+(b[2]?'<span class="chn">'+T(b[2])+'</span>':'')+T(b[1])+'</h3>'}
    else if(k==='h2'){var sid=id+'-'+b[2];toc.push([sid,b[2]+'. '+T(b[1]),1]);out+='<h4 id="'+sid+'"><span class="rn" dir="ltr">'+b[2]+'.</span> '+T(b[1])+'</h4>'}
    else if(k==='p')out+='<p>'+T(b[1])+'</p>';
    else if(k==='kw')out+='<p class="kw"><b>'+T('kw')+':</b> <bdi dir="ltr">'+T('abs_kw')+'</bdi></p>';
    else if(k==='eq'){var e=ART.eq[b[1]];out+='<div class="eq" dir="ltr"><span>'+e[0]+'</span><b>('+e[1]+')</b></div>'}
    else if(k==='tb')out+=table(b[1]);
    else if(k==='fig')out+='<figure class="fg"><img loading="lazy" src="'+ART.figs[b[1]]+'" alt="'+esc(T('cap_'+b[1]).replace(/<[^>]+>/g,''))+'"><figcaption>'+T('cap_'+b[1])+'</figcaption></figure>';
    else if(k==='refs')out+='<ol class="refs">'+ART.refs.map(function(r){var u=r[2]||('https://doi.org/'+r[1]);return '<li><bdi dir="ltr">'+esc(r[0].replace(/^\[\d+\]\s*/,''))+' <a href="'+u+'" target="_blank" rel="noopener">'+(r[1]?'https://doi.org/'+r[1]:u)+'</a></bdi></li>'}).join('')+'</ol>';
  });
  return {html:out,toc:toc};
}
function pdfView(){
  var h='<div class="pdfv"><div class="pdfbar"><label>'+T('pg')+' <select id="pgSel">';
  for(var i=1;i<=ART.pages;i++)h+='<option value="'+i+'">'+i+' / '+ART.pages+'</option>';
  h+='</select></label><button class="btn" id="pgP">‹</button><button class="btn" id="pgN">›</button><span class="sp"></span><button class="btn" id="zM">−</button><input type="range" id="zR" min="50" max="300" step="10" value="100" aria-label="'+A('zoom')+'"><button class="btn" id="zP">+</button><b id="zV" dir="ltr">100%</b></div><div class="pdfbox" id="pdfbox" dir="ltr"><img id="pdfimg" alt="PDF" src="assets/pages/p-01.jpg"></div></div>';
  return h;
}
function bindPdf(root){
  var pg=1,z=100,sel=root.querySelector('#pgSel'),img=root.querySelector('#pdfimg'),zr=root.querySelector('#zR'),zv=root.querySelector('#zV');
  function up(){img.src='assets/pages/p-'+(pg<10?'0':'')+pg+'.jpg';img.style.width=z+'%';sel.value=pg;zr.value=z;zv.textContent=z+'%'}
  sel.onchange=function(){pg=+sel.value;up()};
  root.querySelector('#pgP').onclick=function(){pg=Math.max(1,pg-1);up()};
  root.querySelector('#pgN').onclick=function(){pg=Math.min(ART.pages,pg+1);up()};
  zr.oninput=function(){z=+zr.value;up()};
  root.querySelector('#zM').onclick=function(){z=Math.max(50,z-10);up()};
  root.querySelector('#zP').onclick=function(){z=Math.min(300,z+10);up()};
  up();
}
function download(msg){
  var a=document.createElement('a');a.href='assets/EcoWater-article.pdf';a.download='EcoWater-article.pdf';a.rel='noopener';
  document.body.appendChild(a);a.click();a.remove();
}
window.PageArticle={
 render:function(el){
  if(io){io.disconnect();io=null}
  var names=ART.authors.map(function(n){return '<bdi dir="ltr">'+n+'</bdi>'}).join(' · ');
  el.innerHTML='<div class="page art"><div class="wrap">'+
   '<div class="arthead rv"><img class="lg" src="assets/img/logo.png" alt="Tazakka"><div><div class="eyebrow">'+T('nav_article')+'</div><h2 class="pt">'+T('art_title')+'</h2><p class="lead">'+T('compiled')+': '+names+'<br>'+T('kmi')+' · '+T('year')+'</p><button class="btn p" id="dlBtn">⬇ '+T('dl')+'</button> <span class="ph" id="dlMsg" style="display:none"></span></div></div>'+
   '<div class="tabs" role="tablist">'+ART.tabs.map(function(t){return '<button role="tab" data-t="'+t[0]+'" class="'+(t[0]===tab?'on':'')+'">'+T(t[1])+'</button>'}).join('')+'</div>'+
   '<div class="artgrid"><aside class="toc" id="toc"></aside><article class="artbody" id="abody"></article></div></div></div>';
  var msg=el.querySelector('#dlMsg');
  el.querySelector('#dlBtn').onclick=function(){msg.style.display='none';download(msg);setTimeout(function(){if(msg.textContent)msg.style.display='inline-block'},400)};
  var self=this;
  el.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){tab=b.dataset.t;self.render(el);window.scrollTo({top:el.querySelector('.tabs').offsetTop-70})}});
  var body=el.querySelector('#abody'),toc=el.querySelector('#toc');
  if(tab==='pdf'){body.innerHTML=pdfView();bindPdf(body);toc.style.display='none';el.querySelector('.artgrid').classList.add('one');return}
  var r=build(tab);body.innerHTML=r.html;
  toc.innerHTML='<b>'+T('toc')+'</b>'+r.toc.map(function(t){return '<a href="#" data-id="'+t[0]+'" class="'+(t[2]?'sub':'')+'">'+t[1]+'</a>'}).join('');
  toc.querySelectorAll('a').forEach(function(a){a.onclick=function(e){e.preventDefault();var t=document.getElementById(a.dataset.id);if(t)t.scrollIntoView({behavior:'smooth'})}});
  var links=toc.querySelectorAll('a');
  if('IntersectionObserver' in window){
   io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.dataset.id===e.target.id)})}})},{rootMargin:'-120px 0px -70% 0px'});
   body.querySelectorAll('h3[id],h4[id]').forEach(function(h){io.observe(h)});
  }
  if(links[0])links[0].classList.add('on');
 },
 destroy:function(){if(io){io.disconnect();io=null}}
};
})();
