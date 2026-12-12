(function(){
var BC=['#4cc3ff','#ff8a3d','#7fd8a6','#c3a0ff','#ffd166','#6f9bff','#ff7aa2'];
var B=[['B1',47.7,1.0,43.8,49.2,3.5],['B2',16.3,.6,15.0,17.3,4.5],['B3',10.9,.4,10.0,11.5,3.5],['B4',18.9,.7,17.4,19.8,2.5],['B5',4.7,.3,4.3,5.1,2],['B6',3.5,.2,3.2,3.9,2],['B7',6.9,.4,6.3,7.7,6]];
var AEFF=63.06,VRES=30,VMAX=160,HREF=310,HOUT=30;
function f(n,d){var s=Number(n).toFixed(d==null?1:d);if(I18N.lang==='id')s=s.replace('.',',');return s}
function card(cls,title,sub,body){return '<section class="card dc rv '+cls+'"><h3>'+title+'</h3><p class="sub">'+sub+'</p>'+body+'</section>'}
function ax(h,w,ticks,max,l,t,b,fmt){var o='';ticks.forEach(function(v){var y=t+(h-t-b)*(1-v/max);o+='<line x1="'+l+'" x2="'+w+'" y1="'+y+'" y2="'+y+'" class="gl"/><text x="'+(l-5)+'" y="'+(y+3.5)+'" class="at" text-anchor="end">'+(fmt?fmt(v):v)+'</text>'});return o}
function c1(){
  var W=420,H=250,l=34,t=16,bt=34,cw=(W-l-8)/7,o='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+A('d_blocks')+'">'+ax(H,W,[0,10,20,30,40,50],50,l,t,bt);
  B.forEach(function(b,i){var x=l+i*cw+cw/2;[[b[1],'mean',BC[0],-17],[b[4],'p95',BC[1],1]].forEach(function(s){var h=(H-t-bt)*s[0]/50;o+='<rect class="bar" x="'+(x+s[3])+'" y="'+(H-bt-h)+'" width="16" height="'+h+'" rx="3" fill="'+s[2]+'" data-tip="'+b[0]+' · '+(s[1]==='mean'?A('d_mean'):A('d_p95'))+': '+f(s[0])+' m³'+(s[1]==='mean'?' (SD '+f(b[2])+')':'')+'"/>'});
    o+='<text x="'+x+'" y="'+(H-bt+16)+'" class="at" text-anchor="middle">'+b[0]+'</text>';});
  return o+'</svg><div class="lg2"><i style="background:'+BC[0]+'"></i>'+T('d_mean')+' <i style="background:'+BC[1]+'"></i>'+T('d_p95')+'</div>'}
function c2(){
  var W=420,H=210,l=96,r=14,pw=W-l-r,sc=function(v){return l+pw*v/200},o='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+A('d_days')+'">';
  [0,50,100,150,200].forEach(function(v){o+='<line x1="'+sc(v)+'" x2="'+sc(v)+'" y1="14" y2="'+(H-28)+'" class="gl"/><text x="'+sc(v)+'" y="'+(H-12)+'" class="at" text-anchor="middle">'+v+'</text>'});
  o+='<rect x="'+sc(143)+'" y="14" width="'+(sc(180)-sc(143))+'" height="'+(H-42)+'" fill="'+BC[2]+'" opacity=".22" data-tip="'+A('d_plan')+': 143–180 m³"/><text x="'+((sc(143)+sc(180))/2)+'" y="10" class="at" text-anchor="middle" fill="'+BC[2]+'">'+T('d_plan')+'</text>';
  [[A('d_reg'),108.7,BC[0],'72 L'],[A('d_fri'),179.6,BC[1],'120 L'],[A('d_mean')+' · 30 d',120.5,BC[3],'SD 26.9']].forEach(function(d,i){var y=26+i*52;
    o+='<text x="'+(l-8)+'" y="'+(y+19)+'" class="at" text-anchor="end">'+d[0]+'</text><rect class="barh" x="'+l+'" y="'+y+'" height="30" width="'+(sc(d[1])-l)+'" rx="4" fill="'+d[2]+'" data-tip="'+d[0]+': '+f(d[1])+' m³/day ('+d[3]+')"/><text x="'+(sc(d[1])-6)+'" y="'+(y+20)+'" text-anchor="end" class="vl">'+f(d[1])+'</text>'});
  return o+'</svg>'}
function c3(){
  var W=420,H=170,l=34,t=14,bt=28,sens=[['50',1.60],['100',1.30],['150',.80],['200',1.05],['250',.60]],o='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+A('d_sens')+'">'+ax(H,W,[0,.5,1,1.5,2],2,l,t,bt,function(v){return f(v)});
  var cw=(W-l-8)/5,y=function(v){return t+(H-t-bt)*(1-v/2)};
  sens.forEach(function(s,i){var x=l+i*cw+cw/2-14,h=(H-t-bt)*s[1]/2;o+='<rect class="bar" x="'+x+'" y="'+(H-bt-h)+'" width="28" height="'+h+'" rx="3" fill="'+BC[0]+'" data-tip="'+s[0]+' cm · '+f(s[1],2)+'%"/><text x="'+(x+14)+'" y="'+(H-bt+15)+'" class="at" text-anchor="middle">'+s[0]+' cm</text>'});
  o+='<line x1="'+l+'" x2="'+W+'" y1="'+y(1.07)+'" y2="'+y(1.07)+'" stroke="'+BC[1]+'" stroke-dasharray="5 4" stroke-width="1.5"/><text x="'+(W-4)+'" y="'+(y(1.07)-5)+'" text-anchor="end" class="vl" fill="'+BC[1]+'">MAPE 1'+(I18N.lang==='id'?',':'.')+'07%</text></svg>';
  var me=[['50',-2.8],['200',-1.2],['500',1.0]],H2=190,t2=14,b2=30,z=t2+(H2-t2-b2)/2,u=(H2-t2-b2)/2/3.5,o2='<svg viewBox="0 0 '+W+' '+H2+'" role="img" aria-label="'+A('d_met')+'">';
  [-3,-2,-1,0,1,2,3].forEach(function(v){var yy=z-v*u;o2+='<line x1="'+l+'" x2="'+W+'" y1="'+yy+'" y2="'+yy+'" class="gl"/><text x="'+(l-5)+'" y="'+(yy+3.5)+'" class="at" text-anchor="end">'+v+'</text>'});
  [2,-2].forEach(function(v){o2+='<line x1="'+l+'" x2="'+W+'" y1="'+(z-v*u)+'" y2="'+(z-v*u)+'" stroke="'+BC[2]+'" stroke-dasharray="5 4" stroke-width="1.5"/>'});
  o2+='<text x="'+(W-4)+'" y="'+(z-2*u-5)+'" text-anchor="end" class="vl" fill="'+BC[2]+'">±2%</text>';
  var cw2=(W-l-8)/3;me.forEach(function(s,i){var x=l+i*cw2+cw2/2-18,h=Math.abs(s[1])*u;o2+='<rect class="bar" x="'+x+'" y="'+(s[1]<0?z:z-h)+'" width="36" height="'+h+'" rx="3" fill="'+(Math.abs(s[1])>2?BC[1]:BC[0])+'" data-tip="'+s[0]+' L/min · '+(s[1]>0?'+':'−')+f(Math.abs(s[1]))+'%" style="transform-origin:50% '+(s[1]<0?'0':'100%')+'"/><text x="'+(x+18)+'" y="'+(H2-10)+'" class="at" text-anchor="middle">'+s[0]+' L/min</text>'});
  return '<h4 class="mini">'+T('d_sens')+'</h4>'+o+'<h4 class="mini">'+T('d_met')+'</h4>'+o2+'</svg>'}
function ring(a,b,ca,cb,center,tipA,tipB,small){
  var C=2*Math.PI*42,fa=a/(a+b)*C;
  return '<svg viewBox="0 0 120 120" class="ring" role="img"><circle cx="60" cy="60" r="42" fill="none" stroke="'+cb+'" stroke-width="16" data-tip="'+tipB+'"/><circle class="arc" cx="60" cy="60" r="42" fill="none" stroke="'+ca+'" stroke-width="16" stroke-dasharray="'+fa+' '+C+'" transform="rotate(-90 60 60)" data-tip="'+tipA+'" style="--c:'+C+'"/><text x="60" y="58" text-anchor="middle" class="rc">'+center+'</text><text x="60" y="74" text-anchor="middle" class="at" style="font-size:8px">'+small+'</text></svg>'}
function c4(){return ring(333.8,32.0,BC[3],BC[0],'365.8','Light sleep: 333.8 mAh/day (91.3%)','Active: 32.0 mAh/day (8.7%)','mAh/day')+'<div class="lg2"><i style="background:'+BC[3]+'"></i>'+T('d_slp')+' 333.8 <i style="background:'+BC[0]+'"></i>'+T('d_act')+' 32.0</div>'}
function c5(){return ring(8208,432,BC[2],BC[1],'95%','8,208 '+A('d_recv'),'432 '+A('d_lost'),'8,208 / 8,640')+'<div class="lg2"><i style="background:'+BC[2]+'"></i>'+T('d_recv')+' 8,208 <i style="background:'+BC[1]+'"></i>'+T('d_lost')+' 432</div>'}
function c6(){var o='<div class="stack">';B.forEach(function(b,i){o+='<span class="seg2" style="flex:'+b[3]+';background:'+BC[i]+'" data-tip="'+b[0]+' · '+f(b[3])+'% ('+f(b[1])+' m³)">'+(b[3]>6?b[0]:'')+'</span>'});return o+'</div><div class="lg2">'+B.map(function(b,i){return '<i style="background:'+BC[i]+'"></i>'+b[0]+' '+f(b[3])+'%'}).join(' ')+'</div>'}
function row(id,lab,val,unit,min,max,step){return '<label class="cr"><span>'+lab+'</span><input type="number" id="'+id+'" value="'+val+'" min="'+min+'" max="'+max+'" step="'+step+'" inputmode="decimal"><em>'+unit+'</em></label>'}
function calcs(){
 var a=card('calc',T('c_vol'),'<bdi dir="ltr">'+T('c_vol_s')+'</bdi>',row('cd',T('c_d'),123,'cm',0,500,1)+'<div class="out" id="o1"></div>');
 var b=card('calc',T('c_bal'),'<bdi dir="ltr">'+T('c_bal_s')+'</bdi>',row('cn',T('c_n'),4950,'',0,100000,1)+row('ct',T('c_dt'),30,'min',1,1440,1)+row('ch',T('c_dh'),-5.25,'cm',-100,100,0.05)+'<div class="out" id="o2"></div><p class="sub">'+T('c_note')+'</p>');
 var opts=B.map(function(x,i){return '<option value="'+i+'">'+x[0]+' ('+f(x[5])+' h)</option>'}).join('');
 var c=card('calc',T('c_sup'),'<bdi dir="ltr">'+T('c_sup_s')+'</bdi>',row('cv',T('c_vnow'),100,'m³',0,160,0.5)+row('cq',T('c_qinm'),117.4,'L/min',0,1000,0.1)+row('co',T('c_qoutm'),165,'L/min',0,2000,1)+'<label class="cr"><span>'+T('c_blk')+'</span><select id="cb">'+opts+'</select></label><div class="out" id="o3"></div>');
 return a+b+c}
function o(label,val,cls){return '<div class="ov '+(cls||'')+'"><span>'+label+'</span><b dir="ltr">'+val+'</b></div>'}
function bind(el){
 var g=function(i){return parseFloat(el.querySelector('#'+i).value)};
 function u1(){var d=g('cd'),out=el.querySelector('#o1');
  if(!(d>=25&&d<=450)){out.innerHTML='<p class="err">'+T('c_err')+'</p>';return}
  var h=HREF-d;if(h<HOUT){out.innerHTML='<p class="err">'+T('c_err')+'</p>';return}
  var V=AEFF*(h-HOUT)/100,p=V/VMAX*100,st=p>=50?'st_normal':p>=25?'st_warning':'st_critical',cl=p>=50?'ok':p>=25?'wn':'cr2';
  out.innerHTML=o(T('c_h'),f(h,0)+' cm')+o(T('c_v'),f(V)+' m³')+o(T('c_pct'),f(p)+'%')+o(T('c_st'),T(st),cl)}
 function u2(){var n=g('cn'),t=g('ct'),dh=g('ch');if(!(t>0)){return}
  var qo=n/t,vo=n/1000,qi=qo+AEFF*dh/100*1000/t;
  el.querySelector('#o2').innerHTML=o(T('c_vout'),f(vo,2)+' m³')+o(T('c_qout'),f(qo)+' L/min')+o(T('c_qin'),f(qi)+' L/min',qi<0?'cr2':'')}
 function u3(){var V=g('cv'),qi=g('cq'),qo=g('co'),b=B[+el.querySelector('#cb').value],Ab=(V-VRES)+qi*60*b[5]/1000,Sb=b[4],d=Sb-Ab,
   te=qo>qi?(V-VRES)*1000/(qo-qi)/60:null;
  el.querySelector('#o3').innerHTML=o(T('c_sb'),f(Sb)+' m³')+o(T('c_ab'),f(Ab)+' m³')+o(T('c_def'),d>0?f(d)+' m³':T('c_ok'),d>0?'cr2':'ok')+o(T('c_te'),te==null?T('c_te_na'):te<0?'0 '+T('c_h_u'):f(te)+' '+T('c_h_u'),te!=null&&te<2?'cr2':te!=null&&te<6?'wn':'')}
 ['cd'].forEach(function(i){el.querySelector('#'+i).oninput=u1});['cn','ct','ch'].forEach(function(i){el.querySelector('#'+i).oninput=u2});['cv','cq','co','cb'].forEach(function(i){el.querySelector('#'+i).oninput=u3});
 u1();u2();u3();
 var tip=el.querySelector('#tip');
 function show(e){var t=e.target.closest&&e.target.closest('[data-tip]');if(!t){tip.style.opacity=0;return}tip.textContent=t.getAttribute('data-tip');tip.style.opacity=1;var x=(e.clientX||0)+12,y=(e.clientY||0)-34;tip.style.left=Math.min(x,innerWidth-tip.offsetWidth-8)+'px';tip.style.top=Math.max(8,y)+'px'}
 el.addEventListener('pointermove',show);el.addEventListener('pointerdown',show);el.addEventListener('pointerleave',function(){tip.style.opacity=0});
}
window.PageDashboard={
 render:function(el){
  var kp=[['108.7','m³/'+T('d_reg').toLowerCase()],['179.6','m³ · '+T('d_fri')],['117.4','L/min Q_in'],['68.0','m³ min V'],['95.0%','PDR'],['16.0','L/min MNF']];
  el.innerHTML='<div class="page dash"><div class="wrap"><div class="rv"><div class="eyebrow">Eco Water</div><h2 class="pt">'+T('d_t')+'</h2><p class="lead">'+T('d_sub')+'</p></div>'+
  '<div class="dgrid">'+card('w2',T('d_blocks'),T('d_blocks_s'),c1())+card('',T('d_days'),T('d_days_s'),c2())+card('',T('d_acc'),T('d_acc_s'),c3())+card('',T('d_en'),T('d_en_s'),c4())+card('',T('d_pdr'),T('d_pdr_s'),c5())+card('w2',T('d_share'),'Table 7',c6())+'</div>'+
  '<div class="dgrid calcs">'+calcs()+'</div></div><div id="tip" class="tip" style="opacity:0"></div></div>';
  bind(el);
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('go');io.unobserve(e.target)}})},{threshold:.25});el.querySelectorAll('.dc').forEach(function(c){io.observe(c)})}else el.querySelectorAll('.dc').forEach(function(c){c.classList.add('go')});
 }
};
})();
