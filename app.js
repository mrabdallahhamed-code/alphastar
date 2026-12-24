'use strict';
const SB_URL='https://fpjaupjwikaaxehcqprk.supabase.co',SB_KEY='sb_publishable_b_EiVWdAwTJDk-IGufOEBw_AzUMObDT',TS_KEY='0x4AAAAAAFRT2YVtaGHaOlpq',BUCKET='alphastar-media';
// رابط استعادة كلمة المرور: نلتقطه قبل أن تمسحه مكتبة الدخول
const RECOVERY=/type=recovery/.test(location.hash)||/[?&]reset=1/.test(location.search);
const OLDHASH=/#[^#]*#.*access_token=/.test(location.hash)?new URLSearchParams(location.hash.split('#').pop()):null;
const sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
const P=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const IC={
 home:P('<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>'),
 star:P('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
 hand:P('<path d="M8 12l3 3a2 2 0 003 0l5-5M3 11l4-4 3 2 3-2 4 4M3 11l5 5M21 11l-4 4"/>'),
 building:P('<path d="M4 21V5l8-3v19M12 9h8v12M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2M2 21h20"/>'),
 school:P('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>'),
 user:P('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>'),
 rocket:P('<path d="M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M14 4c3-1 6-1 6-1s0 3-1 6l-7 7-5-5 7-7zM15 9h.01"/>'),
 search:P('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
 check:P('<path d="M20 6L9 17l-5-5"/>'),
 mail:P('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
 send:P('<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>'),
 list:P('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),
 clock:P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
 shield:P('<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>'),
 plus:P('<path d="M12 5v14M5 12h14"/>'),
 lock:P('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>'),
 heart:P('<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/>'),
 heartF:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/></svg>',
 bell:P('<path d="M6 8a6 6 0 0112 0c0 7 3 8 3 8H3s3-1 3-8M10 21h4"/>'),
 flag:P('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
 grid:P('<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'),
 users:P('<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6M16 4.5a3.5 3.5 0 010 7M18 14c2.5.6 4 2.8 4 6"/>'),
 out:P('<path d="M10 4H5a1 1 0 00-1 1v14a1 1 0 001 1h5M14 8l4 4-4 4M18 12H9"/>'),
 login:P('<path d="M14 4h5a1 1 0 011 1v14a1 1 0 01-1 1h-5M10 8l4 4-4 4M14 12H4"/>'),
 apps:P('<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>'),
 tag:P('<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>')
};
const KIND={investor:'مستثمر فرد',company:'شركة أو راعٍ',academy:'أكاديمية رياضية',talent:'موهبة رياضية (18+)',guardian:'ولي أمر',project_owner:'صاحب مشروع رياضي'};
const KIND_D={investor:'تتابع الفرص وترسل طلبات التواصل',company:'تعرض فرص رعاية وشراكة وتتواصل مع المواهب والأكاديميات',academy:'تعرض أكاديميتك وفرصها ومواهبها البالغة',talent:'تعرض ملفك الرياضي (للبالغين فقط)',guardian:'تنشئ ملفات أبنائك القاصرين وتتحكم في موافقاتها',project_owner:'تعرّف بمشروعك أو منشأتك الرياضية وتبحث عن تعاون'};
const KIND_I={investor:'star',company:'building',academy:'school',talent:'user',guardian:'shield',project_owner:'rocket'};
const CAN={opp:['company','academy','project_owner'],project:['project_owner','academy','company'],talent:['guardian','academy','talent']};
const KINDP={investor:'المستثمرون',company:'الشركات والرعاة',academy:'الأكاديميات',talent:'المواهب البالغة',guardian:'أولياء أمور المواهب',project_owner:'أصحاب المشاريع'};
const OWNK={};
async function ownerKinds(ids){const need=[...new Set(ids)].filter(i=>i&&!(i in OWNK));if(need.length){const {data}=await sb.from('alphastar_accounts').select('id,kind').in('id',need);(data||[]).forEach(a=>OWNK[a.id]=a.kind);need.forEach(i=>{if(!(i in OWNK))OWNK[i]=null})}}
const T_AUD={'موهبة':['guardian','talent','academy'],'أكاديمية':['academy'],'بطولة أو فعالية':['project_owner','academy'],'فريق أو نادٍ':['academy','project_owner'],'عام':['academy','project_owner','talent','guardian','investor']};
const oppAud=o=>OWNK[o.owner]==='company'?(T_AUD[o.target]||Object.keys(KIND)):['company','investor'];
const isKind=()=>S.acct&&S.acct.status==='active'&&!S.staff?S.acct.kind:null;
async function oppsFor(list){const k=isKind();if(!k)return list;await ownerKinds(list.map(o=>o.owner));return list.filter(o=>o.owner===S.user.id||oppAud(o).includes(k))}
async function contactBlock(type,id,owner){const k=isKind();if(!k)return '';
 if(type==='opp'){const {data:o}=await sb.from('alphastar_opps').select('owner,target').eq('id',id).maybeSingle();if(!o)return '';await ownerKinds([o.owner]);const au=oppAud(o);return au.includes(k)?'':'هذه الفرصة موجّهة إلى: '+au.map(x=>KINDP[x]).join('، ')+'.'}
 if(type==='talent')return ['company','academy'].includes(k)?'':'التواصل مع المواهب متاح للشركات الراعية والأكاديميات فقط، حمايةً للاعبين وخاصة القاصرين.';
 if(type==='project')return ['guardian','talent'].includes(k)?'المشاريع الرياضية موجّهة للمستثمرين والشركات والأكاديميات وأصحاب المشاريع.':'';
 if(type==='account'){await ownerKinds([owner]);const tk=OWNK[owner];if(k==='guardian'&&tk!=='academy')return 'يستطيع ولي الأمر التواصل مع الأكاديميات فقط. الرعاة يتواصلون معك عبر ملفات أبنائك.';if(k==='talent'&&!['academy','company'].includes(tk))return 'يمكنك التواصل مع الأكاديميات والشركات الراعية.';return ''}
 return ''}
const AGES_MINOR=['أقل من 10 سنوات','10 - 12 سنة','13 - 15 سنة','16 - 17 سنة'],AGES_ADULT=['18 - 21 سنة','22 - 25 سنة','26 سنة فأكثر'];
const TARGETS=['موهبة','أكاديمية','بطولة أو فعالية','فريق أو نادٍ','عام'];
const STAGES=['مشروع قائم','منشأة رياضية','قيد التطوير'];
const COLLABS=['تعاون تشغيلي','تعاون تجاري','توسع','شراكة تسويقية','رعاية'];
const CST={pending:['بانتظار المراجعة','gd'],published:['منشور','v'],rejected:['مرفوض','bad'],paused:['موقوف',''],closed:['مغلق','']};
const AST={pending:['بانتظار الاعتماد','gd'],active:['معتمد','v'],rejected:['مرفوض','bad'],suspended:['موقوف','bad']};
const IST={'جديد':'bl','مقبول':'v','غير مناسب':'bad'};
const ERR={FORBIDDEN_TERMS:'النص يحتوي عبارات استثمار ممنوعة مثل «عائد مضمون» أو «استثمر الآن» أو «بيع حصص». ألفا ستار الرياضية منصة ربط فقط.',NOT_ALLOWED:'نوع حسابك لا يسمح بهذه الإضافة، أو حسابك لم يُعتمد بعد',MINOR_NEEDS_GUARDIAN:'ملفات القاصرين ينشئها ولي الأمر فقط',CONSENT_REQUIRED:'يلزم موافقة ولي الأمر',ONE_PROFILE:'لديك ملف موهبة بالفعل',STATUS_NOT_ALLOWED:'لا يمكن تغيير الحالة بهذه الطريقة',ACCOUNT_NOT_ACTIVE:'حسابك لم يُعتمد بعد',TARGET_NOT_AVAILABLE:'العنصر غير متاح',OWN_ITEM:'لا يمكنك مراسلة نفسك','duplicate key':'أرسلت طلباً على هذا من قبل','Invalid login credentials':'البريد أو كلمة المرور غير صحيحة','Email not confirmed':'لم تؤكد بريدك بعد','User already registered':'هذا البريد مسجل من قبل','captcha':'أكمل التحقق ثم أعد المحاولة'};
const msgOf=e=>{const m=(e&&(e.message||e.error_description))||String(e);for(const k in ERR)if(m.includes(k))return ERR[k];return 'حدث خطأ: '+m};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const app=$('#app');
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),3600)};
const fmt=d=>{if(!d)return '';try{return new Date(d).toLocaleDateString('ar-SA-u-ca-gregory',{day:'numeric',month:'long',year:'numeric'})}catch(e){return d}};
const empty=(t,s)=>`<div class="empty"><b>${t}</b>${s||''}</div>`;
const stat=(i,l,n,g)=>`<div class="stat"><span class="ico ${g?'gd':''}">${IC[i]}</span><div><small>${l}</small><b>${n}</b></div></div>`;
const busy=(b,on)=>{if(!b)return;b.disabled=on;if(on){b._t=b.innerHTML;b.textContent='لحظة…'}else if(b._t)b.innerHTML=b._t};
const opts=(a,s)=>a.map(x=>`<option ${x===s?'selected':''}>${esc(x)}</option>`).join('');
const closeModal=()=>$('#modal').classList.remove('on');
const modal=h=>{$('#mbox').innerHTML=h;$('#modal').classList.add('on')};
const yt=u=>{const m=String(u||'').match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);return m?m[1]:null};
async function signed(p){if(!p)return null;const {data}=await sb.storage.from(BUCKET).createSignedUrl(p,3600);return data&&data.signedUrl}
async function fillImgs(){for(const im of document.querySelectorAll('img[data-path]')){const u=await signed(im.dataset.path);if(u)im.src=u;else im.remove()}}

let capTok='',capId=null;
function capMount(id){capTok='';capId=null;const go=()=>{const el=document.getElementById(id);if(!el)return;try{capId=turnstile.render(el,{sitekey:TS_KEY,language:'ar',callback:t=>{capTok=t},'expired-callback':()=>{capTok=''}})}catch(e){}};window.turnstile?go():setTimeout(()=>capMount(id),300)}
function capReset(){capTok='';try{window.turnstile&&turnstile.reset(capId)}catch(e){}}

/* الحالة */
const S={user:null,acct:null,staff:false,role:'guest',fav:new Set(),unread:0};
const TX={sport:[],region:[],opp_kind:[]};
async function loadTx(){const {data}=await sb.from('alphastar_taxonomy').select('*').order('sort');TX.sport=[];TX.region=[];TX.opp_kind=[];(data||[]).forEach(t=>TX[t.kind].push(t.name))}
async function loadMe(){
 const {data:{session}}=await sb.auth.getSession();
 S.user=session?session.user:null;S.acct=null;S.staff=false;S.fav=new Set();S.unread=0;
 if(S.user){const [a,s,f,n]=await Promise.all([sb.from('alphastar_accounts').select('*').eq('id',S.user.id).maybeSingle(),sb.from('alphastar_staff').select('role').eq('user_id',S.user.id).maybeSingle(),sb.from('alphastar_favs').select('target_type,target_id'),sb.from('alphastar_notifications').select('id',{count:'exact',head:true}).eq('read',false)]);
  S.acct=a.data;S.staff=!!s.data;(f.data||[]).forEach(x=>S.fav.add(x.target_type+':'+x.target_id));S.unread=n.count||0}
 S.role=!S.user?'guest':S.staff?'admin':!S.acct?'new':S.acct.status!=='active'?'pending':S.acct.kind;
}
const myName=()=>S.staff?'إدارة ألفا ستار الرياضية':(S.acct&&S.acct.name)||(S.user&&S.user.email.split('@')[0])||'';
const can=t=>S.acct&&S.acct.status==='active'&&CAN[t].includes(S.acct.kind);

/* بطاقات */
const favBtn=(t,id,title)=>S.user&&S.role!=='admin'?`<button class="fav ${S.fav.has(t+':'+id)?'on':''}" data-fav="${t}|${id}|${esc(title)}" aria-label="المفضلة">${S.fav.has(t+':'+id)?IC.heartF:IC.heart}</button>`:'';
const oppCard=o=>`<article class="card" data-go="opp-${o.id}" tabindex="0">${favBtn('opp',o.id,o.title)}<div class="ctop"><span class="ico gd">${IC.hand}</span><div><div class="ctype">${esc(o.kind)}</div><div class="ccity">${esc(o.sport)} · ${esc(o.region)}</div></div></div><h4>${esc(o.title)}</h4><p>${esc(o.description)}</p><div class="cfoot"><span class="badge">لـ${esc(o.target)}</span><span>${esc(o.duration||'')}</span></div></article>`;
const projCard=o=>`<article class="card" data-go="project-${o.id}" tabindex="0">${favBtn('project',o.id,o.title)}<div class="ctop"><span class="ico">${IC.rocket}</span><div><div class="ctype">${esc(o.stage)}</div><div class="ccity">${esc(o.sport)} · ${esc(o.city)}</div></div></div><h4>${esc(o.title)}</h4><p>${esc(o.description)}</p><div class="cfoot"><span class="badge bl">${esc(o.collab)}</span></div></article>`;
const acctCard=o=>`<article class="card" data-go="acct-${o.id}" tabindex="0">${favBtn('account',o.id,o.name)}<div class="ctop">${o.logo_path?`<img class="ph" data-path="${esc(o.logo_path)}" alt="">`:`<span class="ico">${IC[KIND_I[o.kind]]}</span>`}<div><div class="ctype">${KIND[o.kind]}</div><div class="ccity">${esc(o.city)}</div></div></div><h4>${esc(o.name)}</h4><p>${esc(o.about||'')}</p><div class="cfoot" style="justify-content:flex-start;flex-wrap:wrap">${(o.sports||[]).slice(0,3).map(s=>`<span class="badge bl">${esc(s)}</span>`).join('')}</div></article>`;
const talCard=t=>`<article class="card" data-go="talent-${t.id}" tabindex="0">${favBtn('talent',t.id,t.first_name)}<div class="ctop">${t.photo_path?`<img class="ph" data-path="${esc(t.photo_path)}" alt="">`:`<span class="ico">${IC.user}</span>`}<div><div class="ctype">${esc(t.sport)}${t.position?' · '+esc(t.position):''}</div><div class="ccity">${esc(t.city)} · ${esc(t.age_group)}</div></div></div><h4>${esc(t.first_name)}${t.last_name?' '+esc(t.last_name):''}</h4><p>${esc(t.achievements||'')}</p><div class="cfoot">${t.is_minor?'<span class="badge minor">قاصر — بإشراف ولي الأمر</span>':'<span class="badge">بالغ</span>'}</div></article>`;

/* ===== الرئيسية ===== */
async function landing(){
 const [o,p,c]=await Promise.all([sb.from('alphastar_opps').select('*').eq('status','published').order('published_at',{ascending:false}).limit(3),sb.from('alphastar_projects').select('*').eq('status','published').order('published_at',{ascending:false}).limit(3),sb.from('alphastar_fan_clubs').select('id').eq('status','معتمدة')]);
 const F=[...(o.data||[]).map(oppCard),...(p.data||[]).map(projCard)].slice(0,6);
 const guest=S.role==='guest';
 const addHref=guest?'#signup':'#mine';
 const EXP=[['talents','user','المواهب الرياضية','ملفات لاعبين في مختلف الألعاب، يظهر منها ما يسمح به اللاعب أو ولي أمره.'],['academies','school','الأكاديميات الرياضية','أكاديميات ومنشآت تعرض برامجها وفئاتها العمرية وفرص التعاون معها.'],['projects','rocket','المشاريع الرياضية','مشاريع ومبادرات رياضية تبحث عن شريك أو مقدّم خدمة.'],['opps','hand','الرعايات والشراكات','فرص رعاية للبطولات والفرق والأكاديميات، بمزايا واضحة للراعي.'],['companies','building','الشركات والجهات الداعمة','شركات تقدّم خدمات للقطاع الرياضي أو تبحث عن شراكة فيه.'],['fans','users','الروابط الجماهيرية','روابط مشجعين منظّمة بالاتفاق مع الأندية، وخدمات تجهيزها.']];
 app.innerHTML=`<section class="hero xh"><div class="wrap hgrid">
  <div><span class="badge gd">منصة الفرص الرياضية في المملكة</span>
   <h1 class="big" style="margin-top:16px">كل فرصة رياضية<br><span>تبدأ بخطوة</span></h1>
   <p class="lead" style="margin-top:16px">اكتشف المواهب الرياضية، واستكشف المشاريع والفرص، وابحث عن شركاء ورعاة، من منصة واحدة تجمع أطراف القطاع الرياضي في المملكة.</p>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:22px"><a class="btn g" href="#opps">استكشف الفرص</a><a class="btn o" href="${addHref}">اعرض فرصتك</a></div>
   <form class="hs" id="hs">${IC.search}<input id="hq" placeholder="ابحث: سباحة، أكاديمية كرة سلة، رعاية بطولة..." aria-label="بحث في الفرص"><button class="btn p">ابحث</button></form>
   <div class="meta" style="margin-top:16px"><span class="badge v">${IC.check} كل محتوى يُراجع قبل نشره</span><span class="badge v">${IC.shield} حماية صارمة للقاصرين</span><span class="badge v">${IC.lock} التواصل بعد الموافقة فقط</span></div></div>
  <div><img src="hero.svg?v=2" alt="رياضيون من ألعاب مختلفة في حركة" width="600" height="600" style="width:100%;height:auto;border-radius:36px;box-shadow:0 30px 60px -30px rgba(14,33,72,.5)"></div>
 </div></section>

 <section class="band" style="padding-top:8px"><div class="wrap"><div class="sh"><div><h2>ماذا تريد أن تفعل اليوم؟</h2><p>ثلاثة مسارات، اختر ما يناسبك.</p></div></div>
  <div class="paths">
   <a class="path" href="#opps"><span class="ico gd">${IC.search}</span><b>أبحث عن فرصة</b><p>للاعبين والأكاديميات وأصحاب المشاريع: رعايات وتعاون وفرص تطوير.</p><span class="go">تصفّح الفرص</span></a>
   <a class="path" href="${addHref}"><span class="ico gd">${IC.plus}</span><b>أعرض فرصة</b><p>لأصحاب المشاريع والأكاديميات والجهات الرياضية: انشر فرصتك ليصل إليها المهتمون.</p><span class="go">ابدأ النشر</span></a>
   <a class="path" href="#companies"><span class="ico gd">${IC.building}</span><b>أبحث عن شريك</b><p>للشركات والرعاة والجهات الداعمة: ابحث عن مشروع أو أكاديمية أو موهبة تناسب علامتك.</p><span class="go">ابحث عن شريك</span></a>
  </div></div></section>

 <section class="band"><div class="wrap"><div class="sh"><div><h2>استكشف القطاع الرياضي</h2><p>كل أطراف الرياضة في مكان واحد.</p></div></div>
  <div class="cards">${EXP.map(([h,i,t,d])=>`<article class="card" data-go="${h}" tabindex="0"><div class="ctop"><span class="ico gd">${IC[i]}</span></div><h4>${t}</h4><p>${d}</p><div class="cfoot"><span class="go">استكشف</span></div></article>`).join('')}</div></div></section>

 <section class="band"><div class="wrap"><div class="sh"><div><h2>أحدث الفرص</h2><p>فرص منشورة بعد مراجعة فريق المنصة.</p></div>${F.length?'<a class="more" href="#opps">كل الفرص ←</a>':''}</div>
  ${F.length?`<div class="cards">${F.join('')}</div>`:`<div class="box" style="text-align:center;padding:36px"><b style="font-size:18px">لم تُنشر فرص بعد</b><p style="color:var(--mut);margin:8px 0 16px">كن أول من ينشر فرصة رياضية على ألفا ستار، وتصل إلى الرعاة والشركاء من اليوم الأول.</p><a class="btn g" href="${addHref}">اعرض فرصتك</a></div>`}</div></section>

 <section class="band"><div class="wrap"><div class="sh"><div><h2>كيف تعمل ألفا ستار؟</h2><p>خمس خطوات، والقرار دائماً بيدك.</p></div></div>
  <div class="steps s5">${[['أنشئ حسابك','اختر دورك: لاعب أو أكاديمية أو شركة أو صاحب مشروع.'],['أكمل ملفك أو أضف فرصتك','يراجعها فريق المنصة قبل نشرها.'],['استكشف الفرص','ابحث وصفِّ حسب الرياضة والمدينة ونوع الفرصة.'],['تواصل مع الطرف الآخر','أرسل طلب تواصل، وتظهر البيانات بعد الموافقة.'],['ابدأ التعاون','اتفقوا مباشرة على الشراكة أو الرعاية.']].map(([b,p],i)=>`<div class="step"><div class="num">${'١٢٣٤٥'[i]}</div><b>${b}</b><p>${p}</p></div>`).join('')}</div></div></section>

 <section class="band"><div class="wrap"><div class="sh"><div><h2>لماذا ألفا ستار؟</h2></div></div>
  <div class="why">${[['users','تجمع أطراف القطاع','لاعبون وأكاديميات ومشاريع ورعاة في منصة واحدة.'],['search','تسهّل الوصول للفرص','بحث وتصفية حسب الرياضة والمدينة ونوع الفرصة.'],['star','تدعم اكتشاف المواهب','ملفات رياضية منظمة بضوابط تحمي اللاعبين.'],['hand','تبني الشراكات','طلبات تواصل منظمة بين الأطراف بعد الموافقة.'],['shield','بيئة موثوقة','كل حساب وكل فرصة تُراجع قبل الظهور.']].map(([i,b,p])=>`<div><span class="ico gd">${IC[i]}</span><b>${b}</b><p>${p}</p></div>`).join('')}</div></div></section>

 ${guest?`<section class="band"><div class="wrap"><div class="cta"><div><h2>فرصتك الرياضية تستحق أن تُكتشف</h2><p>لاعباً كنت أو أكاديمية أو صاحب مشروع أو جهة تبحث عن شراكة رياضية، ألفا ستار تمنحك مساحة للوصول إلى الفرصة المناسبة.</p></div><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn g" href="#signup">انضم إلى ألفا ستار</a><a class="btn w" href="#signup">اعرض فرصتك</a></div></div></div></section>`:''}`;
 fillImgs();
}
const INFO={
 about:['عن ألفا ستار',`<p>ألفا ستار الرياضية منصة رقمية سعودية تجمع أطراف القطاع الرياضي: المواهب، والأكاديميات، والأندية والمنشآت، وأصحاب المشاريع الرياضية، والشركات والرعاة، ومقدّمي الخدمات الرياضية.</p>
 <h3>رؤيتنا</h3><p>أن تكون ألفا ستار إحدى المنصات المرجعية للفرص الرياضية في المملكة.</p>
 <h3>رسالتنا</h3><p>بيئة رقمية منظمة تسهّل الوصول إلى الفرص الرياضية، وتساعد على اكتشاف المواهب، وبناء الشراكات التي تطوّر القطاع.</p>
 <h3>كيف نعمل</h3><p>كل حساب وكل فرصة يراجعهما فريق المنصة قبل الظهور. وبيانات التواصل لا تظهر إلا بعد موافقة الطرفين. وملفات اللاعبين دون 18 سنة ينشئها ولي الأمر ويتحكم فيها.</p>
 <h3>ما لا نفعله</h3><p>ألفا ستار منصة معلومات وربط: لا تستلم أموالاً، ولا تعرض حصصاً أو أسهماً، ولا تضمن نجاح أي مشروع أو عائداً مالياً.</p>
 <p style="color:var(--mut)">تُدار المنصة حالياً من <a href="https://itqanbs.sa">إتقان لخدمات الأعمال</a>.</p>`],
 contact:['تواصل معنا',`<p>يسعدنا تواصلك بخصوص المنصة أو الشراكات أو الإبلاغ عن مشكلة.</p>
 <div class="kv"><b>واتساب</b><a href="https://wa.me/966569051686" dir="ltr">+966 56 905 1686</a><b>البريد</b><a href="mailto:info@itqanbs.sa" dir="ltr">info@itqanbs.sa</a><b>المدينة</b><span>الرياض، المملكة العربية السعودية</span></div>
 <p style="margin-top:16px">للإبلاغ عن محتوى مخالف، استخدم زر «الإبلاغ» في صفحة الفرصة أو الملف نفسه.</p>`],
 faq:['الأسئلة الشائعة',[['هل التسجيل في ألفا ستار مجاني؟','نعم. التسجيل ونشر الفرص وطلبات التواصل مجانية حالياً.'],['من يستطيع التسجيل؟','اللاعبون (أو أولياء أمورهم لمن هم دون 18 سنة)، والأكاديميات، والشركات والرعاة، وأصحاب المشاريع الرياضية.'],['لماذا لم يظهر حسابي أو فرصتي فوراً؟','لأن فريق المنصة يراجع كل حساب وكل فرصة قبل النشر، حفاظاً على جودة المحتوى وموثوقيته.'],['متى تظهر بيانات التواصل؟','بعد أن يقبل الطرف الآخر طلب التواصل، وليس قبل ذلك.'],['كيف تحمون اللاعبين القاصرين؟','ملف القاصر ينشئه ولي الأمر فقط، ولا تظهر صوره أو بياناته للزوار، وطلبات التواصل تذهب لولي الأمر.'],['هل ألفا ستار جهة استثمارية؟','لا. المنصة للمعلومات والربط فقط، ولا تستلم أموالاً ولا تعرض حصصاً ولا تضمن عوائد.'],['كيف أبلغ عن محتوى مخالف؟','من زر «الإبلاغ» في صفحة المحتوى، ويراجعه فريق المنصة.']].map(([q,a])=>`<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join('')],
 disclaimer:['إخلاء المسؤولية',`<p>ألفا ستار الرياضية منصة معلومات وربط بين أطراف القطاع الرياضي. المحتوى المنشور (الفرص والمشاريع والملفات) يضيفه أصحابه، وهم المسؤولون عن صحته.</p>
 <p>يراجع فريق المنصة المحتوى قبل نشره للتحقق من ملاءمته، لكن هذه المراجعة لا تعني ضمان صحة البيانات أو جدية أي طرف أو نجاح أي مشروع.</p>
 <p>المنصة لا تستلم أموالاً، ولا تعرض أوراقاً مالية أو حصصاً، ولا تقدّم توصيات استثمارية، وليست طرفاً في أي اتفاق يتم بين المستخدمين.</p>
 <p>ننصح كل طرف بالتحقق بنفسه من الطرف الآخر وتراخيصه، وتوثيق أي اتفاق كتابياً.</p>`],
 rules:['ضوابط نشر الفرص',`<ul><li>أن تكون الفرصة حقيقية، وصاحبها مخوّلاً بعرضها.</li><li>ألا تتضمن وعوداً بعوائد مالية مضمونة، أو دعوات لشراء حصص أو أسهم.</li><li>ألا تتضمن أي بيانات شخصية لقاصر، ولا صوراً له خارج الضوابط.</li><li>أن تكون المعلومات واضحة: نوع الفرصة، والرياضة، والمدينة، والمطلوب من الطرف الآخر.</li><li>عدم استخدام شعارات الأندية أو الجهات أو علاماتها التجارية دون إذن.</li><li>يحق لفريق المنصة رفض أو إيقاف أي محتوى يخالف هذه الضوابط أو الأنظمة.</li></ul><p>للإبلاغ عن مخالفة استخدم زر «الإبلاغ» في صفحة المحتوى.</p>`]
};
function infoPage(k){const [t,h]=INFO[k];app.innerHTML=`<div class="wrap legal"><section class="phead"><h1>${t}</h1></section><div class="box" style="margin-top:16px">${h}</div></div>`}

/* ===== القوائم ===== */
const LISTS={
 opps:{t:'الرعايات والشراكات',d:'فرص رعاية المواهب والأكاديميات والبطولات، والشراكات التسويقية والإعلان الرياضي.',q:()=>sb.from('alphastar_opps').select('*').eq('status','published').order('published_at',{ascending:false}),card:oppCard,f:[['kind','opp_kind','كل الأنواع'],['sport','sport','كل الرياضات'],['region','region','كل المناطق']],txt:o=>o.title+o.description},
 projects:{t:'المشاريع الرياضية',d:'مشاريع ومنشآت رياضية قائمة أو قيد التطوير تبحث عن تعاون تشغيلي أو تجاري. للتعريف والتواصل فقط، بلا حصص ولا جمع أموال.',q:()=>sb.from('alphastar_projects').select('*').eq('status','published').order('published_at',{ascending:false}),card:projCard,f:[['sport','sport','كل الرياضات'],['city','region','كل المناطق']],txt:o=>o.title+o.description},
 academies:{t:'دليل الأكاديميات',d:'أكاديميات رياضية معتمدة من فريق المنصة.',q:()=>sb.from('alphastar_accounts').select('*').eq('status','active').eq('kind','academy').order('name'),card:acctCard,f:[['city','region','كل المناطق']],arr:'sports',txt:o=>o.name+(o.about||'')},
 companies:{t:'الشركات والرعاة',d:'جهات تبحث عن فرص رعاية وشراكة رياضية. بيانات التواصل لا تظهر إلا بعد قبول الطلب.',q:()=>sb.from('alphastar_accounts').select('*').eq('status','active').in('kind',['company','project_owner']).order('name'),card:acctCard,f:[['city','region','كل المناطق']],arr:'sports',txt:o=>o.name+(o.about||'')},
 talents:{t:'المواهب الرياضية',d:'ملفات القاصرين بالاسم الأول فقط، وصورهم لا تظهر إلا للجهات المعتمدة وبموافقة ولي الأمر.',q:()=>sb.from('alphastar_talents_public').select('*').eq('status','published').order('created_at',{ascending:false}),card:talCard,f:[['sport','sport','كل الرياضات'],['city','region','كل المناطق']],txt:o=>o.first_name+(o.achievements||'')+(o.position||'')}
};
let Q='';
async function listPage(k){
 const L=LISTS[k];
 app.innerHTML=`<section class="phead"><div class="wrap"><h1>${L.t}</h1><p>${L.d}</p><form class="hs" id="ls">${IC.search}<input id="lq" value="${esc(Q)}" placeholder="ابحث..." aria-label="بحث"></form></div></section>
 <div class="wrap"><div class="fbar">${L.f.map(([f,tx,all])=>`<select data-f="${f}"><option value="">${all}</option>${opts(TX[tx])}</select>`).join('')}${L.arr?`<select data-arr="1"><option value="">كل الرياضات</option>${opts(TX.sport)}</select>`:''}</div><div class="resbar"><span id="cnt">جارٍ التحميل…</span></div><div class="cards" id="res"></div></div>`;
 const {data,error}=await L.q();if(error)toast(msgOf(error));const all=k==='opps'?await oppsFor(data||[]):(data||[]);if(k==='opps'&&isKind()){const pp=document.querySelector('.phead p');if(pp)pp.textContent='تظهر لك الفرص الموجّهة لنوع حسابك ('+KIND[isKind()]+') فقط.';const h1=document.querySelector('.phead h1');const TT={guardian:'رعايات للمواهب',talent:'رعايات للمواهب',company:'جهات تبحث عن راعٍ',academy:'رعايات وفرص للأكاديميات',project_owner:'فرص الرعاية والشراكة',investor:'فرص تبحث عن مستثمر أو راعٍ'};if(h1&&TT[isKind()])h1.textContent=TT[isKind()]}
 const run=()=>{const q=$('#lq').value.trim();const F=[...document.querySelectorAll('[data-f]')].map(s=>[s.dataset.f,s.value]);const av=($('[data-arr]')||{}).value;
  const r=all.filter(o=>F.every(([f,v])=>!v||o[f]===v||(f==='region'&&o[f]==='كل المملكة'))&&(!av||(o[L.arr]||[]).includes(av))&&(!q||L.txt(o).includes(q)));
  $('#cnt').textContent=r.length+' نتيجة';$('#res').innerHTML=r.length?r.map(L.card).join(''):`<div style="grid-column:1/-1">${empty(all.length?'لا توجد نتائج مطابقة':'لا يوجد محتوى منشور بعد','')}</div>`;fillImgs()};
 $('#lq').oninput=run;$('#ls').onsubmit=e=>e.preventDefault();document.querySelectorAll('[data-f],[data-arr]').forEach(s=>s.onchange=run);
 if(Q){$('#lq').value=Q;Q=''}run();
}
async function searchAll(q){
 app.innerHTML=`<section class="phead"><div class="wrap"><h1>نتائج البحث: ${esc(q)}</h1></div></section><div class="wrap" id="sr"><div class="loading">جارٍ البحث…</div></div>`;
 let h='';for(const k of ['opps','projects','academies','talents','companies']){const L=LISTS[k];const {data}=await L.q();const r=(k==='opps'?await oppsFor(data||[]):(data||[])).filter(o=>L.txt(o).includes(q)||(o.sport||'')===q||(o.sports||[]).includes(q)||(o.city||o.region||'').includes(q));if(r.length)h+=`<div class="sh" style="margin-top:24px"><h2 style="font-size:22px">${L.t} (${r.length})</h2></div><div class="cards">${r.slice(0,6).map(L.card).join('')}</div>`}
 $('#sr').innerHTML=h||empty('لا توجد نتائج','جرّب كلمة أخرى.');fillImgs();
}

/* ===== التفاصيل ===== */
async function contactBox(type,id,owner,title){
 if(!S.user)return `<h3>مهتم؟</h3><p style="color:var(--mut);font-size:14px;margin-top:0">سجّل الدخول لإرسال طلب تواصل.</p><a class="btn p" href="#login" style="width:100%">${IC.login} الدخول</a><a class="btn o" href="#signup" style="width:100%;margin-top:10px">إنشاء حساب</a>`;
 if(S.staff)return `<h3>إجراءات المشرف</h3><p style="color:var(--mut);font-size:14px;margin:0">تجد أدوات المراجعة في لوحة الإدارة.</p>`;
 if(S.user.id===owner)return `<h3>هذا محتواك</h3><a class="btn n" href="#mine" style="width:100%">إدارة محتواي</a>`;
 if(S.role!=='new'&&S.acct.status!=='active')return `<h3>حسابك بانتظار الاعتماد</h3><p style="color:var(--mut);font-size:14px;margin:0">تستطيع إرسال طلبات التواصل بعد اعتماد حسابك.</p>`;
 const {data:sent}=await sb.from('alphastar_interests').select('*').eq('sender',S.user.id).eq('target_type',type).eq('target_id',String(id)).maybeSingle();
 if(!sent){const why=await contactBlock(type,id,owner);if(why)return `<h3>غير متاح لحسابك</h3><p style="color:var(--mut);font-size:14px;margin:0">${why}</p>`}
 if(sent){let c='';if(sent.status==='مقبول'){const {data:k}=await sb.from('alphastar_contacts').select('*').eq('account_id',owner).maybeSingle();if(k)c=`<dl class="kv">${k.person?`<dt>المسؤول</dt><dd>${esc(k.person)}</dd>`:''}${k.phone?`<dt>الجوال</dt><dd dir="ltr" style="text-align:right">${esc(k.phone)}</dd>`:''}${k.email?`<dt>البريد</dt><dd dir="ltr" style="text-align:right">${esc(k.email)}</dd>`:''}</dl>`}
  return `<h3>طلبك مُرسل</h3><div class="sentok">الحالة: <b>${esc(sent.status)}</b></div>${c}`}
 return `<h3>مهتم؟</h3><p style="color:var(--mut);font-size:14px;margin-top:0">أرسل طلب تواصل، والطرف الآخر يقرر قبوله. بعد القبول تظهر بيانات التواصل للطرفين.</p><button class="btn p" style="width:100%" data-int="${type}|${id}|${esc(title)}">${IC.mail} إرسال طلب تواصل</button>`;
}
const reportBtn=(t,id)=>S.user&&!S.staff?`<button class="btn o s" style="width:100%;margin-top:10px" data-rep="${t}|${id}">${IC.flag} الإبلاغ</button>`:'';
function detailShell(back,badges,title,sub,main,side){
 app.innerHTML=`<div class="wrap" style="padding-top:26px"><a href="#${back}" class="back">→ رجوع</a><div class="meta" style="margin:0">${badges}</div><h1 style="margin:10px 0 8px;font-size:clamp(24px,3.2vw,36px)">${title}</h1><p style="margin:0;color:var(--onbm)">${sub}</p>
 <div class="dgrid"><div>${main}</div><aside class="side"><div class="box">${side}</div><p class="note">ألفا ستار الرياضية منصة معلومات وربط. لا تستلم أموالاً، ولا تعرض حصصاً، ولا تضمن أي عائد. تحقق من التفاصيل واستعن بالمختصين قبل أي اتفاق.</p></aside></div></div>`;fillImgs();
}
const facts=a=>`<div class="box"><div class="facts">${a.filter(x=>x[1]).map(([l,v])=>`<div class="fact"><small>${l}</small><b>${esc(v)}</b></div>`).join('')}</div></div>`;
const owned=async(id)=>{const {data}=await sb.from('alphastar_accounts').select('id,name,kind').eq('id',id).maybeSingle();return data};
async function oppPage(id){
 const {data:o}=await sb.from('alphastar_opps').select('*').eq('id',id).maybeSingle();if(!o)return notFound();
 const ow=await owned(o.owner);
 detailShell('opps',`<span class="badge gd">${esc(o.kind)}</span>${o.status!=='published'?`<span class="badge ${CST[o.status][1]}">${CST[o.status][0]}</span>`:''}`,esc(o.title),ow?`مقدّمة من: <a href="#acct-${ow.id}" style="color:var(--blue)">${esc(ow.name)}</a>`:'',
 facts([['الفئة المستهدفة',o.target],['الرياضة',o.sport],['النطاق الجغرافي',o.region],['المدة',o.duration]])+`<div class="box"><h3>الوصف</h3><p style="margin:0;white-space:pre-line">${esc(o.description)}</p></div>${o.benefits?`<div class="box"><h3>الحقوق والمزايا</h3><p style="margin:0;white-space:pre-line">${esc(o.benefits)}</p></div>`:''}${o.requirements?`<div class="box"><h3>المتطلبات</h3><p style="margin:0;white-space:pre-line">${esc(o.requirements)}</p></div>`:''}${o.admin_note&&S.user&&o.owner===S.user.id?`<div class="note">ملاحظة المراجعة: ${esc(o.admin_note)}</div>`:''}`,
 await contactBox('opp',o.id,o.owner,o.title)+favLine('opp',o.id,o.title)+reportBtn('opp',o.id));
}
async function projPage(id){
 const {data:o}=await sb.from('alphastar_projects').select('*').eq('id',id).maybeSingle();if(!o)return notFound();
 const ow=await owned(o.owner);
 detailShell('projects',`<span class="badge gd">${esc(o.stage)}</span>${o.status!=='published'?`<span class="badge ${CST[o.status][1]}">${CST[o.status][0]}</span>`:''}`,esc(o.title),ow?`صاحب المشروع: <a href="#acct-${ow.id}" style="color:var(--blue)">${esc(ow.name)}</a>`:'',
 facts([['الرياضة',o.sport],['المدينة أو المنطقة',o.city],['نوع التعاون المطلوب',o.collab]])+`<div class="box"><h3>عن المشروع</h3><p style="margin:0;white-space:pre-line">${esc(o.description)}</p></div>${o.admin_note&&S.user&&o.owner===S.user.id?`<div class="note">ملاحظة المراجعة: ${esc(o.admin_note)}</div>`:''}`,
 await contactBox('project',o.id,o.owner,o.title)+favLine('project',o.id,o.title)+reportBtn('project',o.id));
}
async function talPage(id){
 const {data:t}=await sb.from('alphastar_talents_public').select('*').eq('id',id).maybeSingle();if(!t)return notFound();
 const v=yt(t.video_url);
 detailShell('talents',`<span class="badge gd">${esc(t.sport)}</span>${t.is_minor?'<span class="badge minor">قاصر — التواصل عبر ولي الأمر</span>':''}${t.status!=='published'?`<span class="badge ${CST[t.status][1]}">${CST[t.status][0]}</span>`:''}`,esc(t.first_name)+(t.last_name?' '+esc(t.last_name):''),`${esc(t.city)} · ${esc(t.age_group)}`,
 (t.photo_path?`<img class="photo" data-path="${esc(t.photo_path)}" alt="" style="margin-bottom:18px">`:'')+facts([['الرياضة',t.sport],['المركز أو التخصص',t.position],['الفئة العمرية',t.age_group],['المدينة',t.city]])+(t.achievements?`<div class="box"><h3>الإنجازات والمشاركات</h3><p style="margin:0;white-space:pre-line">${esc(t.achievements)}</p></div>`:'')+(v?`<div class="box"><h3>مقطع</h3><div style="position:relative;padding-top:56.25%"><iframe src="https://www.youtube-nocookie.com/embed/${v}" style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px" allowfullscreen loading="lazy"></iframe></div></div>`:'')+(t.is_minor&&!t.photo_path&&t.owner!==(S.user&&S.user.id)?`<div class="lock"><span class="ico">${IC.lock}</span><div style="font-size:14px">صور القاصرين ومقاطعهم لا تظهر إلا للجهات المعتمدة وبموافقة ولي الأمر.</div></div>`:''),
 await contactBox('talent',t.id,t.owner,t.first_name)+favLine('talent',t.id,t.first_name)+reportBtn('talent',t.id));
}
async function acctPage(id){
 const {data:a}=await sb.from('alphastar_accounts').select('*').eq('id',id).maybeSingle();if(!a)return notFound();
 const [o,p,t]=await Promise.all([sb.from('alphastar_opps').select('*').eq('owner',id).eq('status','published'),sb.from('alphastar_projects').select('*').eq('owner',id).eq('status','published'),sb.from('alphastar_talents_public').select('*').eq('owner',id).eq('status','published')]);
 const items=[...(o.data||[]).map(oppCard),...(p.data||[]).map(projCard),...(t.data||[]).map(talCard)];
 detailShell(a.kind==='academy'?'academies':'companies',`<span class="badge gd">${KIND[a.kind]}</span>${a.status!=='active'?`<span class="badge ${AST[a.status][1]}">${AST[a.status][0]}</span>`:''}`,esc(a.name),esc(a.city),
 (a.logo_path?`<img class="ph" data-path="${esc(a.logo_path)}" alt="" style="width:96px;height:96px;margin-bottom:16px">`:'')+(a.about?`<div class="box"><h3>نبذة</h3><p style="margin:0;white-space:pre-line">${esc(a.about)}</p></div>`:'')+((a.sports||[]).length?`<div class="box"><h3>الرياضات</h3><div style="display:flex;gap:8px;flex-wrap:wrap">${a.sports.map(s=>`<span class="badge bl">${esc(s)}</span>`).join('')}</div>${a.license_no?`<p style="margin:12px 0 0;font-size:14px;color:var(--mut)">رقم الترخيص: ${esc(a.license_no)}</p>`:''}</div>`:'')+(a.website?`<div class="box"><h3>الموقع</h3><a href="${esc(/^https?:\/\//.test(a.website)?a.website:'https://'+a.website)}" target="_blank" rel="noopener nofollow" style="color:var(--blue)" dir="ltr">${esc(a.website)}</a></div>`:'')+(items.length?`<div class="sh" style="margin-top:24px"><h2 style="font-size:22px">المنشور من ${esc(a.name)}</h2></div><div class="cards">${items.join('')}</div>`:''),
 await contactBox('account',a.id,a.id,a.name)+favLine('account',a.id,a.name)+reportBtn('account',a.id));
}
const favLine=(t,id,title)=>S.user&&!S.staff?`<button class="btn o" style="width:100%;margin-top:10px" data-fav="${t}|${id}|${esc(title)}">${S.fav.has(t+':'+id)?IC.heartF+' في المفضلة':IC.heart+' أضف إلى المفضلة'}</button>`:'';
const notFound=()=>{app.innerHTML=`<div class="wrap band">${empty('غير موجود أو غير منشور','<a class="btn o s" href="#home" style="margin-top:10px">الرئيسية</a>')}</div>`};

/* ===== الدخول ===== */
function authPage(mode){
 if(S.user&&mode!=='reset'){location.hash='home';return}
 const tabs=`<div class="tabs"><button data-go="login" class="${mode==='login'?'on':''}">الدخول</button><button data-go="signup" class="${mode==='signup'?'on':''}">حساب جديد</button></div>`;
 let f='';
 if(mode==='login')f=`<form id="aF"><label class="l" for="ae">البريد الإلكتروني</label><input id="ae" type="email" required dir="ltr"><label class="l" for="ap">كلمة المرور</label><input id="ap" type="password" required dir="ltr"><div class="cap" id="cap"></div><button class="btn n" style="width:100%;margin-top:6px">دخول</button><div class="err" id="aE"></div><p style="text-align:center;font-size:14px;margin:6px 0 0"><a href="#forgot" style="color:var(--blue)">نسيت كلمة المرور؟</a></p></form>`;
 if(mode==='signup')f=`<form id="aF"><label class="l">نوع الحساب</label><div class="opts">${Object.keys(KIND).map((k,i)=>`<button type="button" class="opt ${i===0?'on':''}" data-kind="${k}" title="${KIND_D[k]}"><span class="ico">${IC[KIND_I[k]]}</span><b>${KIND[k]}</b></button>`).join('')}</div><div class="hint" id="kd">${KIND_D.investor}</div>
  <label class="l" for="sn" id="snL">الاسم الكامل</label><input id="sn" required minlength="2" maxlength="150">
  <div class="g2"><div><label class="l" for="sc">المنطقة</label><select id="sc">${opts(TX.region,'الرياض')}</select></div><div><label class="l" for="sph">الجوال</label><input id="sph" required dir="ltr" maxlength="20"></div></div>
  <label class="l" for="se">البريد الإلكتروني</label><input id="se" type="email" required dir="ltr">
  <label class="l" for="sp">كلمة المرور</label><input id="sp" type="password" required minlength="8" dir="ltr"><div class="hint">8 أحرف على الأقل</div>
  <div class="note" style="margin-top:12px" id="minNote">الموهبة التي عمرها أقل من 18 سنة لا تسجّل بنفسها: يسجّل ولي أمرها بحساب «ولي أمر» وينشئ ملفها.</div>
  <label class="check"><input type="checkbox" required> أوافق على <a href="#terms" target="_blank" style="color:var(--blue)">الشروط</a> و<a href="#privacy" target="_blank" style="color:var(--blue)">سياسة الخصوصية</a>، وأقرّ بأن عمري 18 سنة أو أكثر، وأن ألفا ستار الرياضية منصة ربط لا تستلم أموالاً ولا تعرض حصصاً.</label>
  <div class="cap" id="cap"></div><button class="btn p" style="width:100%;margin-top:6px">إنشاء الحساب</button><div class="err" id="aE"></div></form>`;
 if(mode==='forgot')f=`<form id="aF"><h3 style="margin:0">استعادة كلمة المرور</h3><label class="l" for="ae">البريد الإلكتروني</label><input id="ae" type="email" required dir="ltr"><div class="cap" id="cap"></div><button class="btn n" style="width:100%;margin-top:6px">إرسال الرابط</button><div class="err" id="aE"></div></form>`;
 if(mode==='reset')f=`<form id="aF"><h3 style="margin:0">كلمة مرور جديدة</h3><label class="l" for="np">كلمة المرور الجديدة</label><input id="np" type="password" required minlength="8" dir="ltr"><button class="btn n" style="width:100%;margin-top:16px">حفظ</button><div class="err" id="aE"></div></form>`;
 app.innerHTML=`<div class="wrap"><div class="auth" style="max-width:${mode==='signup'?620:480}px"><div style="text-align:center;margin-bottom:18px"><img src="logo-full.png" alt="ألفا ستار الرياضية" style="width:200px"></div><div class="box">${mode==='login'||mode==='signup'?tabs:''}${f}</div>${mode==='login'?'<p class="note">لديك حساب في منصات إتقان؟ ادخل بالبريد وكلمة المرور نفسيهما.</p>':''}</div></div>`;
 if(mode!=='reset')capMount('cap');
 let kind='investor';
 document.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>{kind=b.dataset.kind;document.querySelectorAll('[data-kind]').forEach(x=>x.classList.toggle('on',x===b));$('#kd').textContent=KIND_D[kind];$('#snL').textContent=['company','academy','project_owner'].includes(kind)?'اسم الجهة':'الاسم الكامل'});
 const E=m=>{$('#aE').textContent=m||''};
 $('#aF').onsubmit=async e=>{e.preventDefault();E('');const b=e.submitter;busy(b,1);
  try{
   if(mode==='login'){const {error}=await sb.auth.signInWithPassword({email:$('#ae').value.trim(),password:$('#ap').value,options:{captchaToken:capTok}});capReset();if(error)throw error;await loadMe();location.hash='home'}
   else if(mode==='signup'){
    const {data,error}=await sb.auth.signUp({email:$('#se').value.trim(),password:$('#sp').value,options:{captchaToken:capTok,emailRedirectTo:location.origin+'/',data:{app:'alphastar',kind,name:$('#sn').value.trim(),city:$('#sc').value,phone:$('#sph').value.trim(),person:$('#sn').value.trim()}}});capReset();
    if(error)throw error;if(data.user&&data.user.identities&&data.user.identities.length===0)throw new Error('User already registered');
    if(data.session){await loadMe();location.hash='home'}else app.innerHTML=`<div class="wrap"><div class="gate box"><span class="ico" style="margin:0 auto 12px">${IC.mail}</span><h2 style="margin:0 0 6px">تحقق من بريدك</h2><p style="color:var(--mut)">أرسلنا رسالة تأكيد. افتحها لتفعيل حسابك، ثم ادخل وأكمل ملفك. يراجع فريق المنصة حسابك ويعتمده.</p><a class="btn n" href="#login">الدخول</a></div></div>`;
   }else if(mode==='forgot'){const {error}=await sb.auth.resetPasswordForEmail($('#ae').value.trim(),{redirectTo:location.origin+'/?reset=1',captchaToken:capTok});capReset();if(error)throw error;toast('أرسلنا الرابط إلى بريدك');location.hash='login'}
   else{const {error}=await sb.auth.updateUser({password:$('#np').value});if(error)throw error;toast('حُفظت كلمة المرور');await loadMe();location.hash='home'}
  }catch(err){E(msgOf(err))}finally{busy(b,0)}};
}
function registerAcct(){
 app.innerHTML=`<div class="wrap"><div class="auth" style="max-width:620px"><div class="box"><h2 style="margin:0 0 6px">أهلاً بك في ألفا ستار الرياضية</h2><p style="color:var(--mut);margin:0">حسابك من منصات إتقان. اختر نوع حسابك هنا.</p>
 <form id="rF"><label class="l">نوع الحساب</label><div class="opts">${Object.keys(KIND).map((k,i)=>`<button type="button" class="opt ${i===0?'on':''}" data-kind="${k}"><span class="ico">${IC[KIND_I[k]]}</span><b>${KIND[k]}</b></button>`).join('')}</div>
 <label class="l" for="rn">الاسم أو اسم الجهة</label><input id="rn" required minlength="2" maxlength="150"><div class="g2"><div><label class="l" for="rc">المنطقة</label><select id="rc">${opts(TX.region,'الرياض')}</select></div><div><label class="l" for="rp">الجوال</label><input id="rp" required dir="ltr"></div></div>
 <label class="check"><input type="checkbox" required> أوافق على <a href="#terms" target="_blank" style="color:var(--blue)">الشروط</a> و<a href="#privacy" target="_blank" style="color:var(--blue)">سياسة الخصوصية</a>، وعمري 18 سنة أو أكثر.</label>
 <button class="btn p" style="width:100%;margin-top:18px">متابعة</button></form></div></div></div>`;
 let kind='investor';document.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>{kind=b.dataset.kind;document.querySelectorAll('[data-kind]').forEach(x=>x.classList.toggle('on',x===b))});
 $('#rF').onsubmit=async e=>{e.preventDefault();const {error}=await sb.rpc('alphastar_register',{p_kind:kind,p_name:$('#rn').value.trim(),p_city:$('#rc').value,p_phone:$('#rp').value.trim()});if(error)return toast(msgOf(error));await loadMe();route()};
}

