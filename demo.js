/* نسخة العرض التجريبي لألفا ستار الرياضية: بيانات وهمية داخل المتصفح فقط، بلا اتصال بقاعدة البيانات */
(function(){
'use strict';
const d=n=>new Date(Date.now()-n*864e5).toISOString();
const U={company:{id:'u-co',email:'sponsor@demo.alfastar'},academy:{id:'u-ac',email:'academy@demo.alfastar'},guardian:{id:'u-gd',email:'guardian@demo.alfastar'},project_owner:{id:'u-po',email:'project@demo.alfastar'},investor:{id:'u-inv',email:'investor@demo.alfastar'},admin:{id:'u-adm',email:'admin@demo.alfastar'}};
const tx=(kind,arr)=>arr.map((name,i)=>({id:kind+i,kind,name,sort:i}));
const DB={
 alphastar_taxonomy:[...tx('sport',['كرة القدم','كرة السلة','كرة الطائرة','السباحة','ألعاب القوى','التايكوندو','التنس','البادل','الفروسية','الرياضات الإلكترونية']),...tx('region',['الرياض','مكة المكرمة','المنطقة الشرقية','القصيم','المدينة المنورة','عسير','كل المملكة']),...tx('opp_kind',['رعاية موهبة','رعاية أكاديمية','رعاية بطولة أو فعالية','رعاية فريق','شراكة تسويقية','إعلان رياضي'])],
 alphastar_staff:[{user_id:'u-adm',role:'admin'}],
 alphastar_accounts:[
  {id:'u-co',kind:'company',name:'شركة نخبة المدى للتجارة',city:'الرياض',status:'active',about:'شركة تجارية تدعم الرياضة المجتمعية، وتبحث عن رعاية المواهب الناشئة والبطولات المحلية ضمن برنامج مسؤوليتها الاجتماعية.',sports:['كرة القدم','البادل','التنس'],created_at:d(40)},
  {id:'u-ac',kind:'academy',name:'أكاديمية النجوم الصاعدة لكرة القدم',city:'الرياض',status:'active',license_no:'وزارة الرياضة 4471',about:'أكاديمية لتطوير لاعبي كرة القدم من 8 إلى 21 سنة، بمدربين معتمدين وبرامج للفئات السنية ومعسكرات صيفية.',sports:['كرة القدم'],created_at:d(38)},
  {id:'u-ac2',kind:'academy',name:'أكاديمية الموج للسباحة',city:'المنطقة الشرقية',status:'active',about:'تعليم السباحة وتأهيل السباحين للمنافسات، للأطفال والكبار.',sports:['السباحة'],created_at:d(30)},
  {id:'u-ac3',kind:'academy',name:'أكاديمية القمة لكرة السلة',city:'مكة المكرمة',status:'active',about:'برامج تدريب كرة السلة للناشئين ودوري داخلي للفئات السنية.',sports:['كرة السلة'],created_at:d(22)},
  {id:'u-gd',kind:'guardian',name:'أبو سلطان',city:'القصيم',status:'active',interests_sports:['كرة القدم','التنس'],created_at:d(25)},
  {id:'u-po',kind:'project_owner',name:'مجمع الملاعب الذكية',city:'الرياض',status:'active',about:'مجمع ملاعب كرة قدم خماسي وبادل في شمال الرياض، بنظام حجز إلكتروني.',sports:['كرة القدم','البادل'],created_at:d(28)},
  {id:'u-inv',kind:'investor',name:'م. فيصل العتيبي',city:'الرياض',status:'active',interests_sports:['كرة القدم','البادل'],created_at:d(18)},
  {id:'u-co2',kind:'company',name:'مؤسسة صدى للإعلان الرياضي',city:'الرياض',status:'active',about:'إعلانات ولوحات رقمية في المنشآت والفعاليات الرياضية.',sports:['كرة القدم','كرة السلة'],created_at:d(15)},
  {id:'u-p1',kind:'academy',name:'أكاديمية الفرسان للتايكوندو',city:'القصيم',status:'pending',license_no:'قيد الإصدار',about:'أكاديمية تايكوندو للأطفال والناشئين، تطلب الانضمام.',sports:['التايكوندو'],created_at:d(1)},
  {id:'u-p2',kind:'project_owner',name:'مبادرة دوري الأحياء',city:'المدينة المنورة',status:'pending',about:'تنظيم دوريات كرة قدم بين الأحياء للشباب.',sports:['كرة القدم'],created_at:d(0.5)}
 ],
 alphastar_contacts:[
  {account_id:'u-co',person:'أ. ماجد الحربي',phone:'05xxxxxxxx',email:'sponsor@demo.alfastar'},
  {account_id:'u-ac',person:'كابتن سعد القحطاني',phone:'05xxxxxxxx',email:'academy@demo.alfastar'},
  {account_id:'u-ac2',person:'أ. هند الدوسري',phone:'05xxxxxxxx',email:'info@mawj.demo'},
  {account_id:'u-gd',person:'أبو سلطان',phone:'05xxxxxxxx',email:'guardian@demo.alfastar'},
  {account_id:'u-po',person:'أ. تركي الشهري',phone:'05xxxxxxxx',email:'project@demo.alfastar'},
  {account_id:'u-inv',person:'م. فيصل العتيبي',phone:'05xxxxxxxx',email:'investor@demo.alfastar'}
 ],
 alphastar_opps:[
  {id:1,owner:'u-co',kind:'رعاية موهبة',title:'رعاية لاعب كرة قدم ناشئ لموسم كامل',sport:'كرة القدم',region:'كل المملكة',target:'موهبة',duration:'موسم رياضي واحد',description:'نبحث عن موهبة كروية واعدة من الفئات السنية لرعايتها خلال الموسم: تجهيزات، ومعسكر تدريبي، وتغطية مشاركات البطولات.',benefits:'ظهور شعار الشركة على قميص التدريب، ومحتوى مشترك على حسابات الشركة.',requirements:'مشاركة رسمية في بطولة أو دوري خلال آخر موسم، وموافقة ولي الأمر للقاصرين.',status:'published',created_at:d(20),published_at:d(19)},
  {id:2,owner:'u-co',kind:'رعاية بطولة أو فعالية',title:'رعاية بطولة رمضانية لكرة القدم للناشئين',sport:'كرة القدم',region:'الرياض',target:'بطولة أو فعالية',duration:'شهر رمضان',description:'نرغب برعاية بطولة رمضانية منظمة للفئات تحت 15 سنة في الرياض.',benefits:'حقوق التسمية، ولوحات في الملعب، وتسليم الجوائز.',status:'published',created_at:d(14),published_at:d(13)},
  {id:3,owner:'u-ac',kind:'رعاية أكاديمية',title:'راعٍ رسمي لأكاديمية النجوم الصاعدة',sport:'كرة القدم',region:'الرياض',target:'أكاديمية',duration:'سنة قابلة للتجديد',description:'فرصة للراعي الرسمي لأكاديمية تضم أكثر من فئة سنية ومعسكرات صيفية ومشاركات في بطولات المنطقة.',benefits:'الشعار على أطقم اللاعبين، وحضور في فعاليات الأكاديمية، وتقارير موسمية.',status:'published',created_at:d(10),published_at:d(9)},
  {id:4,owner:'u-po',kind:'شراكة تسويقية',title:'شراكة تسويقية: لوحات إعلانية في مجمع الملاعب الذكية',sport:'البادل',region:'الرياض',target:'عام',duration:'6 أشهر',description:'مساحات إعلانية في ملاعب البادل والخماسي، وظهور في تطبيق الحجز.',status:'published',created_at:d(7),published_at:d(6)},
  {id:6,owner:'u-co2',kind:'رعاية موهبة',title:'رعاية لاعب أو لاعبة تنس ناشئة',sport:'التنس',region:'كل المملكة',target:'موهبة',duration:'سنة',description:'نرعى موهبة تنس واعدة: تدريب خاص ومشاركة في بطولات محلية.',benefits:'ظهور الشعار على ملابس المنافسات.',status:'published',created_at:d(5),published_at:d(5)},
  {id:7,owner:'u-co',kind:'رعاية بطولة أو فعالية',title:'رعاية دوري مدارس لكرة السلة',sport:'كرة السلة',region:'مكة المكرمة',target:'بطولة أو فعالية',duration:'فصل دراسي',description:'نبحث عن منظم أو منشأة لاستضافة دوري مدارس لكرة السلة برعايتنا.',status:'published',created_at:d(4),published_at:d(4)},
  {id:5,owner:'u-co2',kind:'رعاية فريق',title:'رعاية فريق رياضات إلكترونية جامعي',sport:'الرياضات الإلكترونية',region:'كل المملكة',target:'فريق أو نادٍ',description:'نبحث عن فريق رياضات إلكترونية جامعي لرعايته في بطولات الموسم.',status:'pending',created_at:d(1)}
 ],
 alphastar_projects:[
  {id:1,owner:'u-po',title:'مجمع ملاعب بادل وكرة قدم خماسي',stage:'منشأة رياضية',collab:'تعاون تشغيلي',sport:'البادل',city:'الرياض',description:'منشأة قائمة تضم 4 ملاعب بادل وملعبي خماسي، نبحث عن شريك تشغيلي لإدارة الأكاديمية والدوريات داخل المجمع.',status:'published',created_at:d(16),published_at:d(15)},
  {id:2,owner:'u-ac2',title:'فرع جديد لأكاديمية الموج في الخبر',stage:'مشروع قائم',collab:'توسع',sport:'السباحة',city:'المنطقة الشرقية',description:'نبحث عن شريك لديه مسبح مناسب أو منشأة رياضية للتوسع بفرع جديد في الخبر.',status:'published',created_at:d(11),published_at:d(10)},
  {id:3,owner:'u-po',title:'تطبيق حجز ملاعب وتنظيم دوريات الأحياء',stage:'قيد التطوير',collab:'تعاون تجاري',sport:'كرة القدم',city:'الرياض',description:'تطبيق لحجز الملاعب وتنظيم الدوريات المجتمعية، نبحث عن شريك تقني أو تجاري.',status:'pending',created_at:d(2)}
 ],
 alphastar_talents:[
  {id:1,owner:'u-gd',first_name:'سلطان',sport:'كرة القدم',position:'جناح أيمن',age_group:'13 - 15 سنة',city:'القصيم',achievements:'هداف دوري الناشئين في منطقته لموسم 2025/2026، وشارك مع منتخب المنطقة في بطولة المدارس.',is_minor:true,guardian_consent:true,photo_consent:false,status:'published',created_at:d(21)},
  {id:2,owner:'u-ac',first_name:'عبدالرحمن',last_name:'الشمري',sport:'كرة القدم',position:'حارس مرمى',age_group:'18 - 21 سنة',city:'الرياض',achievements:'أفضل حارس في بطولة الأكاديميات بالرياض، ويتدرب مع الفريق الأول للأكاديمية.',is_minor:false,status:'published',created_at:d(17)},
  {id:3,owner:'u-ac2',first_name:'سارة',last_name:'المطيري',sport:'السباحة',position:'سباحة حرة 100م',age_group:'18 - 21 سنة',city:'المنطقة الشرقية',achievements:'المركز الثاني في بطولة المنطقة الشرقية للسباحة.',is_minor:false,status:'published',created_at:d(12)},
  {id:4,owner:'u-ac3',first_name:'خالد',last_name:'الغامدي',sport:'كرة السلة',position:'صانع ألعاب',age_group:'22 - 25 سنة',city:'مكة المكرمة',achievements:'لاعب أساسي في دوري الجامعات.',is_minor:false,status:'published',created_at:d(9)},
  {id:5,owner:'u-gd',first_name:'ليان',sport:'التنس',position:'فردي',age_group:'10 - 12 سنة',city:'القصيم',achievements:'تتدرب منذ سنتين وشاركت في بطولة مدرسية.',is_minor:true,guardian_consent:true,photo_consent:false,status:'pending',created_at:d(1)}
 ],
 alphastar_interests:[
  {id:1,sender:'u-co',recipient:'u-gd',target_type:'talent',target_id:'1',target_title:'سلطان',msg:'نتابع مستوى سلطان ونرغب بمناقشة رعايته ضمن برنامج المواهب لدينا هذا الموسم.',status:'جديد',created_at:d(2)},
  {id:2,sender:'u-ac',recipient:'u-co',target_type:'opp',target_id:'1',target_title:'رعاية لاعب كرة قدم ناشئ لموسم كامل',msg:'لدينا لاعبون مؤهلون في فئة تحت 17 سنة، ونرغب بترشيح اثنين منهم للرعاية.',status:'مقبول',created_at:d(8)},
  {id:3,sender:'u-inv',recipient:'u-po',target_type:'project',target_id:'1',target_title:'مجمع ملاعب بادل وكرة قدم خماسي',msg:'أهتم بالتعاون التشغيلي في المجمع، أرغب بزيارة الموقع ومعرفة التفاصيل.',status:'مقبول',created_at:d(6)},
  {id:4,sender:'u-po',recipient:'u-co',target_type:'opp',target_id:'2',target_title:'رعاية بطولة رمضانية لكرة القدم للناشئين',msg:'نستطيع استضافة البطولة كاملة في ملاعبنا بالرياض.',status:'جديد',created_at:d(3)},
  {id:5,sender:'u-co2',recipient:'u-ac',target_type:'opp',target_id:'3',target_title:'راعٍ رسمي لأكاديمية النجوم الصاعدة',msg:'نقدّم شراكة إعلانية بديلة عن الرعاية النقدية، هل يناسبكم؟',status:'جديد',created_at:d(1)}
 ],
 alphastar_favs:[{user_id:'u-co',target_type:'talent',target_id:'2',title:'عبدالرحمن'},{user_id:'u-inv',target_type:'project',target_id:'2',title:'فرع جديد لأكاديمية الموج في الخبر'}],
 alphastar_notifications:[
  {id:1,user_id:'u-gd',body:'طلب تواصل جديد من شركة نخبة المدى على ملف سلطان',link:'#inbox',read:false,created_at:d(2)},
  {id:2,user_id:'u-co',body:'طلب تواصل جديد على «رعاية بطولة رمضانية»',link:'#inbox',read:false,created_at:d(3)},
  {id:3,user_id:'u-ac',body:'قُبل طلبك على «رعاية لاعب كرة قدم ناشئ»، وظهرت لك بيانات التواصل',link:'#sent',read:false,created_at:d(7)},
  {id:4,user_id:'u-inv',body:'قبل مجمع الملاعب الذكية طلبك، وظهرت لك بيانات التواصل',link:'#sent',read:true,created_at:d(5)},
  {id:5,user_id:'u-po',body:'نُشر مشروعك «مجمع ملاعب بادل وكرة قدم خماسي» بعد المراجعة',link:'#mine',read:true,created_at:d(15)}
 ],
 alphastar_reports:[{id:1,target_type:'opp',target_id:'4',reason:'الإعلان يحتاج توضيح مدة العقد.',status:'open',created_at:d(1)}],
 alphastar_fan_clubs:[
  {id:1,club:'نادي النجم الأخضر',sport:'كرة القدم',city:'القصيم',about:'رابطة جماهير منظمة لتشجيع الفريق في مباريات الموسم، بالتنسيق مع إدارة النادي.',status:'معتمدة',created_at:d(30)},
  {id:2,club:'نادي الصقور',sport:'كرة القدم',city:'الرياض',status:'قيد الاتفاق',created_at:d(4)}
 ],
 alphastar_fan_members:[
  {id:1,club_id:1,user_id:'u-gd',name:'أبو سلطان',phone:'05xxxxxxxx',city:'القصيم',age_ok:true,status:'مقبول',created_at:d(10)},
  {id:2,club_id:1,user_id:'x1',name:'عبدالله المحيميد',phone:'05xxxxxxxx',city:'عنيزة',age_ok:true,status:'جديد',created_at:d(1)},
  {id:3,club_id:1,user_id:'x2',name:'فهد السالم',phone:'05xxxxxxxx',city:'بريدة',age_ok:true,status:'مقبول',created_at:d(6)}
 ],
 alphastar_fan_requests:[
  {id:1,user_id:'u-gd',club_id:1,service:'طباعة بانر أو لافتات',details:'بانر 6 أمتار لمباراة الجولة القادمة بشعار النادي.',qty:1,name:'أبو سلطان',phone:'05xxxxxxxx',status:'عرض سعر مرسل',quote:'أُرسل عرض السعر على واتساب',created_at:d(3)},
  {id:2,user_id:'x2',club_id:1,service:'ترتيب حضور مباراة',details:'حضور جماعي لـ 40 مشجعاً مع النقل.',qty:40,name:'فهد السالم',phone:'05xxxxxxxx',status:'جديد',created_at:d(1)}
 ],
 alphastar_audit:[
  {id:1,action:'اعتماد حساب',entity:'account',entity_id:'u-ac',detail:'أكاديمية النجوم الصاعدة',created_at:d(37)},
  {id:2,action:'نشر فرصة',entity:'opp',entity_id:'3',detail:'',created_at:d(9)},
  {id:3,action:'نشر ملف موهبة',entity:'talent',entity_id:'1',detail:'قاصر بموافقة ولي الأمر',created_at:d(20)}
 ]
};
const ALIAS={alphastar_talents_public:'alphastar_talents'};
const OWNERCOL={opp:['alphastar_opps','owner'],project:['alphastar_projects','owner'],talent:['alphastar_talents','owner'],account:['alphastar_accounts','id'],acct:['alphastar_accounts','id']};
const PK=t=>t==='alphastar_contacts'?'account_id':t==='alphastar_staff'?'user_id':'id';
let ROLE='guest';try{ROLE=sessionStorage.getItem('as_demo_role')||'guest'}catch(e){}
const me=()=>U[ROLE]||null;
const same=(a,b)=>String(a)===String(b);
const get=(o,p)=>p.split('.').reduce((a,k)=>a==null?a:a[k],o);
function parseSel(s){const out=[];let depth=0,cur='';for(const ch of String(s||'*')){if(ch==='(')depth++;if(ch===')')depth--;if(ch===','&&!depth){out.push(cur.trim());cur='';continue}cur+=ch}if(cur.trim())out.push(cur.trim());
 return out.map(p=>{const m=p.match(/^(\w+):(\w+)(?:!(\w+))?\(/);return m?{alias:m[1],table:m[2]}:null}).filter(Boolean)}
const FKC={alphastar_fan_clubs:'club_id'};
const counts=()=>DB.alphastar_fan_clubs.map(c=>({club_id:c.id,n:DB.alphastar_fan_members.filter(m=>m.club_id===c.id&&m.status==='مقبول').length}));
class Q{constructor(t){this.t=ALIAS[t]||t;this.raw=t;this.f=[];this.op='select';this.sel='*';this.opt={};this.ord=null;this.lim=null;this.one=null}
 select(s,o){if(this.op==='select'){this.sel=s;this.opt=o||{}}else this.ret=true;return this}
 eq(c,v){this.f.push(r=>same(get(r,c),v));return this}neq(c,v){this.f.push(r=>!same(get(r,c),v));return this}
 in(c,v){this.f.push(r=>(v||[]).some(x=>same(x,get(r,c))));return this}
 order(c,o){this.ord=[c,!o||o.ascending!==false];return this}limit(n){this.lim=n;return this}
 single(){this.one='s';return this}maybeSingle(){this.one='m';return this}
 insert(v){this.op='insert';this.val=v;return this}update(v){this.op='update';this.val=v;return this}delete(){this.op='delete';return this}
 then(res,rej){try{res(this.run())}catch(e){rej?rej(e):res({data:null,error:{message:String(e)}})}}
 base(){if(this.t==='alphastar_fan_counts')return counts();const T=DB[this.t]||(DB[this.t]=[]);const u=me();
  if(['alphastar_favs','alphastar_notifications'].includes(this.t))return T.filter(r=>u&&r.user_id===u.id);return T}
 run(){const u=me();
  if(this.op==='insert'){const T=DB[this.t]||(DB[this.t]=[]);const rows=[].concat(this.val).map(v=>{const r=Object.assign({id:Math.max(0,...T.map(x=>+x.id||0))+1,created_at:new Date().toISOString()},v);
    if(['alphastar_opps','alphastar_projects','alphastar_talents'].includes(this.t)){r.owner=u.id;r.status='pending';if(this.t==='alphastar_talents'){r.is_minor=/سن|أقل/.test(r.age_group||'')&&!/18|22|26/.test(r.age_group||'');}}
    if(this.t==='alphastar_interests'){const oc=OWNERCOL[r.target_type];const tg=oc&&DB[oc[0]].find(x=>same(x.id,r.target_id));Object.assign(r,{sender:u.id,recipient:tg?tg[oc[1]]:null,status:'جديد',target_title:tg?(tg.title||tg.first_name||tg.name):''});
     if(DB.alphastar_interests.some(x=>x.sender===u.id&&x.target_type===r.target_type&&same(x.target_id,r.target_id)))throw new Error('duplicate key')}
    if(['alphastar_favs','alphastar_fan_members','alphastar_fan_requests','alphastar_reports'].includes(this.t)){r.user_id=u&&u.id;if(this.t!=='alphastar_favs')r.status=this.t==='alphastar_reports'?'open':'جديد'}
    if(this.t==='alphastar_fan_clubs')r.status='قيد الاتفاق';
    T.push(r);return r});return {data:this.one?rows[0]:rows,error:null}}
  const T=this.base();
  if(this.op==='update'||this.op==='delete'){const hit=T.filter(r=>this.f.every(f=>f(r)));
   if(this.op==='delete'){const A=DB[this.t];hit.forEach(r=>A.splice(A.indexOf(r),1));return {data:null,error:null}}
   hit.forEach(r=>{Object.assign(r,this.val);if(this.val.status==='published')r.published_at=new Date().toISOString()});return {data:null,error:null}}
  const em=parseSel(this.sel);
  let rows=T.map(r=>{const o=Object.assign({},r);em.forEach(e=>{const col=FKC[e.table];o[e.alias]=col?(DB[e.table]||[]).find(x=>same(x[PK(e.table)],r[col]))||null:null});return o});
  rows=rows.filter(r=>this.f.every(f=>f(r)));
  if(this.ord){const [c,a]=this.ord;rows.sort((x,y)=>(x[c]>y[c]?1:x[c]<y[c]?-1:0)*(a?1:-1))}
  if(this.lim!=null)rows=rows.slice(0,this.lim);
  if(this.opt.head)return {data:null,count:rows.length,error:null};
  if(this.one)return rows.length||this.one==='m'?{data:rows[0]||null,error:null}:{data:null,error:{message:'not found'}};
  return {data:rows,count:rows.length,error:null}}}
const NO={data:null,error:{message:'هذه نسخة عرض تجريبية: التسجيل والدخول ورفع الملفات غير متاحة هنا'}};
const fake={from:t=>new Q(t),rpc:async()=>NO,
 storage:{from:()=>({createSignedUrl:async()=>({data:null}),upload:async()=>NO,remove:async()=>({error:null})})},
 auth:{getSession:async()=>({data:{session:me()?{user:me()}:null}}),signOut:async()=>{setRole('guest',1);return {error:null}},
 signInWithPassword:async()=>NO,signUp:async()=>NO,resetPasswordForEmail:async()=>NO,updateUser:async()=>NO,setSession:async()=>NO,
 onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})}};
window.supabase={createClient:()=>fake};

const ROLES=[['guest','زائر'],['company','شركة راعية'],['academy','أكاديمية رياضية'],['guardian','ولي أمر موهبة'],['project_owner','صاحب مشروع رياضي'],['investor','مستثمر'],['admin','إدارة المنصة']];
const DESC={guest:'الصفحة الرئيسية والمواهب والفرص كما يراها أي زائر',company:'فرص رعايتها والطلبات الواردة ومواهب تناسبها',academy:'فرص رعايتها ومواهبها وطلبات التواصل',guardian:'ملفات أبنائه وموافقاته وطلبات الرعاة',project_owner:'مشاريعه وفرص الشراكة وطلبات التعاون',investor:'الفرص والمشاريع وطلبات التواصل التي أرسلها',admin:'مراجعة الحسابات والمحتوى والبلاغات والروابط'};
const RIC={guest:'home',company:'building',academy:'school',guardian:'shield',project_owner:'rocket',investor:'star',admin:'grid'};
const ico=k=>(typeof IC!=='undefined'&&IC[RIC[k]])||'';
const LBL=Object.fromEntries(ROLES);
function setRole(r,quiet){ROLE=r;try{sessionStorage.setItem('as_demo_role',r)}catch(e){}
 document.querySelectorAll('#demobar [data-dr]').forEach(b=>b.classList.toggle('on',b.dataset.dr===r));
 const l=document.getElementById('dbl'),i=document.getElementById('dbi');if(l)l.textContent=LBL[r];if(i)i.innerHTML=ico(r);
 if(!quiet&&typeof loadMe==='function'){loadMe().then(()=>{if(location.hash&&location.hash!=='#home')location.hash='home';else route()})}}
function bar(){const nav=document.querySelector('header .nav');if(!nav)return;
 const b=document.createElement('div');b.id='demobar';
 b.innerHTML=`<button type="button" class="db-btn" id="dbf" aria-haspopup="true" aria-expanded="false"><span class="db-ic" id="dbi">${ico(ROLE)}</span><span class="db-tx"><small>تجربة المنصة بدور</small><b id="dbl">${LBL[ROLE]}</b></span><svg class="db-ch" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></button>
 <div class="db-menu" id="dbm" hidden><div class="db-h"><b>اختر الدور لتشاهد المنصة من خلاله</b><small>نسخة عرض ببيانات وهمية، لا يُحفظ فيها شيء</small></div>${ROLES.map(([k,l])=>`<button type="button" data-dr="${k}" class="${k===ROLE?'on':''}"><span class="db-mi">${ico(k)}</span><span><b>${l}</b><em>${DESC[k]}</em></span></button>`).join('')}</div>`;
 nav.insertBefore(b,document.getElementById('hright'));
 const m=b.querySelector('#dbm'),f=b.querySelector('#dbf');
 const open=v=>{m.hidden=!v;f.setAttribute('aria-expanded',String(v))};
 f.onclick=()=>open(m.hidden);
 document.addEventListener('click',e=>{if(!b.contains(e.target))open(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
 b.addEventListener('click',e=>{const x=e.target.closest('[data-dr]');if(x){setRole(x.dataset.dr);open(false)}});
 document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href="#signup"],a[href="#login"]');if(!a||b.contains(a))return;e.preventDefault();e.stopImmediatePropagation();window.scrollTo({top:0,behavior:'smooth'});setTimeout(()=>open(true),250)},true);
 const st=document.createElement('style');st.textContent=`
#demobar{position:relative;margin-inline-start:auto}
header .nav #hright{margin-inline-start:0}
#hright .uchip,#hright a[href="#login"],#hright a[href="#signup"],#links a[href="#login"],#bnav a[href="#login"],footer a[href="#login"],footer a[href="#signup"]{display:none!important}
#demobar .db-btn{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;padding:6px 12px 6px 8px;border-radius:14px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);color:#fff;transition:background .15s}
#demobar .db-btn:hover,#demobar .db-btn[aria-expanded="true"]{background:rgba(255,255,255,.15)}
#demobar .db-btn:focus-visible{outline:2px solid #3BA53F;outline-offset:2px}
#demobar .db-ic{width:34px;height:34px;border-radius:10px;background:#3BA53F;color:#fff;display:grid;place-items:center}
#demobar .db-ic svg{width:19px;height:19px}
#demobar .db-tx{display:flex;flex-direction:column;line-height:1.25;white-space:nowrap}
#demobar .db-tx small{font-size:11.5px;color:#b9c4dc}#demobar .db-tx b{font-size:14.5px;font-weight:600}
#demobar .db-ch{opacity:.75;transition:transform .15s}#demobar .db-btn[aria-expanded="true"] .db-ch{transform:rotate(180deg)}
#demobar .db-menu{position:absolute;top:calc(100% + 10px);inset-inline-end:0;width:340px;background:#fff;color:#0f1a2e;border-radius:16px;padding:8px;box-shadow:0 20px 48px rgba(14,33,72,.3);z-index:90;max-height:calc(100vh - 100px);overflow:auto}
#demobar .db-h{padding:10px 12px 12px;border-bottom:1px solid #e2e7f0;margin-bottom:6px}
#demobar .db-h b{display:block;font-size:14.5px}#demobar .db-h small{display:block;color:#5b6579;font-size:12.5px;margin-top:2px}
#demobar .db-menu button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;gap:12px;align-items:center;width:100%;padding:9px 12px;border-radius:11px}
#demobar .db-menu button:hover{background:#f1f4f9}
#demobar .db-menu button.on{background:#E8F5EA}
#demobar .db-mi{flex:none;width:36px;height:36px;border-radius:10px;background:#eef0f4;color:#0E2148;display:grid;place-items:center}
#demobar .db-mi svg{width:19px;height:19px}
#demobar .db-menu button.on .db-mi{background:#0E2148;color:#fff}
#demobar .db-menu b{display:block;font-size:14.5px;font-weight:600}
#demobar .db-menu em{display:block;font-style:normal;font-size:12.5px;color:#5b6579;margin-top:1px}
@media(max-width:700px){#demobar .db-tx small{display:none}#demobar .db-btn{padding:5px 10px 5px 6px;gap:8px}#demobar .db-ic{width:30px;height:30px}
 #demobar .db-menu{position:fixed;top:76px;inset-inline:12px;width:auto}}`;
 document.head.appendChild(st)}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',bar):bar();
})();
