/* Halaman Testimoni: pengunjung mengirim kesan; tampil setelah disetujui admin di Supabase (tabel ecowater_testimoni). */
(function(){
var TX={
 id:{title:'Kata pengunjung',lead:'Bagikan pendapat Anda tentang penelitian Eco Water ini. Testimoni akan tampil setelah diperiksa tim kami.',
  form:'Tulis testimoni',name:'Nama',role:'Peran atau asal (opsional)',rolePh:'mis. Guru fisika, Santri kelas 5',
  msg:'Pesan',msgPh:'Apa yang menarik atau bermanfaat dari penelitian ini?',send:'Kirim testimoni',sending:'Mengirim…',
  ok:'Terima kasih! Testimoni Anda sudah diterima dan akan tampil setelah disetujui.',
  bad:'Nama minimal 2 huruf dan pesan 10–600 huruf.',fail:'Gagal mengirim: ',
  list:'Testimoni pengunjung',empty:'Belum ada testimoni yang ditampilkan. Jadilah yang pertama!',
  loading:'Memuat testimoni…',loadFail:'Testimoni belum bisa dimuat. Coba muat ulang halaman.',note:'Nama dan pesan akan tampil untuk umum. Jangan menulis data pribadi.'},
 en:{title:'What visitors say',lead:'Share your thoughts on the Eco Water research. Testimonials appear after our team reviews them.',
  form:'Write a testimonial',name:'Name',role:'Role or origin (optional)',rolePh:'e.g. Physics teacher, Grade 5 student',
  msg:'Message',msgPh:'What did you find interesting or useful in this research?',send:'Send testimonial',sending:'Sending…',
  ok:'Thank you! Your testimonial was received and will appear once approved.',
  bad:'Name needs at least 2 letters and the message 10–600 characters.',fail:'Could not send: ',
  list:'Visitor testimonials',empty:'No testimonials shown yet. Be the first!',
  loading:'Loading testimonials…',loadFail:'Testimonials could not be loaded. Try reloading the page.',note:'Your name and message will be public. Do not include personal data.'},
 ar:{title:'ماذا يقول الزوار',lead:'شارِك رأيك في بحث Eco Water. تظهر الشهادات بعد مراجعة فريقنا لها.',
  form:'اكتب شهادة',name:'الاسم',role:'الصفة أو البلد (اختياري)',rolePh:'مثلاً: مدرس فيزياء، طالب في الصف الخامس',
  msg:'الرسالة',msgPh:'ما الذي وجدته مثيراً أو مفيداً في هذا البحث؟',send:'إرسال الشهادة',sending:'جارٍ الإرسال…',
  ok:'شكراً لك! وصلت شهادتك وستظهر بعد الموافقة عليها.',
  bad:'يجب أن يتكون الاسم من حرفين على الأقل والرسالة من 10 إلى 600 حرف.',fail:'تعذّر الإرسال: ',
  list:'شهادات الزوار',empty:'لا توجد شهادات معروضة بعد. كن الأول!',
  loading:'جارٍ تحميل الشهادات…',loadFail:'تعذّر تحميل الشهادات. أعد تحميل الصفحة.',note:'سيظهر اسمك ورسالتك للجميع. لا تكتب بيانات شخصية.'}
};
var TABLE='ecowater_testimoni',host=null,st={rows:[],loading:true,err:'',busy:false,loaded:false};
function t(k){return (TX[I18N.lang]||TX.id)[k]}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function cards(){
 if(st.loading)return '<p class="tmut">'+t('loading')+'</p>';
 if(st.err)return '<p class="tmut">'+t('loadFail')+'</p>';
 if(!st.rows.length)return '<p class="tmut">'+t('empty')+'</p>';
 return st.rows.map(function(r){
  var d=new Date(r.created_at).toLocaleDateString(I18N.lang,{year:'numeric',month:'short',day:'numeric'});
  return '<article class="card ts-card"><div class="ts-h"><span class="ts-av" aria-hidden="true">'+esc((r.nama||'?').trim().charAt(0).toUpperCase())+'</span><div><b dir="auto">'+esc(r.nama)+'</b><small dir="auto">'+esc(r.peran||'')+(r.peran?' · ':'')+esc(d)+'</small></div></div><blockquote dir="auto">'+esc(r.pesan)+'</blockquote></article>';
 }).join('');
}
function list(){var l=host&&host.querySelector('#tsList');if(!l)return;l.innerHTML=cards();host.querySelector('#tsCnt').textContent=st.rows.length?'('+st.rows.length+')':''}
async function load(){
 try{st.rows=await Backend.list(TABLE,'id,nama,peran,pesan,bahasa,created_at','created_at.desc',100)||[];st.err=''}catch(e){st.err=String(e.message||e)}
 st.loading=false;st.loaded=true;list();
}
function out(msg,bad){var o=host.querySelector('#tOut');o.textContent=msg;o.className='tout '+(bad?'bad':'good')}
window.PageTestimoni={
 render:function(el){
  host=el;
  el.innerHTML='<div class="page testi"><div class="wrap"><div class="rv"><div class="eyebrow">Eco Water</div><h2 class="pt">'+t('title')+'</h2><p class="lead">'+t('lead')+'</p></div>'+
  '<div class="ts-grid"><form class="card ts-form rv" id="tForm" novalidate><h3>'+t('form')+'</h3>'+
  '<label>'+t('name')+'<input id="tNama" maxlength="60" autocomplete="name" required></label>'+
  '<label>'+t('role')+'<input id="tPeran" maxlength="60" placeholder="'+esc(t('rolePh'))+'"></label>'+
  '<label>'+t('msg')+'<textarea id="tPesan" rows="5" maxlength="600" placeholder="'+esc(t('msgPh'))+'" required></textarea></label>'+
  '<p class="tmut small">'+t('note')+'</p><p id="tOut" class="tout" role="status" aria-live="polite"></p>'+
  '<button class="btn p" id="tSend" type="submit">'+t('send')+'</button></form>'+
  '<div class="rv"><h3>'+t('list')+' <small class="tmut" id="tsCnt"></small></h3><div class="ts-list" id="tsList" aria-live="polite"></div></div></div></div></div>';
  list();
  el.querySelector('#tForm').onsubmit=async function(e){
   e.preventDefault();if(st.busy)return;var f=e.target;
   var nama=f.querySelector('#tNama').value.trim(),peran=f.querySelector('#tPeran').value.trim(),pesan=f.querySelector('#tPesan').value.trim();
   if(nama.length<2||pesan.length<10||pesan.length>600){out(t('bad'),true);return}
   var b=f.querySelector('#tSend');st.busy=true;b.disabled=true;b.textContent=t('sending');
   try{await Backend.insert(TABLE,{nama:nama,peran:peran||null,pesan:pesan,bahasa:I18N.lang});f.reset();out(t('ok'))}
   catch(err){out(t('fail')+(err.message||err),true)}
   st.busy=false;b.disabled=false;b.textContent=t('send');
  };
  if(!st.loaded){st.loading=true;load()}
 },
 destroy:function(){host=null}
};
})();