/* ===== الملف الشخصي ===== */
async function profile(){
 const a=S.acct;const {data:c}=await sb.from('alphastar_contacts').select('*').eq('account_id',S.user.id).maybeSingle();
 const org=['company','academy','project_owner'].includes(a.kind);
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>ملفي</h1><p>${org?'هذه البيانات تظهر في دليل المنصة بعد الاعتماد، عدا بيانات التواصل.':'ملفك لا يظهر للعامة. بيانات التواصل تظهر فقط لمن تقبل طلبه.'}</p></section>
 <form id="pF" class="box" style="margin-top:20px;max-width:820px"><div class="meta" style="margin:0 0 6px"><span class="badge gd">${KIND[a.kind]}</span><span class="badge ${AST[a.status][1]}">${AST[a.status][0]}</span></div>
 <div class="g2"><div><label class="l" for="pn">${org?'اسم الجهة':'الاسم'}</label><input id="pn" required value="${esc(a.name)}"></div><div><label class="l" for="pc">المنطقة</label><select id="pc">${opts(TX.region,a.city)}</select></div></div>
 ${org?`<label class="l" for="pl">رقم الترخيص أو السجل التجاري</label><input id="pl" value="${esc(a.license_no||'')}"><label class="l" for="pw">الموقع الإلكتروني (اختياري)</label><input id="pw" dir="ltr" value="${esc(a.website||'')}">
 <label class="l">الشعار</label><div style="display:flex;gap:12px;align-items:center">${a.logo_path?`<img class="ph" data-path="${esc(a.logo_path)}" alt="">`:''}<input type="file" id="plogo" accept="image/png,image/jpeg,image/webp" style="max-width:320px"></div><div class="hint">صورة بحجم أقل من 2 ميجابايت</div>`:''}
 <label class="l">${org?'الرياضات':'الرياضات التي تهمك'}</label><div style="display:flex;gap:8px;flex-wrap:wrap" id="psp">${TX.sport.map(x=>`<label class="check" style="margin:0;border:1px solid var(--line);border-radius:999px;padding:4px 12px"><input type="checkbox" value="${esc(x)}" ${(org?a.sports:a.interests_sports).includes(x)?'checked':''}> ${esc(x)}</label>`).join('')}</div>
 <label class="l" for="pa">نبذة</label><textarea id="pa" maxlength="2000">${esc(a.about||'')}</textarea>
 <h3 style="margin-top:22px">بيانات التواصل <small style="font-weight:400;color:var(--mut)">(تظهر بعد قبول الطلب فقط)</small></h3>
 <div class="g2"><div><label class="l" for="cp">اسم المسؤول</label><input id="cp" value="${esc(c&&c.person||'')}"></div><div><label class="l" for="ch">الجوال</label><input id="ch" dir="ltr" value="${esc(c&&c.phone||'')}"></div></div>
 <label class="l" for="cm">البريد</label><input id="cm" type="email" dir="ltr" value="${esc(c&&c.email||'')}">
 <div class="wnav"><button type="button" class="btn badb s" id="delAcct">حذف حسابي وبياناتي</button><button class="btn p">حفظ</button></div></form></div>`;
 fillImgs();
 $('#pF').onsubmit=async e=>{e.preventDefault();const b=e.submitter;busy(b,1);
  try{const sp=[...document.querySelectorAll('#psp input:checked')].map(x=>x.value);
   const row={name:$('#pn').value.trim(),city:$('#pc').value,about:$('#pa').value.trim()||null};
   if(org){row.sports=sp;row.license_no=$('#pl').value.trim()||null;row.website=$('#pw').value.trim()||null;
    const f=$('#plogo').files[0];if(f){if(f.size>2e6)throw new Error('الصورة أكبر من 2 ميجابايت');const path=`acct/${S.user.id}/logo-${Date.now()}.${(f.name.split('.').pop()||'png').toLowerCase()}`;const up=await sb.storage.from(BUCKET).upload(path,f,{upsert:true});if(up.error)throw up.error;row.logo_path=path}}
   else row.interests_sports=sp;
   const r1=await sb.from('alphastar_accounts').update(row).eq('id',S.user.id);if(r1.error)throw r1.error;
   const r2=await sb.from('alphastar_contacts').update({person:$('#cp').value.trim()||null,phone:$('#ch').value.trim()||null,email:$('#cm').value.trim()||null}).eq('account_id',S.user.id);if(r2.error)throw r2.error;
   await loadMe();toast('حُفظ الملف');route()}catch(err){toast(msgOf(err))}finally{busy(b,0)}};
 $('#delAcct').onclick=()=>modal(`<h3>حذف الحساب</h3><p>سيُحذف ملفك وكل ما أضفته (الفرص والمشاريع وملفات المواهب والطلبات) نهائياً، ولا يمكن التراجع.</p><div class="wnav"><button class="btn o" data-close>إلغاء</button><button class="btn badb" id="delGo">احذف نهائياً</button></div>`)||setTimeout(()=>{$('#delGo').onclick=async()=>{const {error}=await sb.from('alphastar_accounts').delete().eq('id',S.user.id);if(error)return toast(msgOf(error));await sb.auth.signOut();await loadMe();closeModal();toast('حُذف حسابك في ألفا ستار الرياضية');location.hash='home';route()}},50);
}
function pendingHome(){
 const a=S.acct;
 app.innerHTML=`<div class="wrap"><div class="gate box"><span class="ico ${a.status==='pending'?'gd':''}" style="margin:0 auto 12px">${a.status==='pending'?IC.clock:IC.lock}</span>
 <h2 style="margin:0 0 6px">${a.status==='pending'?'حسابك بانتظار اعتماد فريق ألفا ستار الرياضية':a.status==='rejected'?'لم يُعتمد حسابك':'حسابك موقوف'}</h2>
 <p style="color:var(--mut)">${a.status==='pending'?'أكمل ملفك ليسرع الاعتماد. يصلك إشعار فور اعتماده، وتستطيع حتى ذلك الحين تصفح المنصة.':esc(a.admin_note||'تواصل معنا على info@itqanbs.sa')}</p>
 <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn p" href="#profile">إكمال ملفي</a><a class="btn o" href="#opps">تصفح الفرص</a></div></div></div>`;
}

