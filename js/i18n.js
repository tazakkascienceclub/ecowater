(function(){
var D={};
var LATIN=/[A-Za-z0-9Δ≈≥≤&][A-Za-z0-9Δ≈≥≤&#;_.,:%\/\-–−+×=²³³·°()\[\]| ]*/g;
function wrap(s){
  return s.split(/(<[^>]+>)/).map(function(p){
    if(p.charAt(0)==='<')return p;
    return p.replace(LATIN,function(m){
      var t=m.replace(/[\s.,:\-–−+=|\/]+$/,'');var tail=m.slice(t.length);
      if(!/[A-Za-z0-9]/.test(t))return m;
      return '<bdi dir="ltr">'+t+'</bdi>'+tail;});
  }).join('');
}
window.I18N={D:D,lang:'id',
 reg:function(l,o){D[l]=o},
 raw:function(k){var v=D[this.lang]&&D[this.lang][k];if(v===undefined)v=D.en&&D.en[k];return v===undefined?k:v},
 t:function(k){var v=this.raw(k);if(typeof v!=='string')return v;var ms=[];
   v=v.replace(/\{\{([\s\S]+?)\}\}/g,function(_,m){ms.push(m);return '\uE000'+String.fromCharCode(0xE100+ms.length-1)+'\uE001'});
   if(this.lang==='ar')v=wrap(v);
   return v.replace(/\uE000(.)\uE001/g,function(_,c){return '<bdi dir="ltr" class="m">'+ms[c.charCodeAt(0)-0xE100]+'</bdi>'})},
 wrap:wrap,
 set:function(l){this.lang=l;var h=document.documentElement;h.lang=l;h.dir=l==='ar'?'rtl':'ltr';try{localStorage.setItem('ew-lang',l)}catch(e){}}
};
window.T=function(k){return I18N.t(k)};
window.A=function(k){return String(I18N.t(k)).replace(/<[^>]+>/g,'').replace(/"/g,'&quot;')};
})();
