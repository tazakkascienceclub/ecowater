(function(){
var F=[['f_ppl','1,500','1,000 + 500'],['f_dist','≈250','m'],['f_cap','192','m³'],['f_use','160','m³'],['f_head','≈15','m'],['f_area','64','m² (A_eff 63.06)'],['f_pump','500','L/min · 30 m³/h'],['f_dem','143–180','m³/day']];
window.PageInstitution={render:function(el){
 var nf=function(s){return I18N.lang==='id'?s.replace(/[.,]/g,function(x){return x==='.'?',':'.'}):s};
 el.innerHTML='<div class="page inst"><div class="wrap"><div class="inhead rv"><img src="assets/img/logo.png" alt="Pondok Modern Tazakka" class="ilogo"><div><div class="eyebrow">'+T('in_t')+'</div><h2 class="pt" dir="ltr" style="text-align:start">'+T('in_name')+'</h2><p class="lead">'+T('in_sum')+'</p></div></div>'+
 '<div class="card rv" style="margin-top:20px"><h3>'+T('in_addr')+'</h3><p dir="ltr" style="margin:0;text-align:start"><bdi>'+T('in_addr_v')+'</bdi></p><p class="src">'+T('in_src')+' <a href="https://tazakka.or.id/" target="_blank" rel="noopener">tazakka.or.id</a></p></div>'+
 '<h3 class="rv" style="margin-top:34px">'+T('in_facts')+'</h3><div class="facts">'+F.map(function(f){return '<div class="fact rv"><span>'+T(f[0])+'</span><b dir="ltr">'+nf(f[1])+'</b><em dir="ltr">'+f[2]+'</em></div>'}).join('')+'</div>'+
 '<h3 class="rv" style="margin-top:34px">'+T('in_sys')+'</h3><div class="rv">'+[1,2,3,4,5,6,7,8,9].map(function(i){return '<span class="tag">'+T('sys'+i)+'</span>'}).join('')+'</div></div></div>';
}};
})();