/* ===== محتواي ===== */
async function mine(){
 const id=S.user.id;
 const [o,p,t]=await Promise.all([sb.from('alphastar_opps').select('*').eq('owner',id).order('created_at',{ascending:false}),sb.from('alphastar_projects').select('*').eq('owner',id).order('created_at',{ascending:false}),sb.from('alphastar_talents_public').select('*').eq('owner',id).order('created_at',{ascending:false})]);
 const row=(type,x,title,sub)=>`<div class="item"><span class="ico">${IC[type==='opp'?'hand':type==='project'?'rocket':'user']}</span><div class="main"><h4><a href="#${type==='opp'?'opp':type==='project'?'project':'talent'}-${x.id}">${esc(title)}</a></h4><div class="meta"><span class="badge ${CST[x.status][1]}">${CST[x.status][0]}</span><span>${esc(sub)}</span></div>${x.admin_note&&x.status==='rejected'?`<p style="margin-top:6px">سبب الرفض: ${esc(x.admin_note)}</p>`:''}</div>
  <div class="acts"><a class="btn o s" href="#edit-${type}-${x.id}">تعديل</a>${x.status==='published'?`<button class="btn o s" data-st="${type}|${x.id}|paused">إيقاف</button>`:x.status==='paused'&&(type!=='talent'||x.guardian_consent)?`<button class="btn p s" data-st="${type}|${x.id}|published">إعادة النشر</button>`:''}${type!=='talent'&&['published','paused'].includes(x.status)?`<button class="btn o s" data-st="${type}|${x.id}|closed">إغلاق</button>`:''}${type==='talent'&&x.is_minor&&x.guardian_consent?`<button class="btn badb s" data-withdraw="${x.id}">سحب الموافقة</button>`:''}</div></div>`;
 const btns=[can('opp')?`<a class="btn g" href="#new-opp">${IC.plus} فرصة رعاية أو شراكة</a>`:'',can('project')?`<a class="btn g" href="#new-project">${IC.plus} مشروع رياضي</a>`:'',can('talent')?`<a class="btn g" href="#new-talent">${IC.plus} ${S.acct.kind==='guardian'?'ملف ابن أو ابنة':S.acct.kind==='talent'?'ملفي الرياضي':'موهبة بالغة'}</a>`:''].join('');
 const O=o.data||[],Pr=p.data||[],T=t.data||[];
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>محتواي</h1><p>كل ما تضيفه يراجعه فريق المنصة قبل نشره، وأي تعديل يعيده للمراجعة.</p></section><div class="row" style="display:flex;gap:10px;flex-wrap:wrap;margin:16px 0">${btns||'<p style="color:var(--mut)">نوع حسابك لا يضيف محتوى، ويستطيع التصفح وإرسال طلبات التواصل.</p>'}</div>
 ${O.length?`<h2 style="font-size:20px">الفرص</h2><div class="list">${O.map(x=>row('opp',x,x.title,x.kind)).join('')}</div>`:''}
 ${Pr.length?`<h2 style="font-size:20px;margin-top:24px">المشاريع</h2><div class="list">${Pr.map(x=>row('project',x,x.title,x.stage)).join('')}</div>`:''}
 ${T.length?`<h2 style="font-size:20px;margin-top:24px">ملفات المواهب</h2><div class="list">${T.map(x=>row('talent',x,x.first_name,(x.is_minor?'قاصر · ':'')+x.sport)).join('')}</div>`:''}
 ${!O.length&&!Pr.length&&!T.length&&btns?empty('لم تضف شيئاً بعد',''):''}</div>`;
}
async function oppForm(id){
 let o={kind:TX.opp_kind[0],target:TARGETS[0],sport:TX.sport[0],region:TX.region[0]};
 if(id){const {data}=await sb.from('alphastar_opps').select('*').eq('id',id).maybeSingle();if(!data)return notFound();o=data}
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>${id?'تعديل الفرصة':'فرصة رعاية أو شراكة'}</h1><p>تُراجع قبل النشر. لا تُقبل عبارات العوائد المضمونة أو بيع الحصص.</p></section>
 <form id="F" class="box" style="margin-top:20px;max-width:820px"><label class="l" for="ft">اسم الفرصة</label><input id="ft" required minlength="5" maxlength="150" value="${esc(o.title||'')}">
 <div class="g2"><div><label class="l" for="fk">نوع التعاون</label><select id="fk">${opts(TX.opp_kind,o.kind)}</select></div><div><label class="l" for="fg">موجهة إلى</label><select id="fg">${opts(TARGETS,o.target)}</select></div>
 <div><label class="l" for="fs">الرياضة</label><select id="fs">${opts(TX.sport,o.sport)}</select></div><div><label class="l" for="fr">النطاق الجغرافي</label><select id="fr">${opts(TX.region,o.region)}</select></div></div>
 <label class="l" for="fd">وصف واضح للفرصة</label><textarea id="fd" required minlength="20" maxlength="3000">${esc(o.description||'')}</textarea>
 <label class="l" for="fb">الحقوق والمزايا المقدمة</label><textarea id="fb" maxlength="2000">${esc(o.benefits||'')}</textarea>
 <label class="l" for="fq">المتطلبات</label><textarea id="fq" maxlength="2000">${esc(o.requirements||'')}</textarea>
 <label class="l" for="fu">مدة التعاون</label><input id="fu" maxlength="100" value="${esc(o.duration||'')}" placeholder="مثال: موسم رياضي واحد">
 <div class="hint" style="margin-top:12px">طريقة إبداء الاهتمام: يرسل المهتم طلب تواصل من صفحة الفرصة، ويصلك في «الطلبات الواردة».</div>
 <div class="wnav"><a class="btn o" href="#mine">إلغاء</a><button class="btn p">إرسال للمراجعة</button></div></form></div>`;
 $('#F').onsubmit=async e=>{e.preventDefault();const b=e.submitter;busy(b,1);
  const row={title:$('#ft').value.trim(),kind:$('#fk').value,target:$('#fg').value,sport:$('#fs').value,region:$('#fr').value,description:$('#fd').value.trim(),benefits:$('#fb').value.trim()||null,requirements:$('#fq').value.trim()||null,duration:$('#fu').value.trim()||null};
  const {error}=id?await sb.from('alphastar_opps').update(row).eq('id',id):await sb.from('alphastar_opps').insert(row);busy(b,0);
  if(error)return toast(msgOf(error));toast('أُرسلت للمراجعة');location.hash='mine'};
}
async function projForm(id){
 let o={stage:STAGES[0],sport:TX.sport[0],city:TX.region[0],collab:COLLABS[0]};
 if(id){const {data}=await sb.from('alphastar_projects').select('*').eq('id',id).maybeSingle();if(!data)return notFound();o=data}
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>${id?'تعديل المشروع':'مشروع رياضي'}</h1><p>للتعريف بالمشروع واستقبال طلبات التواصل فقط. لا تُعرض حصص ملكية ولا يُطلب تمويل أو جمع أموال.</p></section>
 <form id="F" class="box" style="margin-top:20px;max-width:820px"><label class="l" for="ft">اسم المشروع</label><input id="ft" required minlength="5" maxlength="150" value="${esc(o.title||'')}">
 <div class="g2"><div><label class="l" for="fk">الحالة</label><select id="fk">${opts(STAGES,o.stage)}</select></div><div><label class="l" for="fc">نوع التعاون المطلوب</label><select id="fc">${opts(COLLABS,o.collab)}</select></div>
 <div><label class="l" for="fs">الرياضة</label><select id="fs">${opts(TX.sport,o.sport)}</select></div><div><label class="l" for="fr">المنطقة</label><select id="fr">${opts(TX.region,o.city)}</select></div></div>
 <label class="l" for="fd">عن المشروع</label><textarea id="fd" required minlength="20" maxlength="3000">${esc(o.description||'')}</textarea>
 <div class="wnav"><a class="btn o" href="#mine">إلغاء</a><button class="btn p">إرسال للمراجعة</button></div></form></div>`;
 $('#F').onsubmit=async e=>{e.preventDefault();const b=e.submitter;busy(b,1);
  const row={title:$('#ft').value.trim(),stage:$('#fk').value,collab:$('#fc').value,sport:$('#fs').value,city:$('#fr').value,description:$('#fd').value.trim()};
  const {error}=id?await sb.from('alphastar_projects').update(row).eq('id',id):await sb.from('alphastar_projects').insert(row);busy(b,0);
  if(error)return toast(msgOf(error));toast('أُرسل للمراجعة');location.hash='mine'};
}
async function talForm(id){
 const g=S.acct.kind==='guardian';let t={sport:TX.sport[0],city:TX.region[0],is_minor:g};
 if(id){const {data}=await sb.from('alphastar_talents_public').select('*').eq('id',id).maybeSingle();if(!data)return notFound();t=data}
 const minor=t.is_minor;const ages=minor?AGES_MINOR:AGES_ADULT;
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>${id?'تعديل الملف':g?'ملف ابن أو ابنة':'ملف موهبة'}</h1><p>${minor?'ملف القاصر يظهر بالاسم الأول والفئة العمرية والمدينة فقط، ولا يُنشر إلا بموافقتك.':'الملف يُراجع قبل نشره.'}</p></section>
 <form id="F" class="box" style="margin-top:20px;max-width:820px">
 <div class="g2"><div><label class="l" for="tf">الاسم الأول</label><input id="tf" required minlength="2" maxlength="60" value="${esc(t.first_name||'')}"></div>${minor?'<div></div>':`<div><label class="l" for="tl">اسم العائلة</label><input id="tl" maxlength="60" value="${esc(t.last_name||'')}"></div>`}
 <div><label class="l" for="ts">الرياضة</label><select id="ts">${opts(TX.sport,t.sport)}</select></div><div><label class="l" for="tp">المركز أو التخصص</label><input id="tp" maxlength="80" value="${esc(t.position||'')}"></div>
 <div><label class="l" for="ta">الفئة العمرية</label><select id="ta">${opts(ages,t.age_group)}</select></div><div><label class="l" for="tc">المدينة</label><select id="tc">${opts(TX.region,t.city)}</select></div></div>
 <label class="l" for="tx">الإنجازات والمهارات والمشاركات</label><textarea id="tx" maxlength="3000">${esc(t.achievements||'')}</textarea>
 <label class="l" for="tv">رابط مقطع على يوتيوب (اختياري)</label><input id="tv" dir="ltr" value="${esc(t.video_url||'')}" placeholder="https://youtu.be/...">
 <label class="l" for="tph">صورة (اختياري، أقل من 2 ميجابايت)</label><input type="file" id="tph" accept="image/png,image/jpeg,image/webp">
 ${minor?`<div class="cons"><b>موافقات ولي الأمر</b>
  <label class="check"><input type="checkbox" id="cg" ${t.guardian_consent?'checked':''}> أنا ولي أمر هذا الطفل، وأوافق على نشر ملفه الرياضي بالاسم الأول والفئة العمرية والمدينة، وأفهم أن طلبات التواصل تصلني أنا لا الطفل.</label>
  <label class="check"><input type="checkbox" id="cp" ${t.photo_consent?'checked':''}> أوافق على إظهار الصورة والمقطع للجهات المعتمدة فقط (لا تظهر للزوار). بدون هذه الموافقة لا تُحفظ الصورة.</label>
  <div class="hint">تستطيع سحب الموافقة في أي وقت من «محتواي»، فيختفي الملف فوراً.</div></div>`:''}
 <div class="wnav"><a class="btn o" href="#mine">إلغاء</a><button class="btn p">إرسال للمراجعة</button></div></form></div>`;
 $('#F').onsubmit=async e=>{e.preventDefault();const b=e.submitter;busy(b,1);
  try{
   const row={first_name:$('#tf').value.trim(),sport:$('#ts').value,position:$('#tp').value.trim()||null,age_group:$('#ta').value,city:$('#tc').value,achievements:$('#tx').value.trim()||null,video_url:$('#tv').value.trim()||null};
   if(!minor)row.last_name=($('#tl').value||'').trim()||null;
   if(minor){row.guardian_consent=$('#cg').checked;row.photo_consent=$('#cp').checked;if(!row.guardian_consent)throw new Error('CONSENT_REQUIRED')}
   let tid=id;
   if(id){const r=await sb.from('alphastar_talents').update(row).eq('id',id);if(r.error)throw r.error}
   else{row.is_minor=g;const r=await sb.from('alphastar_talents').insert(row).select('id').single();if(r.error)throw r.error;tid=r.data.id}
   const f=$('#tph').files[0];
   if(f&&(!minor||row.photo_consent)){if(f.size>2e6)throw new Error('الصورة أكبر من 2 ميجابايت');const path=`talent/${tid}/photo-${Date.now()}.${(f.name.split('.').pop()||'jpg').toLowerCase()}`;const up=await sb.storage.from(BUCKET).upload(path,f,{upsert:true});if(up.error)throw up.error;const r=await sb.from('alphastar_talents').update({photo_path:path}).eq('id',tid);if(r.error)throw r.error}
   toast('أُرسل الملف للمراجعة');location.hash='mine';
  }catch(err){toast(msgOf(err))}finally{busy(b,0)}};
}

/* ===== الطلبات والإشعارات ===== */
const tLink=i=>`#${i.target_type==='opp'?'opp':i.target_type==='project'?'project':i.target_type==='talent'?'talent':'acct'}-${i.target_id}`;
async function inbox(){
 const {data}=await sb.from('alphastar_interests').select('*').eq('recipient',S.user.id).order('created_at',{ascending:false});const I=data||[];
 const ids=[...new Set(I.map(i=>i.sender))];let names={};if(ids.length){const {data:a}=await sb.from('alphastar_accounts').select('id,name,kind').in('id',ids);(a||[]).forEach(x=>names[x.id]=x)}
 const cs={};for(const i of I.filter(i=>i.status==='مقبول')){const {data:c}=await sb.from('alphastar_contacts').select('*').eq('account_id',i.sender).maybeSingle();cs[i.id]=c}
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>الطلبات الواردة</h1><p>عند قبولك تظهر بياناتك للمرسل، وتظهر لك بياناته.</p></section><div class="list" style="margin-top:20px">${I.length?I.map(i=>{const n=names[i.sender]||{};const c=cs[i.id];return `<div class="item"><span class="ico">${IC.mail}</span><div class="main"><h4>${esc(n.name||'مستخدم')} <span class="badge">${KIND[n.kind]||''}</span></h4><p style="white-space:pre-line">«${esc(i.msg)}»</p><div class="meta"><span class="badge ${IST[i.status]}">${esc(i.status)}</span><span>على: <a href="${tLink(i)}" style="color:var(--blue)">${esc(i.target_title)}</a> · ${fmt(i.created_at)}</span></div>${c?`<p style="margin-top:8px">التواصل: ${esc(c.person||'')} <span dir="ltr">${esc(c.phone||'')}</span> <span dir="ltr">${esc(c.email||'')}</span></p>`:''}</div>${i.status==='جديد'?`<div class="acts"><button class="btn okb s" data-ist="${i.id}|مقبول">${IC.check} قبول</button><button class="btn badb s" data-ist="${i.id}|غير مناسب">غير مناسب</button></div>`:''}</div>`}).join(''):empty('لا توجد طلبات بعد','')}</div></div>`;
}
async function sent(){
 const {data}=await sb.from('alphastar_interests').select('*').eq('sender',S.user.id).order('created_at',{ascending:false});const I=data||[];
 const cs={};for(const i of I.filter(i=>i.status==='مقبول')){const {data:c}=await sb.from('alphastar_contacts').select('*').eq('account_id',i.recipient).maybeSingle();cs[i.id]=c}
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>طلباتي</h1><p>طلبات التواصل التي أرسلتها وحالتها.</p></section><div class="list" style="margin-top:20px">${I.length?I.map(i=>{const c=cs[i.id];return `<div class="item"><span class="ico gd">${IC.send}</span><div class="main"><h4><a href="${tLink(i)}">${esc(i.target_title)}</a></h4><div class="meta"><span class="badge ${IST[i.status]}">${esc(i.status)}</span><span>${fmt(i.created_at)}</span></div>${c?`<p style="margin-top:8px">التواصل: ${esc(c.person||'')} <span dir="ltr">${esc(c.phone||'')}</span> <span dir="ltr">${esc(c.email||'')}</span></p>`:''}</div></div>`}).join(''):empty('لم ترسل طلبات بعد','<a class="btn p s" href="#opps" style="margin-top:10px">تصفح الفرص</a>')}</div></div>`;
}
async function favs(){
 const {data}=await sb.from('alphastar_favs').select('*').order('target_type');const F=data||[];
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>المفضلة</h1></section><div class="list" style="margin-top:20px">${F.length?F.map(f=>`<div class="item"><span class="ico">${IC.heart}</span><div class="main"><h4><a href="${tLink(f)}">${esc(f.title||'')}</a></h4></div><button class="btn o s" data-fav="${f.target_type}|${f.target_id}|${esc(f.title)}">إزالة</button></div>`).join(''):empty('المفضلة فارغة','')}</div></div>`;
}
async function notes(){
 const {data}=await sb.from('alphastar_notifications').select('*').order('created_at',{ascending:false}).limit(100);const N=data||[];
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>الإشعارات</h1></section><div class="list notes" style="margin-top:20px">${N.length?N.map(n=>`<a class="item ${n.read?'':'unread'}" href="${esc(n.link||'#home')}"><span class="ico">${IC.bell}</span><div class="main"><h4 style="font-weight:${n.read?400:600}">${esc(n.body)}</h4><div class="meta">${fmt(n.created_at)}</div></div></a>`).join(''):empty('لا توجد إشعارات','')}</div></div>`;
 if(N.some(n=>!n.read)){await sb.from('alphastar_notifications').update({read:true}).eq('read',false);S.unread=0;chrome('notes')}
}
async function home(){
 const a=S.acct,k=a.kind,me=S.user.id;
 const sp=['investor','guardian','talent'].includes(k)?a.interests_sports:a.sports;
 const pub=t=>sb.from(t).select('*').eq('status','published');
 const [inc,snt,myO,myP,myT]=await Promise.all([
  sb.from('alphastar_interests').select('*').eq('recipient',me).order('created_at',{ascending:false}),
  sb.from('alphastar_interests').select('*').eq('sender',me).order('created_at',{ascending:false}),
  sb.from('alphastar_opps').select('*').eq('owner',me).order('created_at',{ascending:false}),
  sb.from('alphastar_projects').select('*').eq('owner',me).order('created_at',{ascending:false}),
  sb.from('alphastar_talents_public').select('*').eq('owner',me).order('created_at',{ascending:false})]);
 const I=inc.data||[],O=snt.data||[],MO=myO.data||[],MP=myP.data||[],MT=myT.data||[];
 const newIn=I.filter(x=>x.status==='جديد'),acc=[...I,...O].filter(x=>x.status==='مقبول').length;
 const ids=[...new Set(I.slice(0,5).map(i=>i.sender))];const names={};
 if(ids.length){const {data}=await sb.from('alphastar_accounts').select('id,name,kind').in('id',ids);(data||[]).forEach(x=>names[x.id]=x)}
 const sec=(t,more,body,sub)=>`<div class="sh" style="margin:30px 0 14px"><div><h2 style="font-size:21px;margin:0">${t}</h2>${sub?`<p style="margin:4px 0 0">${sub}</p>`:''}</div>${more?`<a class="more" href="${more}">الكل ←</a>`:''}</div>${body}`;
 const cards=(arr,fn,emp)=>arr.length?`<div class="cards">${arr.map(fn).join('')}</div>`:`<div class="box">${emp}</div>`;
 const incList=(emp)=>newIn.length?`<div class="list">${newIn.slice(0,4).map(i=>{const n=names[i.sender]||{};return `<div class="item"><span class="ico">${IC.mail}</span><div class="main"><h4>${esc(n.name||'مستخدم')} <span class="badge">${KIND[n.kind]||''}</span></h4><p style="margin:2px 0">«${esc(i.msg)}»</p><div class="meta"><span>على: <a href="${tLink(i)}" style="color:var(--blue)">${esc(i.target_title)}</a></span></div></div><div class="acts"><button class="btn okb s" data-ist="${i.id}|مقبول">${IC.check} قبول</button><button class="btn badb s" data-ist="${i.id}|غير مناسب">غير مناسب</button></div></div>`}).join('')}</div>`:empty(emp,'');
 const mineRow=(type,x,title,sub)=>`<div class="item"><span class="ico">${IC[type==='opp'?'hand':type==='project'?'rocket':'user']}</span><div class="main"><h4><a href="#${type}-${x.id}" style="color:inherit">${esc(title)}</a></h4><div class="meta"><span class="badge ${CST[x.status][1]}">${CST[x.status][0]}</span><span>${esc(sub)}</span></div></div><a class="btn o s" href="#edit-${type}-${x.id}">تعديل</a></div>`;
 const mineList=(rows,emp,add)=>`<div class="list">${rows.length?rows.join(''):empty(emp,add?`<a class="btn g s" href="${add}" style="margin-top:10px">${IC.plus} إضافة</a>`:'')}</div>`;
 const sentList=()=>O.length?`<div class="list">${O.slice(0,4).map(i=>`<div class="item"><span class="ico gd">${IC.send}</span><div class="main"><h4><a href="${tLink(i)}" style="color:inherit">${esc(i.target_title)}</a></h4><div class="meta"><span class="badge ${IST[i.status]}">${esc(i.status)}</span><span>${fmt(i.created_at)}</span></div></div></div>`).join('')}</div>`:empty('لم ترسل طلبات بعد','');
 const bySport=r=>!(sp&&sp.length)||sp.includes(r.sport);
 const take=async(q,n,f)=>{const {data}=await q;return (data||[]).filter(f||(()=>true)).slice(0,n)};
 let head,stats,body;
 if(k==='guardian'){
  const opps=(await oppsFor((await pub('alphastar_opps').order('published_at',{ascending:false})).data||[])).slice(0,3);
  const {data:fm}=await sb.from('alphastar_fan_members').select('*,club:alphastar_fan_clubs(club)').eq('user_id',me);
  head=['ملفات أبنائك الرياضية وطلبات الرعاة عليها في مكان واحد. أنت من يقرر من يتواصل معهم.',`<a class="btn g" href="#new-talent">${IC.plus} ملف ابن أو ابنة</a>`];
  stats=stat('user','ملفات أبنائي',MT.length)+stat('mail','طلبات رعاة جديدة',newIn.length,1)+stat('check','تواصل مقبول',acc,1)+stat('users','عضوياتي في الروابط',(fm||[]).length);
  body=sec('ملفات أبنائي','#mine',mineList(MT.map(t=>mineRow('talent',t,t.first_name,`${t.sport} · ${t.age_group}${t.is_minor?` · موافقة ولي الأمر: ${t.guardian_consent?'نعم':'لا'} · الصور: ${t.photo_consent?'تظهر للجهات المعتمدة':'مخفية'}`:''}`)),'لم تضف ملفات بعد','#new-talent'),'ملفات القاصرين تظهر بالاسم الأول فقط، والصور مخفية إلا بموافقتك.')
   +sec('طلبات على ملفات أبنائي','#inbox',incList('لا توجد طلبات جديدة'),'بيانات تواصلك لا تظهر إلا بعد قبولك.')
   +sec('رعايات متاحة للمواهب','#opps',cards(opps,oppCard,empty('لا توجد رعايات متاحة الآن','')))
   +sec('الروابط الجماهيرية','#fans',`<div class="list">${(fm||[]).map(m=>`<div class="item"><span class="ico gd">${IC.users}</span><div class="main"><h4>رابطة ${esc(m.club&&m.club.club)}</h4><div class="meta"><span class="badge ${FST[m.status]}">${esc(m.status)}</span></div></div><a class="btn o s" href="#my-fans">طلباتي</a></div>`).join('')||empty('لست عضواً في رابطة بعد',`<a class="btn o s" href="#fans" style="margin-top:10px">تصفح الروابط</a>`)}</div>`);
 }else if(k==='academy'){
  const opps=(await oppsFor((await pub('alphastar_opps').neq('owner',me).order('published_at',{ascending:false})).data||[])).slice(0,3);
  head=['اعرض أكاديميتك ومواهبها، وابحث عن راعٍ رسمي.',`<a class="btn g" href="#new-opp">${IC.plus} فرصة رعاية</a><a class="btn o" href="#new-talent">${IC.plus} موهبة</a>`];
  stats=stat('user','مواهب الأكاديمية',MT.length)+stat('hand','فرص الرعاية',MO.length)+stat('mail','طلبات واردة جديدة',newIn.length,1)+stat('check','تواصل مقبول',acc,1);
  body=`<div class="two" style="margin-top:6px"><div>${sec('طلبات الرعاة والشركات','#inbox',incList('لا توجد طلبات جديدة'))}${sec('فرص الرعاية الخاصة بالأكاديمية','#mine',mineList(MO.map(o=>mineRow('opp',o,o.title,o.kind)),'لم تنشر فرصة رعاية بعد','#new-opp'))}</div>
   <div>${sec('مواهب الأكاديمية','#mine',mineList(MT.map(t=>mineRow('talent',t,t.first_name+(t.last_name?' '+t.last_name:''),`${t.sport} · ${t.position||''}`)),'لم تضف مواهب بعد','#new-talent'),'للبالغين فقط. ملفات القاصرين ينشئها ولي الأمر.')}${sec('طلباتك المرسلة','#sent',sentList())}</div></div>`
   +sec('رعايات تبحث عن أكاديميات ومواهب','#opps',cards(opps,oppCard,empty('لا توجد فرص مناسبة الآن','')));
 }else if(k==='company'){
  const [tal,acs]=await Promise.all([take(pub('alphastar_talents_public').order('created_at',{ascending:false}),3,bySport),take(sb.from('alphastar_accounts').select('*').eq('status','active').eq('kind','academy').order('name'),3)]);
  const seek=(await oppsFor((await pub('alphastar_opps').neq('owner',me).order('published_at',{ascending:false})).data||[])).slice(0,3);
  head=['انشر فرص رعايتك، واكتشف المواهب والأكاديميات التي تستحق دعمك.',`<a class="btn g" href="#new-opp">${IC.plus} فرصة رعاية</a><a class="btn o" href="#talents">${IC.search} المواهب</a>`];
  stats=stat('hand','فرص رعايتي',MO.length)+stat('mail','متقدمون جدد',newIn.length,1)+stat('send','طلبات أرسلتها',O.length)+stat('check','تواصل مقبول',acc,1);
  body=`<div class="two" style="margin-top:6px"><div>${sec('المتقدمون على فرصك','#inbox',incList('لا يوجد متقدمون جدد'))}</div><div>${sec('فرص رعايتي','#mine',mineList(MO.map(o=>mineRow('opp',o,o.title,`${o.kind} · ${o.region}`)),'لم تنشر فرصة رعاية بعد','#new-opp'))}</div></div>`
   +sec('جهات تبحث عن راعٍ','#opps',cards(seek,oppCard,empty('لا توجد طلبات رعاية الآن','')),'أكاديميات ومشاريع نشرت فرصة رعاية أو شراكة.')
   +sec('مواهب قد ترعاها','#talents',cards(tal,talCard,empty('لا توجد مواهب مطابقة','')),sp&&sp.length?'حسب الرياضات التي تهمك.':'')
   +sec('أكاديميات رياضية','#academies',cards(acs,acctCard,empty('لا توجد أكاديميات بعد','')));
 }else if(k==='project_owner'){
  const cos=await take(sb.from('alphastar_accounts').select('*').eq('status','active').eq('kind','company').order('name'),3);
  head=['عرّف بمشروعك أو منشأتك الرياضية، واستقبل طلبات المستثمرين والشركاء.',`<a class="btn g" href="#new-project">${IC.plus} مشروع</a><a class="btn o" href="#new-opp">${IC.plus} فرصة شراكة</a>`];
  stats=stat('rocket','مشاريعي',MP.length)+stat('hand','فرص الشراكة',MO.length)+stat('mail','طلبات تعاون جديدة',newIn.length,1)+stat('check','تواصل مقبول',acc,1);
  body=`<div class="two" style="margin-top:6px"><div>${sec('مشاريعي','#mine',mineList(MP.map(p=>mineRow('project',p,p.title,`${p.stage} · ${p.collab}`)),'لم تضف مشروعاً بعد','#new-project'))}${sec('فرص الشراكة','#mine',mineList(MO.map(o=>mineRow('opp',o,o.title,o.kind)),'لم تنشر فرصة شراكة بعد','#new-opp'))}</div><div>${sec('طلبات التعاون الواردة','#inbox',incList('لا توجد طلبات جديدة'))}</div></div>`
   +sec('شركات ورعاة في المنصة','#companies',cards(cos,acctCard,empty('لا توجد شركات بعد','')));
 }else if(k==='investor'){
  const [prj,opps,fv]=await Promise.all([take(pub('alphastar_projects').order('published_at',{ascending:false}),3,bySport),oppsFor((await pub('alphastar_opps').order('published_at',{ascending:false})).data||[]).then(r=>r.filter(bySport).slice(0,3)),sb.from('alphastar_favs').select('id')]);
  head=['تابع المشاريع والفرص الرياضية، وتواصل مع أصحابها مباشرة بعد قبولهم.',`<a class="btn g" href="#projects">${IC.search} المشاريع</a><a class="btn o" href="#opps">${IC.search} الفرص</a>`];
  stats=stat('send','طلبات أرسلتها',O.length)+stat('clock','بانتظار الرد',O.filter(x=>x.status==='جديد').length,1)+stat('check','تواصل مقبول',acc,1)+stat('heart','المفضلة',(fv.data||[]).length);
  body=sec('مشاريع تبحث عن شريك','#projects',cards(prj,projCard,empty('لا توجد مشاريع مطابقة','')),sp&&sp.length?'حسب الرياضات التي تهمك.':'')
   +`<div class="two"><div>${sec('فرص رعاية وشراكة','#opps',`<div class="list">${opps.map(o=>`<div class="item"><span class="ico gd">${IC.hand}</span><div class="main"><h4><a href="#opp-${o.id}" style="color:inherit">${esc(o.title)}</a></h4><div class="meta"><span class="badge">${esc(o.kind)}</span><span>${esc(o.sport)} · ${esc(o.region)}</span></div></div></div>`).join('')||empty('لا توجد فرص','')}</div>`)}</div><div>${sec('طلباتي الأخيرة','#sent',sentList())}</div></div>`;
 }else{
  const opps=(await oppsFor((await pub('alphastar_opps').order('published_at',{ascending:false})).data||[])).slice(0,3);
  head=['ملفك الرياضي يظهر للرعاة والأكاديميات المعتمدة.',MT.length?`<a class="btn o" href="#talent-${MT[0].id}">${IC.user} ملفي الرياضي</a>`:`<a class="btn g" href="#new-talent">${IC.plus} أنشئ ملفك</a>`];
  stats=stat('mail','طلبات جديدة',newIn.length,1)+stat('check','تواصل مقبول',acc,1)+stat('send','طلبات أرسلتها',O.length)+stat('hand','رعايات للمواهب',opps.length);
  body=`<div class="two" style="margin-top:6px"><div>${sec('طلبات على ملفك','#inbox',incList('لا توجد طلبات جديدة'))}</div><div>${sec('ملفي','#mine',mineList(MT.map(t=>mineRow('talent',t,t.first_name,t.sport)),'لم تنشئ ملفك بعد','#new-talent'))}</div></div>`+sec('رعايات متاحة للمواهب','#opps',cards(opps,oppCard,empty('لا توجد رعايات الآن','')));
 }
 app.innerHTML=`<div class="wrap dash"><div class="welcome"><span class="av investor">${esc(myName()[0]||'')}</span><div><h1>أهلاً ${esc(myName())}</h1><p>${KIND[k]} · ${esc(a.city)} — ${head[0]}</p></div><div class="acts">${head[1]}</div></div>
 <div class="stats">${stats}</div>
 ${!a.about&&!(sp||[]).length?`<div class="note" style="margin-top:16px">أكمل <a href="#profile" style="color:var(--blue)">ملفك</a> (النبذة والرياضات) ليظهر لك محتوى أنسب.</div>`:''}${body}</div>`;
 fillImgs();
}

/* ===== الإدارة ===== */
let CNT=0;
const alay=(k,h)=>{app.innerHTML=`<div class="wrap alay"><aside class="aside"><div class="ttl">إدارة ألفا ستار الرياضية</div>${[['home','نظرة عامة','grid',0],['review','المراجعة','clock',CNT],['users','الحسابات','users',0],['fans','الروابط الجماهيرية','users',0],['reports','البلاغات','flag',0],['audit','سجل الأنشطة','list',0],['taxonomy','التصنيفات','tag',0],['opps','عرض المنصة','search',0]].map(([h,l,i,n])=>`<a href="#${h}" class="${k===h?'on':''}">${IC[i]}${l}${n?`<span class="cnt">${n}</span>`:''}</a>`).join('')}</aside><div>${h}</div></div>`};
async function pendings(){const [a,o,p,t]=await Promise.all([sb.from('alphastar_accounts').select('*').eq('status','pending').order('created_at'),sb.from('alphastar_opps').select('*').eq('status','pending').order('created_at'),sb.from('alphastar_projects').select('*').eq('status','pending').order('created_at'),sb.from('alphastar_talents_public').select('*').eq('status','pending').order('created_at')]);const R={a:a.data||[],o:o.data||[],p:p.data||[],t:t.data||[]};CNT=R.a.length+R.o.length+R.p.length+R.t.length;return R}
async function adminHome(){
 await pendings();
 const [a,o,p,t,i,r]=await Promise.all([sb.from('alphastar_accounts').select('kind,status'),sb.from('alphastar_opps').select('status'),sb.from('alphastar_projects').select('status'),sb.from('alphastar_talents_public').select('status,is_minor'),sb.from('alphastar_interests').select('status'),sb.from('alphastar_reports').select('id',{count:'exact',head:true}).eq('status','open')]);
 const A=a.data||[],pub=x=>(x.data||[]).filter(y=>y.status==='published').length;
 alay('home',`<div class="welcome" style="padding-top:0"><span class="av admin">${IC.shield.replace('<svg','<svg width="28" height="28"')}</span><div><h1>لوحة الإدارة</h1><p>ما يحتاج قرارك اليوم.</p></div></div>
 <div class="stats">${stat('clock','بانتظار المراجعة',CNT,1)}${stat('users','إجمالي الحسابات',A.length)}${stat('flag','بلاغات مفتوحة',r.count||0,1)}${stat('mail','طلبات التواصل',(i.data||[]).length)}</div>
 <div class="two"><div class="box"><h3>الحسابات حسب النوع</h3><table><thead><tr><th>النوع</th><th>معتمد</th><th>بانتظار</th><th>موقوف</th></tr></thead><tbody>${Object.keys(KIND).map(k=>`<tr><td>${KIND[k]}</td><td>${A.filter(x=>x.kind===k&&x.status==='active').length}</td><td>${A.filter(x=>x.kind===k&&x.status==='pending').length}</td><td>${A.filter(x=>x.kind===k&&x.status==='suspended').length}</td></tr>`).join('')}</tbody></table></div>
 <div class="box"><h3>المحتوى المنشور</h3><dl class="kv" style="margin:0"><dt>الفرص</dt><dd>${pub(o)}</dd><dt>المشاريع</dt><dd>${pub(p)}</dd><dt>المواهب</dt><dd>${pub(t)} (منها قاصرون: ${(t.data||[]).filter(x=>x.status==='published'&&x.is_minor).length})</dd><dt>طلبات مقبولة</dt><dd>${(i.data||[]).filter(x=>x.status==='مقبول').length}</dd></dl>${CNT?'<a class="btn p" href="#review" style="width:100%;margin-top:16px">ابدأ المراجعة</a>':''}</div></div>`);
}
const WARN='<div class="note" style="margin-bottom:14px"><b style="color:var(--ink)">قائمة التحقق قبل الاعتماد:</b> لا عوائد مضمونة · لا بيع حصص أو أسهم · لا جمع أموال · لا بيانات شخصية لقاصر (اسم العائلة، المدرسة، رقم تواصل) · الترخيص منطقي للجهة.</div>';
async function review(){
 const R=await pendings();
 const it=(type,x,title,sub,body)=>`<div class="item"><span class="ico gd">${IC.clock}</span><div class="main"><h4>${type==='acct'?`<a href="#acct-${x.id}">${esc(title)}</a>`:`<a href="#${type==='opp'?'opp':type==='project'?'project':'talent'}-${x.id}">${esc(title)}</a>`}</h4><p style="white-space:pre-line">${esc(body||'')}</p><div class="meta">${sub}<span>${fmt(x.created_at)}</span></div></div><div class="acts"><button class="btn okb s" data-ok="${type}|${x.id}">${IC.check} ${type==='acct'?'اعتماد':'نشر'}</button><button class="btn badb s" data-no="${type}|${x.id}">رفض</button></div></div>`;
 alay('review',`<section class="phead" style="padding-top:0"><h1>المراجعة</h1><p>لا يُنشر شيء ولا يعمل حساب إلا بعد اعتمادك.</p></section>${WARN}
 <h2 style="font-size:20px">الحسابات (${R.a.length})</h2><div class="list">${R.a.length?R.a.map(x=>it('acct',x,x.name,`<span class="badge gd">${KIND[x.kind]}</span><span>${esc(x.city)}${x.license_no?' · ترخيص: '+esc(x.license_no):''}</span>`,x.about)).join(''):empty('لا شيء','')}</div>
 <h2 style="font-size:20px;margin-top:24px">ملفات المواهب (${R.t.length})</h2><div class="list">${R.t.length?R.t.map(x=>it('talent',x,x.first_name+(x.last_name?' '+x.last_name:''),`${x.is_minor?'<span class="badge minor">قاصر · موافقة ولي الأمر: '+(x.guardian_consent?'نعم':'لا')+' · الصور: '+(x.photo_consent?'نعم':'لا')+'</span>':'<span class="badge">بالغ</span>'}<span>${esc(x.sport)} · ${esc(x.age_group)}</span>`,x.achievements)).join(''):empty('لا شيء','')}</div>
 <h2 style="font-size:20px;margin-top:24px">الفرص (${R.o.length})</h2><div class="list">${R.o.length?R.o.map(x=>it('opp',x,x.title,`<span class="badge gd">${esc(x.kind)}</span><span>${esc(x.sport)} · ${esc(x.region)}</span>`,x.description)).join(''):empty('لا شيء','')}</div>
 <h2 style="font-size:20px;margin-top:24px">المشاريع (${R.p.length})</h2><div class="list">${R.p.length?R.p.map(x=>it('project',x,x.title,`<span class="badge gd">${esc(x.stage)}</span><span>${esc(x.sport)} · ${esc(x.city)}</span>`,x.description)).join(''):empty('لا شيء','')}</div>`);
}
async function users(){
 await pendings();const {data}=await sb.from('alphastar_accounts').select('*').order('created_at',{ascending:false});const A=data||[];
 alay('users',`<section class="phead" style="padding-top:0"><h1>الحسابات</h1></section><div class="fbar"><select id="uk"><option value="">كل الأنواع</option>${Object.keys(KIND).map(k=>`<option value="${k}">${KIND[k]}</option>`).join('')}</select><select id="us"><option value="">كل الحالات</option>${Object.keys(AST).map(k=>`<option value="${k}">${AST[k][0]}</option>`).join('')}</select></div><div class="list" id="ul"></div>`);
 const run=()=>{const k=$('#uk').value,s=$('#us').value;const r=A.filter(a=>(!k||a.kind===k)&&(!s||a.status===s));$('#ul').innerHTML=r.length?r.map(a=>`<div class="item"><span class="ico">${IC[KIND_I[a.kind]]}</span><div class="main"><h4><a href="#acct-${a.id}">${esc(a.name)}</a> <span class="badge">${KIND[a.kind]}</span></h4><div class="meta"><span class="badge ${AST[a.status][1]}">${AST[a.status][0]}</span><span>${esc(a.city)} · ${fmt(a.created_at)}</span></div></div><div class="acts">${a.status!=='active'?`<button class="btn okb s" data-aset="${a.id}|active">اعتماد</button>`:`<button class="btn badb s" data-aset="${a.id}|suspended">إيقاف</button>`}</div></div>`).join(''):empty('لا نتائج','')};
 $('#uk').onchange=run;$('#us').onchange=run;run();
}
async function reports(){
 await pendings();const {data}=await sb.from('alphastar_reports').select('*').order('created_at',{ascending:false});const R=data||[];
 alay('reports',`<section class="phead" style="padding-top:0"><h1>البلاغات</h1></section><div class="list" style="margin-top:16px">${R.length?R.map(r=>`<div class="item"><span class="ico gd">${IC.flag}</span><div class="main"><h4><a href="${tLink(r)}">${esc(r.target_type)} #${esc(r.target_id)}</a></h4><p>${esc(r.reason)}</p><div class="meta"><span class="badge ${r.status==='open'?'gd':''}">${r.status==='open'?'مفتوح':'مغلق'}</span><span>${fmt(r.created_at)}</span></div></div>${r.status==='open'?`<div class="acts">${r.target_type!=='account'?`<button class="btn badb s" data-rhide="${r.id}|${r.target_type}|${r.target_id}">إيقاف المحتوى</button>`:`<button class="btn badb s" data-rhide="${r.id}|account|${r.target_id}">إيقاف الحساب</button>`}<button class="btn o s" data-rclose="${r.id}">إغلاق البلاغ</button></div>`:''}</div>`).join(''):empty('لا توجد بلاغات','')}</div>`);
}
async function audit(){
 await pendings();const {data}=await sb.from('alphastar_audit').select('*').order('created_at',{ascending:false}).limit(300);const L=data||[];
 alay('audit',`<section class="phead" style="padding-top:0"><h1>سجل الأنشطة</h1><p>كل قرار اعتماد أو رفض أو إيقاف أو سحب موافقة.</p></section><div class="box" style="margin-top:16px;overflow-x:auto"><table><thead><tr><th>التاريخ</th><th>الإجراء</th><th>العنصر</th><th>ملاحظة</th></tr></thead><tbody>${L.map(l=>`<tr><td>${fmt(l.created_at)}</td><td>${esc(l.action)}</td><td>${esc(l.entity)} #${esc(l.entity_id)}</td><td>${esc(l.detail||'')}</td></tr>`).join('')}</tbody></table>${L.length?'':empty('لا أنشطة بعد','')}<button class="btn o s" id="csv" style="margin-top:14px">تصدير CSV</button></div>`);
 $('#csv').onclick=()=>{const c='﻿التاريخ,الإجراء,العنصر,المعرف,ملاحظة\n'+L.map(l=>[l.created_at,l.action,l.entity,l.entity_id,(l.detail||'').replace(/[\n,"]/g,' ')].join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([c],{type:'text/csv'}));a.download='alphastar-audit.csv';a.click()};
}
async function taxonomy(){
 await pendings();const {data}=await sb.from('alphastar_taxonomy').select('*').order('sort');const T=data||[];const N={sport:'الرياضات',region:'المناطق',opp_kind:'أنواع الفرص'};
 alay('taxonomy',`<section class="phead" style="padding-top:0"><h1>التصنيفات</h1></section>${Object.keys(N).map(k=>`<div class="box"><h3>${N[k]}</h3><div style="display:flex;gap:8px;flex-wrap:wrap">${T.filter(t=>t.kind===k).map(t=>`<span class="badge bl">${esc(t.name)} <button data-txdel="${t.id}" style="border:0;background:none;cursor:pointer;color:var(--bad)" aria-label="حذف">×</button></span>`).join('')}</div><form data-txadd="${k}" style="display:flex;gap:8px;margin-top:12px"><input required maxlength="60" placeholder="إضافة..."><button class="btn p s">إضافة</button></form></div>`).join('')}`);
 document.querySelectorAll('[data-txadd]').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const {error}=await sb.from('alphastar_taxonomy').insert({kind:f.dataset.txadd,name:f.querySelector('input').value.trim(),sort:99});if(error)return toast(msgOf(error));await loadTx();route()});
}

/* ===== قانوني ===== */
const LEGAL={
 terms:['الشروط والأحكام',`<p>هذه مسودة أولية تُراجع نظامياً قبل الإطلاق العام. تُدار منصة ألفا ستار الرياضية مؤقتاً من إتقان لخدمات الأعمال.</p>
 <h2>طبيعة المنصة</h2><p>ألفا ستار الرياضية منصة معلومات واكتشاف وربط بين المهتمين بالقطاع الرياضي. لا تستلم المنصة أي أموال، ولا تنشئ محافظ أو حسابات استثمارية، ولا تعرض أو تبيع حصصاً أو أسهماً، ولا ترتب اكتتابات، ولا تدير أموال الغير، ولا تبرم صفقات نيابة عن أحد، ولا تقدم توصيات استثمارية، ولا تشغّل أكاديميات أو تقدم خدمات رياضية.</p>
 <h2>المحتوى</h2><p>كل محتوى يُراجع قبل نشره، وللمنصة رفض أو إيقاف أي محتوى أو حساب مخالف. يُمنع نشر عبارات العوائد المضمونة أو دعوات الاستثمار أو بيع الحصص، أو أي معلومات غير صحيحة.</p>
 <h2>المسؤولية</h2><p>المعلومات يقدمها أصحابها، والمنصة لا تضمن صحتها أو نتائج أي تعاون. أي اتفاق بين الأطراف يتم خارج المنصة وعلى مسؤوليتهم، ويُنصح بالاستعانة بالمختصين.</p>
 <h2>الحسابات</h2><p>التسجيل لمن عمره 18 سنة فأكثر. ملفات القاصرين ينشئها ولي الأمر فقط وفق <a href="#minors">سياسة حماية القاصرين</a>.</p>`],
 privacy:['سياسة الخصوصية',`<p>مسودة أولية تُراجع وفق نظام حماية البيانات الشخصية في المملكة قبل الإطلاق العام.</p>
 <h2>ما نجمعه</h2><p>الاسم، والبريد، والجوال، والمنطقة، وبيانات الملف الرياضي أو بيانات الجهة، والصور والمقاطع التي ترفعها، وطلبات التواصل.</p>
 <h2>ما يظهر للآخرين</h2><p>ملفات الجهات (الأكاديميات والشركات وأصحاب المشاريع) وملفات المواهب المنشورة تظهر بعد المراجعة. بيانات التواصل لا تظهر لأحد إلا بعد أن تقبل طلب تواصل منه. ملفات المستثمرين الأفراد وأولياء الأمور لا تظهر للعامة.</p>
 <h2>الاحتفاظ والحذف</h2><p>تستطيع حذف حسابك وكل بياناتك من صفحة «ملفي» في أي وقت. نحتفظ بسجل إداري مختصر للقرارات دون بياناتك الشخصية.</p>
 <h2>التواصل</h2><p>info@itqanbs.sa</p>`],
 minors:['سياسة حماية القاصرين',`<ul><li>القاصر (أقل من 18 سنة) لا يملك حساباً، وملفه ينشئه ولي أمره فقط.</li><li>لا يُنشر الملف إلا بموافقة صريحة من ولي الأمر، ويستطيع سحبها في أي وقت فيختفي الملف فوراً.</li><li>يظهر الاسم الأول فقط، والفئة العمرية بدل تاريخ الميلاد، والمدينة بدل العنوان.</li><li>الصور والمقاطع لا تظهر للزوار، وتظهر للجهات المعتمدة فقط وبموافقة منفصلة من ولي الأمر.</li><li>لا تواصل مباشر مع القاصر: كل الطلبات تصل ولي الأمر، وبيانات التواصل التي تظهر عند القبول هي بياناته.</li><li>كل ملف يُراجع يدوياً قبل النشر، ويمكن الإبلاغ عن أي محتوى.</li></ul>`]
};
function legal(k){const [t,h]=LEGAL[k];app.innerHTML=`<div class="wrap legal"><section class="phead"><h1>${t}</h1></section><div class="box" style="margin-top:16px">${h}</div></div>`}

/* ===== التنقل ===== */
// ===== الروابط الجماهيرية =====
const FSERV=[['تصميم بانر','تصميم بانر أو تيفو للرابطة بهوية النادي المعتمدة.'],['طباعة بانر أو لافتات','طباعة البانرات واللافتات والأعلام وتسليمها قبل المباراة.'],['تنظيم تجمع جماهيري','تنظيم تجمعات الرابطة قبل المباريات أو في المناسبات.'],['ترتيب حضور مباراة','تنسيق حضور جماعي للمباراة: التجمع والنقل والتنظيم، والتذاكر من القنوات الرسمية فقط.'],['تيشيرتات وملابس الرابطة','توزيع أو بيع تيشيرتات الرابطة، بتصاميم معتمدة من النادي.'],['خدمة أخرى','أي خدمة أخرى تحتاجها رابطتك.']];
const FST={'جديد':'','تم التواصل':'bl','عرض سعر مرسل':'gd','منفّذ':'ok','ملغي':'','مقبول':'ok','مرفوض':'','قيد الاتفاق':'gd','معتمدة':'ok','موقوفة':''};
async function fansPage(){
 const [{data:C},{data:N}]=await Promise.all([sb.from('alphastar_fan_clubs').select('*').eq('status','معتمدة').order('club'),sb.from('alphastar_fan_counts').select('*')]);
 const cnt={};(N||[]).forEach(x=>cnt[x.club_id]=x.n);
 let mine={};if(S.user){const {data}=await sb.from('alphastar_fan_members').select('club_id,status').eq('user_id',S.user.id);(data||[]).forEach(m=>mine[m.club_id]=m.status)}
 app.innerHTML=`<section class="phead"><div class="wrap"><h1>الروابط الجماهيرية</h1><p>روابط مشجعين منظّمة بالاتفاق مع الأندية، وخدمات تجهيز الروابط من التصميم والطباعة إلى تنظيم الحضور.</p></div></section>
 <div class="wrap"><div class="sh"><h2 style="font-size:22px">الروابط المعتمدة</h2></div>
 <div class="cards">${(C||[]).length?C.map(c=>`<article class="card"><div class="ctop"><span class="ico gd">${IC.users}</span><div><div class="ctype">${esc(c.sport)}</div><div class="ccity">${esc(c.city||'كل المملكة')}</div></div></div><h4>رابطة جماهير ${esc(c.club)}</h4><p>${esc(c.about||'رابطة منظمة بالاتفاق مع النادي.')}</p><div class="cfoot"><span class="badge">${cnt[c.id]||0} عضو</span>${mine[c.id]?`<span class="badge ${FST[mine[c.id]]}">${mine[c.id]==='جديد'?'طلبك قيد المراجعة':mine[c.id]==='مقبول'?'أنت عضو':'لم يُقبل طلبك'}</span>`:`<button class="btn g s" data-fjoin="${c.id}|${esc(c.club)}">انضم للرابطة</button>`}</div></article>`).join(''):`<div style="grid-column:1/-1">${empty('لا توجد روابط معتمدة بعد','نعمل مع الأندية على تكوين أول الروابط. تابعنا قريباً.')}</div>`}</div>
 <div class="sh" style="margin-top:34px"><h2 style="font-size:22px">خدمات الروابط</h2></div>
 <div class="cards">${FSERV.map(([t,d])=>`<article class="card"><div class="ctop"><span class="ico">${IC.star}</span><div><div class="ctype">خدمة</div></div></div><h4>${esc(t)}</h4><p>${esc(d)}</p><div class="cfoot"><button class="btn o s" data-freq="${esc(t)}">اطلب الخدمة</button></div></article>`).join('')}</div>
 <p style="color:var(--mut);font-size:13.5px;margin-top:18px">تُنفَّذ التصاميم والمنتجات التي تحمل اسم النادي أو شعاره بموافقة النادي فقط. ولا نبيع تذاكر المباريات؛ التذاكر من القنوات الرسمية.</p>
 ${S.user?'<p style="margin-top:8px"><a href="#my-fans">طلباتي في الروابط ←</a></p>':''}</div>`;
 document.querySelectorAll('[data-fjoin]').forEach(b=>b.onclick=()=>{if(!S.user)return location.hash='login';const [id,club]=b.dataset.fjoin.split('|');
  modal(`<h3>الانضمام لرابطة جماهير ${esc(club)}</h3><form id="fjF"><label class="l" for="fjn">الاسم</label><input id="fjn" required maxlength="80" value="${esc(myName())}"><label class="l" for="fjp">الجوال</label><input id="fjp" required dir="ltr" maxlength="20" placeholder="05xxxxxxxx"><label class="l" for="fjc">المدينة</label><input id="fjc" maxlength="40"><label class="check"><input type="checkbox" id="fja" required> أقر بأن عمري 18 سنة أو أكثر، وأوافق على مشاركة اسمي وجوالي مع إدارة الرابطة والنادي.</label><div class="wnav"><button class="btn o" type="button" data-close>إلغاء</button><button class="btn g">إرسال الطلب</button></div></form>`);
  setTimeout(()=>{$('#fjF').onsubmit=async e=>{e.preventDefault();const {error}=await sb.from('alphastar_fan_members').insert({club_id:+id,name:$('#fjn').value.trim(),phone:$('#fjp').value.trim(),city:$('#fjc').value.trim()||null,age_ok:$('#fja').checked});if(error)return toast(msgOf(error));closeModal();toast('وصل طلب انضمامك، وسنراجعه قريباً');fansPage()}},30)});
 document.querySelectorAll('[data-freq]').forEach(b=>b.onclick=()=>{if(!S.user)return location.hash='login';
  modal(`<h3>طلب خدمة: ${esc(b.dataset.freq)}</h3><form id="frF"><label class="l" for="frc">الرابطة (إن وجدت)</label><select id="frc"><option value="">بدون رابطة محددة</option>${(C||[]).map(c=>`<option value="${c.id}">رابطة ${esc(c.club)}</option>`).join('')}</select><label class="l" for="frd">التفاصيل</label><textarea id="frd" required minlength="10" maxlength="1500" placeholder="ماذا تحتاج؟ المقاسات أو الكمية أو المباراة والمدينة..."></textarea><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div><label class="l" for="frq">الكمية</label><input id="frq" type="number" min="1"></div><div><label class="l" for="frt">التاريخ المطلوب</label><input id="frt" type="date"></div></div><label class="l" for="frn">الاسم</label><input id="frn" required value="${esc(myName())}"><label class="l" for="frp">الجوال</label><input id="frp" required dir="ltr" placeholder="05xxxxxxxx"><div class="wnav"><button class="btn o" type="button" data-close>إلغاء</button><button class="btn g">إرسال الطلب</button></div></form>`);
  setTimeout(()=>{$('#frF').onsubmit=async e=>{e.preventDefault();const {error}=await sb.from('alphastar_fan_requests').insert({service:b.dataset.freq,club_id:+$('#frc').value||null,details:$('#frd').value.trim(),qty:+$('#frq').value||null,event_date:$('#frt').value||null,name:$('#frn').value.trim(),phone:$('#frp').value.trim()});if(error)return toast(msgOf(error));closeModal();toast('وصل طلبك، وسيتواصل معك فريقنا بعرض السعر')}},30)});
}
async function myFans(){
 const [{data:M},{data:R}]=await Promise.all([sb.from('alphastar_fan_members').select('*,club:alphastar_fan_clubs(club)').eq('user_id',S.user.id),sb.from('alphastar_fan_requests').select('*').eq('user_id',S.user.id).order('created_at',{ascending:false})]);
 app.innerHTML=`<section class="phead"><div class="wrap"><h1>طلباتي في الروابط</h1><p><a href="#fans">← الروابط الجماهيرية</a></p></div></section><div class="wrap">
 <div class="box"><h3>عضوياتي</h3><div class="list">${(M||[]).map(m=>`<div class="item"><div class="main"><h4>رابطة ${esc(m.club&&m.club.club)}</h4><div class="meta"><span class="badge ${FST[m.status]}">${esc(m.status)}</span><span>${fmt(m.created_at)}</span></div></div></div>`).join('')||empty('لا توجد عضويات','')}</div></div>
 <div class="box"><h3>طلبات الخدمات</h3><div class="list">${(R||[]).map(r=>`<div class="item"><div class="main"><h4>${esc(r.service)}</h4><p>${esc(r.details)}</p>${r.quote?`<p><b>عرض السعر:</b> ${esc(r.quote)}</p>`:''}<div class="meta"><span class="badge ${FST[r.status]}">${esc(r.status)}</span><span>${fmt(r.created_at)}</span></div></div></div>`).join('')||empty('لا توجد طلبات','')}</div></div></div>`;
}
async function adminFans(){
 await pendings();
 const [{data:C},{data:M},{data:R}]=await Promise.all([sb.from('alphastar_fan_clubs').select('*').order('created_at',{ascending:false}),sb.from('alphastar_fan_members').select('*,club:alphastar_fan_clubs(club)').order('created_at',{ascending:false}),sb.from('alphastar_fan_requests').select('*,club:alphastar_fan_clubs(club)').order('created_at',{ascending:false})]);
 const sel=(a,v,attr)=>`<select ${attr} style="width:auto">${opts(a,v)}</select>`;
 alay('fans',`<section class="phead" style="padding-top:0"><h1>الروابط الجماهيرية</h1><p>الروابط تظهر للجمهور بعد تغيير حالتها إلى «معتمدة»، أي بعد الاتفاق مع النادي.</p></section>
 <div class="box"><div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0">الروابط (${(C||[]).length})</h3><button class="btn g s" id="fcAdd">+ رابطة جديدة</button></div>
 <div style="overflow-x:auto;margin-top:12px"><table><thead><tr><th>النادي</th><th>الرياضة</th><th>المدينة</th><th>الحالة</th></tr></thead><tbody>${(C||[]).map(c=>`<tr><td>${esc(c.club)}</td><td>${esc(c.sport)}</td><td>${esc(c.city||'—')}</td><td>${sel(['قيد الاتفاق','معتمدة','موقوفة'],c.status,`data-fcs="${c.id}"`)}</td></tr>`).join('')}</tbody></table>${(C||[]).length?'':empty('لا توجد روابط','أضف أول رابطة بعد الاتفاق المبدئي مع النادي.')}</div></div>
 <div class="box"><h3>طلبات العضوية (${(M||[]).length})</h3><div style="overflow-x:auto"><table><thead><tr><th>الاسم</th><th>الجوال</th><th>المدينة</th><th>الرابطة</th><th>الحالة</th></tr></thead><tbody>${(M||[]).map(m=>`<tr><td>${esc(m.name)}</td><td dir="ltr"><a href="https://wa.me/${esc(String(m.phone).replace(/\D/g,'').replace(/^0/,'966'))}" target="_blank">${esc(m.phone)}</a></td><td>${esc(m.city||'—')}</td><td>${esc(m.club&&m.club.club)}</td><td>${sel(['جديد','مقبول','مرفوض'],m.status,`data-fms="${m.id}"`)}</td></tr>`).join('')}</tbody></table>${(M||[]).length?'':empty('لا توجد طلبات','')}</div></div>
 <div class="box"><h3>طلبات الخدمات (${(R||[]).length})</h3><div class="list">${(R||[]).map(r=>`<div class="item"><div class="main"><h4>${esc(r.service)}${r.club?' — رابطة '+esc(r.club.club):''}</h4><p>${esc(r.details)}</p><div class="meta"><span>${esc(r.name)}</span><a dir="ltr" href="https://wa.me/${esc(String(r.phone).replace(/\D/g,'').replace(/^0/,'966'))}" target="_blank">${esc(r.phone)}</a>${r.qty?`<span>الكمية: ${r.qty}</span>`:''}${r.event_date?`<span>التاريخ: ${esc(r.event_date)}</span>`:''}<span>${fmt(r.created_at)}</span></div>${r.quote?`<p><b>العرض:</b> ${esc(r.quote)}</p>`:''}</div><div class="acts">${sel(['جديد','تم التواصل','عرض سعر مرسل','منفّذ','ملغي'],r.status,`data-frs="${r.id}"`)}<button class="btn o s" data-frq="${r.id}">عرض السعر</button></div></div>`).join('')||empty('لا توجد طلبات','')}</div></div>`);
 const up=async(t,id,row)=>{const {error}=await sb.from(t).update(row).eq('id',id);if(error)return toast(msgOf(error));toast('حُفظ');adminFans()};
 document.querySelectorAll('[data-fcs]').forEach(s=>s.onchange=()=>up('alphastar_fan_clubs',s.dataset.fcs,{status:s.value}));
 document.querySelectorAll('[data-fms]').forEach(s=>s.onchange=()=>up('alphastar_fan_members',s.dataset.fms,{status:s.value}));
 document.querySelectorAll('[data-frs]').forEach(s=>s.onchange=()=>up('alphastar_fan_requests',s.dataset.frs,{status:s.value}));
 document.querySelectorAll('[data-frq]').forEach(b=>b.onclick=()=>{const r=(R||[]).find(x=>x.id==b.dataset.frq);modal(`<h3>عرض السعر</h3><form id="qF"><textarea id="qT" required maxlength="1000" placeholder="السعر والمدة وما يشمله العرض">${esc(r.quote||'')}</textarea><div class="wnav"><button class="btn o" type="button" data-close>إلغاء</button><button class="btn g">حفظ وإرسال</button></div></form>`);setTimeout(()=>{$('#qF').onsubmit=async e=>{e.preventDefault();closeModal();await up('alphastar_fan_requests',r.id,{quote:$('#qT').value.trim(),status:'عرض سعر مرسل'})}},30)});
 $('#fcAdd').onclick=()=>{modal(`<h3>رابطة جديدة</h3><form id="caF"><label class="l" for="cac">اسم النادي</label><input id="cac" required maxlength="80"><label class="l" for="cas">الرياضة</label><input id="cas" value="كرة القدم" required><label class="l" for="cay">المدينة</label><input id="cay"><label class="l" for="caa">نبذة تظهر للجمهور</label><textarea id="caa" maxlength="500"></textarea><p style="color:var(--mut);font-size:13px">تُحفظ بحالة «قيد الاتفاق» ولا تظهر للجمهور حتى تعتمدها.</p><div class="wnav"><button class="btn o" type="button" data-close>إلغاء</button><button class="btn g">حفظ</button></div></form>`);
  setTimeout(()=>{$('#caF').onsubmit=async e=>{e.preventDefault();const {error}=await sb.from('alphastar_fan_clubs').insert({club:$('#cac').value.trim(),sport:$('#cas').value.trim(),city:$('#cay').value.trim()||null,about:$('#caa').value.trim()||null});if(error)return toast(msgOf(error));closeModal();toast('أُضيفت الرابطة');adminFans()}},30)};
}
const NAV={
 guest:[['home','الرئيسية','home'],['talents','المواهب','user'],['academies','الأكاديميات','school'],['projects','الفرص والمشاريع','rocket'],['opps','الرعايات','hand'],['fans','الروابط الجماهيرية','users'],['about','عن ألفا ستار','star'],['login','الدخول','login']],
 new:[['home','نوع الحساب','user'],['opps','الرعايات','hand']],
 pending:[['home','حالة الحساب','clock'],['profile','ملفي','user'],['opps','الرعايات','hand']],
 company:[['home','لوحتي','home'],['opps','تبحث عن راعٍ','hand'],['talents','المواهب','user'],['academies','الأكاديميات','school'],['projects','المشاريع','rocket'],['mine','فرصي','list'],['inbox','المتقدمون','mail'],['sent','طلباتي','send'],['favs','المفضلة','heart'],['profile','ملفي','user']],
 academy:[['home','لوحتي','home'],['opps','الرعايات','hand'],['mine','محتواي','list'],['inbox','الوارد','mail'],['sent','طلباتي','send'],['fans','الروابط','users'],['favs','المفضلة','heart'],['profile','ملفي','user']],
 guardian:[['home','لوحتي','home'],['mine','ملفات أبنائي','list'],['opps','رعايات المواهب','hand'],['inbox','الوارد','mail'],['academies','الأكاديميات','school'],['fans','الروابط','users'],['favs','المفضلة','heart'],['profile','ملفي','user']],
 project_owner:[['home','لوحتي','home'],['mine','مشاريعي','list'],['companies','الرعاة','building'],['inbox','الوارد','mail'],['opps','الفرص','hand'],['sent','طلباتي','send'],['favs','المفضلة','heart'],['profile','ملفي','user']],
 investor:[['home','لوحتي','home'],['projects','المشاريع','rocket'],['opps','الفرص','hand'],['sent','طلباتي','send'],['academies','الأكاديميات','school'],['favs','المفضلة','heart'],['profile','ملفي','user']],
 talent:[['home','لوحتي','home'],['opps','رعايات المواهب','hand'],['inbox','الوارد','mail'],['sent','طلباتي','send'],['academies','الأكاديميات','school'],['favs','المفضلة','heart'],['profile','ملفي','user']],
 user:[['home','لوحتي','home'],['opps','الفرص','hand'],['fans','الروابط','users'],['mine','محتواي','list'],['inbox','الوارد','mail'],['sent','طلباتي','send'],['favs','المفضلة','heart'],['profile','ملفي','user']],
 admin:[['home','نظرة عامة','grid'],['review','المراجعة','clock'],['users','الحسابات','users'],['reports','البلاغات','flag']]
};
const navOf=r=>NAV[r]||NAV.user;
const PUB={about:()=>infoPage('about'),contact:()=>infoPage('contact'),faq:()=>infoPage('faq'),disclaimer:()=>infoPage('disclaimer'),rules:()=>infoPage('rules'),fans:fansPage,opps:()=>listPage('opps'),projects:()=>listPage('projects'),academies:()=>listPage('academies'),companies:()=>listPage('companies'),talents:()=>listPage('talents'),terms:()=>legal('terms'),privacy:()=>legal('privacy'),minors:()=>legal('minors')};
const USERP={'my-fans':myFans,home,profile,mine,inbox,sent,favs,notes,'new-opp':()=>can('opp')?oppForm():notFound(),'new-project':()=>can('project')?projForm():notFound(),'new-talent':()=>can('talent')?talForm():notFound()};
const ADMINP={home:adminHome,review,fans:adminFans,users,reports,audit,taxonomy};
function chrome(h){
 const R=S.role,items=navOf(R);
 $('#links').innerHTML=R==='admin'?'':items.filter(x=>!['login','profile','favs'].includes(x[0])).map(([k,l])=>`<a href="#${k}" class="${h===k?'on':''}">${l}</a>`).join('');
 $('#bnav').innerHTML=items.slice(0,5).map(([k,l,i])=>`<a href="#${k}" class="${h===k?'on':''}">${IC[i]}${l}</a>`).join('');
 $('#hright').innerHTML=R==='guest'?`<a class="btn w s" href="#login">دخول</a><a class="btn g s" href="#signup">حساب جديد</a>`:
  `${R!=='admin'&&R!=='new'?`<a href="#notes" class="btn w s" aria-label="الإشعارات" style="padding:0 10px">${IC.bell}${S.unread?`<span class="dot">${S.unread}</span>`:''}</a>`:''}<div class="uchip" id="uchip" tabindex="0"><span><b>${esc(myName())}</b><small>${R==='admin'?'الإدارة':S.acct?KIND[S.acct.kind]:'حساب جديد'}</small></span><span class="av ${R==='admin'?'admin':'investor'}">${esc(myName()[0]||'')}</span>
  <div class="umenu" id="umenu"><div style="padding:8px 12px 10px;border-bottom:1px solid var(--line);margin-bottom:6px;font-size:13px;color:var(--mut);direction:ltr;text-align:right">${esc(S.user.email)}</div>
  ${S.acct?`<button data-go="profile">${IC.user} ملفي</button><button data-go="favs">${IC.heart} المفضلة</button>`:''}<button data-act="apps">${IC.apps} منصات إتقان</button><button data-act="out" style="color:var(--bad)">${IC.out} تسجيل الخروج</button></div></div>`;
}
async function route(){
 const h=location.hash.slice(1)||'home';chrome(h);closeModal();const R=S.role;
 try{
  let m;
  if(m=h.match(/^opp-(\d+)$/))await oppPage(+m[1]);
  else if(m=h.match(/^project-(\d+)$/))await projPage(+m[1]);
  else if(m=h.match(/^talent-(\d+)$/))await talPage(+m[1]);
  else if(m=h.match(/^acct-([\w-]+)$/))await acctPage(m[1]);
  else if(m=h.match(/^edit-(opp|project|talent)-(\d+)$/)){if(!S.acct)authPage('login');else await ({opp:oppForm,project:projForm,talent:talForm})[m[1]](+m[2])}
  else if(h.startsWith('search='))await searchAll(decodeURIComponent(h.slice(7)));
  else if(R==='admin'&&ADMINP[h])await ADMINP[h]();
  else if(PUB[h])await PUB[h]();
  else if(['login','signup','forgot','reset'].includes(h))authPage(h);
  else if(R==='guest'){if(h==='home')await landing();else authPage('login')}
  else if(R==='admin')await (ADMINP[h]||adminHome)();
  else if(R==='new')registerAcct();
  else if(R==='pending')await (h==='profile'?profile:h==='notes'?notes:pendingHome)();
  else await (USERP[h]||home)();
 }catch(e){console.error(e);app.innerHTML=`<div class="wrap band">${empty('تعذّر التحميل','تحقق من الاتصال ثم حدّث الصفحة.')}</div>`}
 window.scrollTo(0,0);
}
const TBL={opp:'alphastar_opps',project:'alphastar_projects',talent:'alphastar_talents',acct:'alphastar_accounts',account:'alphastar_accounts'};
document.addEventListener('click',async e=>{
 const T=s=>e.target.closest(s);const um=$('#umenu');
 if(T('#uchip')&&!T('#umenu')){um.classList.toggle('on');return}
 if(um&&!T('#umenu'))um.classList.remove('on');
 if(T('[data-close]')||e.target.id==='modal'){closeModal();return}
 let x;
 if(x=T('[data-act]')){if(x.dataset.act==='out'){await sb.auth.signOut();await loadMe();location.hash='home';route()}else location.href='https://portal.itqanbs.sa/';return}
 if(x=T('[data-fav]')){e.stopPropagation();e.preventDefault();const [t,id,title]=x.dataset.fav.split('|');const key=t+':'+id,on=S.fav.has(key);
  const {error}=on?await sb.from('alphastar_favs').delete().eq('user_id',S.user.id).eq('target_type',t).eq('target_id',id):await sb.from('alphastar_favs').insert({target_type:t,target_id:id,title});
  if(error)return toast(msgOf(error));on?S.fav.delete(key):S.fav.add(key);toast(on?'أُزيلت من المفضلة':'حُفظت في المفضلة');route();return}
 if(x=T('[data-int]')){const [t,id,title]=x.dataset.int.split('|');modal(`<h3>طلب تواصل</h3><p style="color:var(--mut);font-size:14px;margin:0 0 6px">${esc(title)}</p><form id="iF"><label class="l" for="im">رسالتك</label><textarea id="im" required minlength="5" maxlength="1000" placeholder="عرّف بنفسك أو بجهتك، وبسبب اهتمامك..."></textarea><label class="check"><input type="checkbox" required> أوافق على مشاركة اسمي ورسالتي مع الطرف الآخر، وأعلم أن بيانات التواصل تُتبادل بعد القبول فقط.</label><div class="wnav"><button class="btn o" type="button" data-close>إلغاء</button><button class="btn p">إرسال</button></div></form>`);
  $('#iF').onsubmit=async ev=>{ev.preventDefault();const b=ev.submitter;busy(b,1);const {error}=await sb.from('alphastar_interests').insert({target_type:t,target_id:id,msg:$('#im').value.trim(),recipient:S.user.id});busy(b,0);if(error)return toast(msgOf(error));closeModal();toast('أُرسل طلبك');route()};return}
 if(x=T('[data-rep]')){const [t,id]=x.dataset.rep.split('|');modal(`<h3>الإبلاغ</h3><form id="rF"><label class="l" for="rr">السبب</label><textarea id="rr" required minlength="5" maxlength="1000"></textarea><div class="wnav"><button class="btn o" type="button" data-close>إلغاء</button><button class="btn badb">إرسال البلاغ</button></div></form>`);
  $('#rF').onsubmit=async ev=>{ev.preventDefault();const {error}=await sb.from('alphastar_reports').insert({target_type:t,target_id:id,reason:$('#rr').value.trim()});if(error)return toast(msgOf(error));closeModal();toast('وصل بلاغك إلى فريق المنصة')};return}
 if(x=T('[data-st]')){const [t,id,st]=x.dataset.st.split('|');const {error}=await sb.from(TBL[t]).update({status:st}).eq('id',id);if(error)return toast(msgOf(error));toast('تم');route();return}
 if(x=T('[data-withdraw]')){const {error}=await sb.from('alphastar_talents').update({guardian_consent:false,photo_consent:false}).eq('id',x.dataset.withdraw);if(error)return toast(msgOf(error));toast('سُحبت الموافقة وأُخفي الملف');route();return}
 if(x=T('[data-ist]')){const [id,st]=x.dataset.ist.split('|');const {error}=await sb.from('alphastar_interests').update({status:st}).eq('id',id);if(error)return toast(msgOf(error));toast(st==='مقبول'?'قُبل الطلب — ظهرت بيانات التواصل للطرفين':'سُجّل الاعتذار');route();return}
 if(x=T('[data-ok]')){const [t,id]=x.dataset.ok.split('|');const {error}=await sb.from(TBL[t]).update(t==='acct'?{status:'active',admin_note:null}:{status:'published',admin_note:null}).eq('id',id);if(error)return toast(msgOf(error));toast(t==='acct'?'اعتُمد الحساب':'نُشر');route();return}
 if(x=T('[data-no]')){const [t,id]=x.dataset.no.split('|');modal(`<h3>الرفض</h3><form id="nF"><label class="l" for="nn">السبب (يصل لصاحبه)</label><textarea id="nn" required maxlength="500"></textarea><div class="wnav"><button class="btn o" type="button" data-close>إلغاء</button><button class="btn badb">رفض</button></div></form>`);
  $('#nF').onsubmit=async ev=>{ev.preventDefault();const {error}=await sb.from(TBL[t]).update({status:'rejected',admin_note:$('#nn').value.trim()}).eq('id',id);if(error)return toast(msgOf(error));closeModal();toast('رُفض');route()};return}
 if(x=T('[data-aset]')){const [id,st]=x.dataset.aset.split('|');const {error}=await sb.from('alphastar_accounts').update({status:st}).eq('id',id);if(error)return toast(msgOf(error));toast('تم');route();return}
 if(x=T('[data-rhide]')){const [rid,t,id]=x.dataset.rhide.split('|');await sb.from(TBL[t]).update({status:t==='account'?'suspended':'paused'}).eq('id',id);await sb.from('alphastar_reports').update({status:'closed'}).eq('id',rid);toast('أُوقف وأُغلق البلاغ');route();return}
 if(x=T('[data-rclose]')){await sb.from('alphastar_reports').update({status:'closed'}).eq('id',x.dataset.rclose);toast('أُغلق البلاغ');route();return}
 if(x=T('[data-txdel]')){const {error}=await sb.from('alphastar_taxonomy').delete().eq('id',x.dataset.txdel);if(error)return toast(msgOf(error));await loadTx();route();return}
 if(x=T('[data-go]')){location.hash=x.dataset.go;return}
});
document.addEventListener('submit',e=>{if(e.target.id==='hs'){e.preventDefault();const q=$('#hq').value.trim();if(q)location.hash='search='+encodeURIComponent(q)}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('[data-go]'))e.target.click();if(e.key==='Escape')closeModal()});
window.addEventListener('hashchange',route);
sb.auth.onAuthStateChange(ev=>{if(ev==='PASSWORD_RECOVERY')location.hash='reset'});
async function fixRecovery(){if(OLDHASH&&OLDHASH.get('access_token')){try{await sb.auth.setSession({access_token:OLDHASH.get('access_token'),refresh_token:OLDHASH.get('refresh_token')})}catch(e){}}}
(async()=>{await fixRecovery();await Promise.all([loadMe(),loadTx()]);if(RECOVERY||OLDHASH)history.replaceState(null,'',location.pathname+(S.user?'#reset':'#forgot'));route()})();

// تنظيف حقول البريد من الرموز الخفية (تأتي عند النسخ من واتساب أو الجوال) والمسافات
(function(){var bad=/[\s­؜​-‏‪-‮⁠-⁩﻿]/g;
function clean(el){if(el&&el.type==='email'&&bad.test(el.value)){var v=el.value.replace(bad,'');el.value=v;}bad.lastIndex=0;}
document.addEventListener('input',function(e){clean(e.target)},true);
document.addEventListener('paste',function(e){var t=e.target;if(t&&t.type==='email')setTimeout(function(){clean(t)},0)},true);
document.addEventListener('submit',function(e){e.target.querySelectorAll&&e.target.querySelectorAll('input[type=email]').forEach(clean)},true);
})();
