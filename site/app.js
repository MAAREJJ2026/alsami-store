'use strict';
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>(n==null||isNaN(n))?'—':Math.round(n).toLocaleString('en-US');
const big=n=>'img/'+n+'.jpg',sm=n=>'img/s-'+n+'.jpg',pimg=n=>'img/'+n+'.webp';
const FK={F:'أمامية',B:'خلفية',P:'على ممر المشاة'};
const ST={a:'متاحة',r:'محجوزة',s:'مباعة'};
const roomsTxt=r=>r==null?'':r==1?'غرفة':r==2?'غرفتين':r+' غرف';
const MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const arDate=d=>{const [y,m,dd]=d.split('-').map(Number);return `${dd} ${MON[m-1]} ${y}`};
const when=iso=>{try{return new Date(iso).toLocaleString('ar-u-nu-latn-ca-gregory',{timeZone:'Asia/Riyadh',day:'numeric',month:'long',hour:'numeric',minute:'2-digit'})}catch(e){return iso}};
const countTxt=n=>n==1?'شقة واحدة':n==2?'شقتين':n<=10?n+' شقق':n+' شقة';
const API=String(window.STORE_API||'').replace(/\/+$/,'');

/* ---------- المشاريع ---------- */
const PJ=[
 {id:'it',name:'إطلالة تاورز',dist:'درب الحرمين',pill:'درب الحرمين · جدة',bl:'برج',roof:'الروف',
  line:'أبراج سكنية في درب الحرمين بجوار الحديقة المركزية والممشى، بمرافق متكاملة وتشطيب فندقي، ودقائق من محطة قطار الحرمين.',
  sub:'دقائق من محطة الحرمين والسلام مول',
  photos:['it-hero','it-sunset','it-wide','it-roof','it-living','it-majlis','it-bed','it-kitchen','it-terrace'],roofPhoto:'it-roof',
  wafi:'1029',wafiTo:'2027-05-19',
  pay:[{k:'cash',l:'كاش'},{k:'p50',l:'تقسيط بدفعة أولى 50%'},{k:'p30',l:'تقسيط بدفعة أولى 30%'}],
  feats:['مسبح','نادي رياضي','ملعب بادل','مسار جري','مدخل بطابع فندقي','وحدات تجارية','4 بوابات خاصة','8 مصاعد','جراج خاص','مساحات خضراء','جلسات عائلية وأماكن شواء','بيت ذكي ودخول ذكي','مراقبة 24/7','واجهات مودرن','نوافذ بانورامية','خزانات مياه','عزل حراري ومائي','أبواب WPC','تشطيب فندقي'],
  warr:['ضمان إنشائي 25 سنة','ضمان الخدمات 5 سنوات','وثيقة تأمين على المبنى 10 سنوات','اتحاد ملاك مجاني سنة'],
  near:[['الحديقة المركزية والممشى',''],['محطة قطار الحرمين',''],['السلام مول',''],['الأندلس مول',''],['مستشفى شرق جدة',''],['جامعة الملك عبدالعزيز','']],
  bullets:['ضمان إنشائي 25 سنة','مسبح ونادي رياضي وملعب بادل','بيت ذكي ومراقبة 24/7','اتحاد ملاك مجاني سنة']},
 {id:'nh',name:'نيو هيلز',dist:'أبحر الجنوبية',pill:'أبحر الجنوبية · شمال جدة',bl:'عمارة',roof:'الملحق',
  line:'عمائر سكنية في أبحر الجنوبية شمال جدة، دقائق من شرم أبحر وقناة مرافي، بمرافق رياضية وعائلية وتشطيب فندقي.',
  sub:'دقائق من شرم أبحر وقناة مرافي',
  photos:['nh-hero','nh-night','nh-bld','nh-aerial','nh-roof','nh-lobby','nh-living','nh-bed','nh-terrace','nh-track'],roofPhoto:'nh-roof',
  wafi:'1255',wafiTo:'2028-09-01',
  pay:[{k:'cash',l:'كاش'},{k:'wafi',l:'تقسيط على وافي'}],
  feats:['مسار جري','نادي رياضي','منطقة ألعاب أطفال','مدخل بطابع فندقي','6 بوابات خاصة','مصعدين لكل عمارة','مواقف خاصة','مواقف ذوي الهمم','مسطحات خضراء','جلسات عائلية وأماكن شواء','بيت ذكي ودخول ذكي','تشطيب فندقي','نوافذ بانورامية','عزل حراري ومائي','أبواب WPC'],
  warr:['ضمان إنشائي 30 سنة','ضمان الخدمات 10 سنوات','وثيقة تأمين على المبنى 10 سنوات','اتحاد ملاك مجاني 3 سنوات'],
  near:[['شرم أبحر','1 كم'],['قناة مرافي المائية',''],['سوبر دوم',''],['مشروع سفن',''],['مطار الملك عبدالعزيز',''],['مستشفى الملك فيصل التخصصي',''],['مدينة الملك عبدالله الرياضية','']],
  services:['مولين تجاريين','مسجد','مستوصف طبي','مجمع مدارس','حدائق'],
  bullets:['ضمان إنشائي 30 سنة','اتحاد ملاك مجاني 3 سنوات','نادي رياضي ومسار جري','بيت ذكي وتشطيب فندقي']},
 {id:'sv',name:'سكن فيو 3',dist:'شمس العروس',pill:'شمس العروس · جدة',bl:'عمارة',roof:'الملحق',
  line:'خمس عمائر سكنية في شمس العروس، بجوار شارع فلسطين ونافذة على طريق الملك عبدالله، قريبة من جامعة الملك عبدالعزيز والتحلية ومحطة الحرمين.',
  sub:'بجوار شارع فلسطين · دقائق من التحلية',
  photos:['sv-hero','sv-front','sv-close','sv-night','sv-street','sv-kitchen','sv-terrace'],roofPhoto:'sv-close',
  wafi:'1256',wafiTo:'2028-08-31',
  pay:[{k:'cash',l:'كاش'}],
  feats:['5 بوابات خاصة','مدخل بطابع فندقي','تكييف مركزي','سمارت هوم ودخول ذكي','مصلى','جراج خاص','مسطحات خضراء','مناطق للعائلة وأماكن شواء','أنظمة أمان ومراقبة 24 ساعة','خزان مستقل','نوافذ بانورامية','تشطيب فندقي','عزل حراري ومائي','أبواب WPC'],
  warr:['ضمان إنشاءات 25 سنة','ضمان الخدمات 5 سنوات','وثيقة تأمين على المبنى 10 سنوات','اتحاد ملاك مجاني أول سنة'],
  near:[['شارع فلسطين',''],['جامعة الملك عبدالعزيز',''],['شاطئ نافورة جدة',''],['محطة قطار الحرمين',''],['ممشى التحلية',''],['جسر الملك عبدالله','']],
  bullets:['ضمان إنشاءات 25 سنة','تكييف مركزي وسمارت هوم','مدخل فندقي و5 بوابات خاصة','اتحاد ملاك مجاني أول سنة']},
 {id:'rb',name:'إنارة الربوة',dist:'حي الربوة',pill:'حي الربوة · جدة',bl:'المبنى',roof:'الأخير',
  line:'مبنى سكني في حي الربوة قرب طريق الأمير ماجد: 28 شقة على أرض 810 م²، تحت الإنشاء، والتسليم المتوقع خلال 15 إلى 18 شهر.',
  sub:'قرب طريق الأمير ماجد · 5 دقائق من الحديقة',
  photos:['rb-hero','rb-entrance'],roofPhoto:'rb-hero',
  wafi:'',wafiTo:'',
  pay:[{k:'cash',l:'كاش'},{k:'i24',l:'تقسيط على سنتين',m:24}],
  feats:['مصعدان','دخول ذكي','مواقف خاصة','خزان مياه علوي وسفلي','أبواب WPC','نوافذ ألمنيوم قطاع سرايا','تأسيس تكييف سبليت','خرسانة مقاومة','حديد تسليح سابك','قواطع وأفياش الفنار','دهانات جوتن أو الجزيرة','أدوات صحية فيرونا'],
  warr:['ضمان الهيكل الإنشائي 30 سنة','ضمان القواطع والأفياش 10 سنوات','ضمان السباكة 10 سنوات','ضمان الكهرباء 10 سنوات','إدارة اتحاد الملاك سنة'],
  near:[['حديقة الأمير ماجد','5 دقائق'],['عزيز مول','8 دقائق'],['جامعة جدة للطالبات','9 دقائق'],['العرب مول','10 دقائق'],['محطة قطار الحرمين (المطار)','15 دقيقة']],
  bullets:['ضمان الهيكل 30 سنة','مصعدان ودخول ذكي','خزان مياه علوي وسفلي','مواد معتمدة: سابك · الفنار · جوتن']},
 {id:'ms',name:'الموسى فيو',dist:'حي طيبة',pill:'حي طيبة · جدة',bl:'المبنى',roof:'الملحق',nf:true,
  line:'20 شقة سكنية في حي طيبة بجدة، من 3 إلى 5 غرف، بمساحات من 94 إلى 150 م².',
  sub:'شقق من 3 إلى 5 غرف في حي طيبة',
  photos:[],roofPhoto:'',
  wafi:'',wafiTo:'',
  pay:[{k:'cash',l:'كاش'},{k:'i24',l:'تقسيط على سنتين',m:24}],
  feats:[],warr:[],near:[],
  bullets:['تقسيط على سنتين','مساحات من 94 إلى 150 م²']}
];
const P=Object.fromEntries(PJ.map(p=>[p.id,p]));
/* نسب الدفعات الموجودة في كشوفات الأسعار (إطلالة تاورز فقط)، والباقي يتعبأ من الإعدادات */
const DEFSCHED={it:{p50:[{l:'الدفعة الأولى',p:50},{l:'الباقي على دفعات',p:50}],p30:[{l:'الدفعة الأولى',p:30},{l:'الباقي على دفعات',p:70}]}};

/* ---------- الوحدات ---------- */
const U=[],UI={},T={};
function add(p,b,f,n,o,plan){
  const kind=o.kind||'شقة';
  const tk=o.tk||`${p}-${kind=='روف'?'R':'A'}${o.a}${o.fk}${o.r??''}`;
  const t=T[tk]||(T[tk]={key:tk,p,kind,a:o.a,r:o.r??null,fk:o.fk,fac:o.fac||FK[o.fk],pr:o.pr,note:o.note||'',baths:o.baths||null,units:[]});
  const id=`${p}-${b}-${f}-${n}`;
  const u={id,p,b,f,fo:o.row!=null?o.row:(f=='R'?99:f),n:String(n),i:o.i||0,lbl:o.lbl||'',t:tk,plan:plan||null};
  U.push(u);UI[id]=u;t.units.push(u);
}
/* سكن فيو 3 */
const svT121=[[1,215,6,'F',495000],[2,130,4,'F',290000],[3,127,4,'F',290000],[4,127,4,'F',290000],[5,108,4,'B',250000],[6,150,4,'B',325000]],
 svR121=[[1,206,4,'F',465000],[2,246,5,'F',499000],[3,175,4,'B',380000],[4,248,5,'F',565000]],
 svT122=[[1,114,3,'F',260000],[2,123,3,'F',270000],[3,114,3,'F',260000],[4,115,4,'B',260000],[5,115,4,'B',260000]],
 svR122=[[1,186,4,'F',425000],[2,200,4,'F',445000],[3,200,6,'B',435000]],
 svT125=[[1,140,5,'F',350000],[2,140,5,'F',350000],[3,140,5,'B',335000],[4,140,5,'B',335000]],
 svR125=[[1,288,7,'F',599000],[2,288,7,'F',599000]];
for(const [b,tp,rf,k] of [['121',svT121,svR121,'121'],['122',svT122,svR122,'122'],['123',svT122,svR122,'122'],['124',svT122,svR122,'122'],['125',svT125,svR125,'125']]){
  for(let f=1;f<=4;f++)for(const [n,a,r,fk,c] of tp)add('sv',b,f,n,{a,r,fk,pr:{cash:c},lbl:'شقة '+n},`plan-sv-${k}-t${n}`);
  for(const [n,a,r,fk,c] of rf)add('sv',b,'R',n,{kind:'روف',a,r,fk,pr:{cash:c},lbl:'ملحق '+n},`plan-sv-${k}-r${n}`);
}
/* إطلالة تاورز */
const itPr={136:{cash:476000,p50:519000,p30:529000},94:{cash:339000,p50:369000,p30:379000},114:{cash:340000,p50:389000,p30:399000},230:{cash:750000,p50:800000,p30:830000}};
const itT=[[1,136,4,'F'],[2,94,3,'F'],[3,94,3,'F'],[4,136,4,'F'],[5,114,3,'B'],[6,114,3,'B'],[7,114,3,'B'],[8,114,3,'B']];
for(const tw of ['C','D']){
  for(let f=1;f<=11;f++)for(const [n,a,r,fk] of itT)add('it',tw,f,n,{a,r,fk,pr:itPr[a],lbl:'شقة 0'+n,note:a==114?'قابلة للفصل: استوديو + شقة غرفتين':''},`plan-it-${tw}-t0${n}`);
  for(const n of [3,4])add('it',tw,12,n,{a:230,r:5,fk:'B',pr:itPr[230],lbl:'شقة 0'+n},`plan-it-${tw}-f0${n}`);
  add('it',tw,'R',1,{kind:'روف',a:261,fk:'F',pr:{cash:800000,p50:820000,p30:850000},lbl:'روف أمامي'},null);
  add('it',tw,'R',2,{kind:'روف',a:195,fk:'B',tk:'it-R195B-'+tw,pr:tw=='C'?{cash:650000,p50:680000,p30:700000}:{cash:650000,p50:800000,p30:830000},lbl:'روف خلفي'},null);
}
/* نيو هيلز - عمارة 126 */
const nhPr={F176:{cash:720000,wafi:799000},F88:{cash:375000,wafi:416700},P88:{cash:365000,wafi:405500},B88:{cash:355000,wafi:394500}};
for(let f=1;f<=4;f++){
  add('nh','126',f,'1',{a:176,r:5,fk:'F',fac:'أمامية على شارع 42م',pr:nhPr.F176,lbl:'شقة 1'},'plan-nh-176');
  add('nh','126',f,'a',{a:88,r:2,fk:'F',fac:'أمامية على شارع 42م',pr:nhPr.F88,lbl:'88 أمامية'},'plan-nh-88');
  for(const i of [1,2,3])add('nh','126',f,'p'+i,{a:88,r:2,fk:'P',fac:'على ممر المشاة',pr:nhPr.P88,lbl:'88 ممر '+i},'plan-nh-88');
  for(const i of [1,2])add('nh','126',f,'b'+i,{a:88,r:2,fk:'B',fac:'خلفية على اللاندسكيب',pr:nhPr.B88,lbl:'88 خلفية '+i},'plan-nh-88');
}
add('nh','126','R','1',{kind:'روف',a:195,fk:'F',fac:'أمامية على شارع 42م',pr:{cash:650506,wafi:722785},lbl:'روف 195'},null);
add('nh','126','R','2',{kind:'روف',a:152,fk:'B',fac:'على اللاندسكيب',pr:{cash:494910,wafi:549900},lbl:'روف 152'},null);
/* إنارة الربوة */
const rbM=[[2,99,'F','أمامية',289000,345450,'مدخلان: للصالة وللمجلس'],[3,108,'F','أمامية وغربية',299000,366450],[4,108,'B','خلفية وغربية',280000,341250],[5,99,'B','خلفية',270000,325500,'مدخلان: للصالة وللمجلس'],[6,110,'B','خلفية وشرقية',285000,346500]];
for(let f=1;f<=4;f++)for(const [m,a,fk,fac,c,i24,note] of rbM)add('rb','A',f,'m'+m,{a,r:3,fk,fac,tk:'rb-m'+m,pr:{cash:c,i24},note,baths:3,lbl:'نموذج '+m},'plan-rb-m'+m);
/* الموسى فيو: العدد من كشف الأسعار (20 وحدة)، والأدوار ما وردت فيه */
const msT=[['94B',94,3,'B',270000,290000,3],['94F',94,3,'F',287000,310000,4],['120B',120,4,'B',319680,330000,3],['120F',120,4,'F',333720,350000,3],['150B',150,5,'B',362880,390000,3],['150F',150,5,'F',396000,410000,4]];
msT.forEach(([k,a,r,fk,c,i24,cnt],row)=>{for(let i=1;i<=cnt;i++)add('ms','A',0,k+i,{a,r,fk,pr:{cash:c,i24},lbl:'رقم '+i,row,i},null)});
{const cnt={};for(const t of Object.values(T)){const k=`${t.p}|${t.kind}|${t.a}|${t.fk}`;cnt[k]=(cnt[k]||0)+1}
 for(const t of Object.values(T))if(cnt[`${t.p}|${t.kind}|${t.a}|${t.fk}`]>1){const b=t.units[0];t.tag=b.p=='it'?'برج '+b.b:'عمارة '+b.b}}

/* ---------- الحالة ---------- */
const DEF={phone:'012 510 1164',fal:'…………',ad:'',wafi:{}};
const S={st:{},prices:{},cfg:{...DEF,wafi:{}},sched:{},live:false,editing:false,who:'',f:{p:'all',r:'all',fk:'all',kind:'all',max:0,only:true,sort:'pa'},bld:{}};
try{S.who=localStorage.getItem('alsami_store_who')||''}catch(e){}
S.cached=0;/* وقت آخر حالة محفوظة على الجهاز، تنعرض لين توصل الحالة الحية */
const known=()=>S.live||!!S.cached;
const stOf=u=>{const x=S.st[u.id];return x&&(x.s==='r'||x.s==='s')?x.s:'a'};
const isAv=u=>stOf(u)==='a';
const price=t=>({...t.pr,...(S.prices[t.key]||{})});
const typeOf=u=>T[u.t];
const avail=t=>t.units.filter(isAv);
const wafiNo=(p,u)=>{const w=S.cfg.wafi||{};if(u&&w[p.id+'-'+u.b])return w[p.id+'-'+u.b];return w[p.id]!=null?w[p.id]:(p.wafi||'')};
const sched=(p,k)=>{const o=S.sched[p.id]||{};const x=Object.prototype.hasOwnProperty.call(o,k)?o[k]:(DEFSCHED[p.id]||{})[k];return Array.isArray(x)&&x.length?x:null};
const steps=(p,k,total)=>{const sc=sched(p,k);return sc?sc.map(x=>({l:x.l,p:+x.p,v:Math.round(total*(+x.p)/100)})):null};
const flName=u=>{const p=P[u.p];if(p.nf)return '';return u.f=='R'?(p.roof=='الأخير'?'الدور الأخير':p.roof):'الدور '+u.f};
const bName=u=>u.p=='it'?'برج '+u.b:(u.p=='rb'||u.p=='ms')?'':'عمارة '+u.b;
const where=u=>[bName(u),flName(u)].filter(Boolean).join(' · ');
const uName=u=>{const t=typeOf(u);return P[u.p].nf?`${t.a} م² ${FK[t.fk]} · ${u.lbl}`:`${where(u)} · ${u.lbl}`};
const minCash=pid=>Math.min(...Object.values(T).filter(t=>t.p==pid).map(t=>price(t).cash));
function floorsTxt(us){
  if(!us.length||P[us[0].p].nf)return '';
  const p=P[us[0].p],nums=[...new Set(us.filter(u=>u.f!='R').map(u=>u.f))].sort((a,b)=>a-b),roof=us.some(u=>u.f=='R');
  const parts=[];for(let i=0;i<nums.length;){let j=i;while(j+1<nums.length&&nums[j+1]==nums[j]+1)j++;parts.push(j>i?`${nums[i]} إلى ${nums[j]}`:`${nums[i]}`);i=j+1}
  const fl=nums.length?(nums.length==1?'الدور ':'الأدوار ')+parts.join('، '):'';
  const rf=roof?(p.roof=='الأخير'?'الدور الأخير':p.roof):'';
  return [fl,rf].filter(Boolean).join(' و');
}
function bestInst(t){const p=P[t.p],pr=price(t);const o=p.pay.filter(o=>o.k!='cash'&&pr[o.k]!=null);if(!o.length)return null;
  const lo=o.reduce((a,b)=>pr[a.k]<=pr[b.k]?a:b);return {o:lo,v:pr[lo.k]}}
/* أقل دفعة أولى معروفة النسبة */
function downHook(t){const p=P[t.p],pr=price(t);let best=null;
  for(const o of p.pay){if(o.k=='cash'||pr[o.k]==null)continue;const st=steps(p,o.k,pr[o.k]);if(st&&(!best||st[0].p<best.p))best={p:st[0].p,v:st[0].v,o}}
  return best}
/* الدفعات لكل نظام: الإجمالي، والنسب وقيمها */
function payPlansFor(u){
  const t=typeOf(u),p=P[u.p],pr=price(t),bi=bestInst(t),out=[];
  for(const o of p.pay){const v=pr[o.k];if(v==null)continue;
    if(o.k=='cash'){out.push({k:o.k,l:o.l,v,steps:null,sub:'100% دفعة واحدة'+(bi&&bi.v>v?` · توفّر ${fmt(bi.v-v)} ريال`:'')});continue}
    const st=steps(p,o.k,v);
    out.push({k:o.k,l:o.l,v,steps:st,sub:st?'':(o.k=='wafi'?'عبر منصة وافي · النسب حسب جدول العقد':'على سنتين حسب كشف الأسعار')})}
  return out;
}

/* ---------- الاتصال بالخدمة ---------- */
async function api(path,opt={}){
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),opt.timeout||90000);
  try{
    const r=await fetch(API+path,{method:opt.method||'GET',headers:opt.body?{'Content-Type':'application/json'}:{},body:opt.body?JSON.stringify(opt.body):undefined,signal:ctl.signal,cache:'no-store'});
    if(r.status===204)return null;
    const j=await r.json().catch(()=>({}));
    if(!r.ok)throw Object.assign(new Error(j.error||('HTTP '+r.status)),{status:r.status});
    return j;
  }finally{clearTimeout(tm)}
}
let ver=null,loading=null,retryT=0,fails=0,lastOk=0;
function apply(j){
  S.st=j.units||{};S.prices=j.prices||{};S.sched=j.sched||{};
  const c=j.settings||{};S.cfg={...DEF,...c,wafi:{...(c.wafi||{})}};
  ver=j.v||null;
}
/* آخر حالة وصلت تنحفظ على الجهاز، عشان تطلع فوراً في الفتحة الجاية لين تصحى الخدمة */
const CK='alsami_store_state_v1';
function saveCache(j){try{localStorage.setItem(CK,JSON.stringify({t:Date.now(),j}))}catch(e){}}
function readCache(){try{const c=JSON.parse(localStorage.getItem(CK)||'null');if(c&&c.j&&c.t&&Date.now()-c.t<14*864e5)return c}catch(e){}return null}
function ago(t){const m=Math.max(0,Math.round((Date.now()-t)/60000)),h=Math.round(m/60),d=Math.round(m/1440);
  const n=(v,one,two,few,many)=>v==1?one:v==2?two:v<=10?v+' '+few:v+' '+many;
  return m<1?'قبل لحظات':m<60?'قبل '+n(m,'دقيقة','دقيقتين','دقائق','دقيقة'):m<1440?'قبل '+n(h,'ساعة','ساعتين','ساعات','ساعة'):'قبل '+n(d,'يوم','يومين','أيام','يوم')}
function load(force){
  if(loading)return loading;
  clearTimeout(retryT);
  const wake=setTimeout(()=>{if(!S.live)setNote(S.cached?`المعروض آخر حالة محفوظة على جهازك (${ago(S.cached)})، ونحدّثها الحين…`:'نجهّز حالة الشقق… أول فتح بعد فترة هدوء ياخذ حتى دقيقة')},3000);
  loading=(async()=>{
    try{const j=await api('/api/state'+(ver&&!force?'?v='+encodeURIComponent(ver):''));
      const first=!S.live;S.live=true;S.cached=0;fails=0;lastOk=Date.now();setNote('');
      if(j){apply(j);saveCache(j);rerender()}else if(first)rerender();
      if(sh.u&&$('#shareM').classList.contains('on'))makePost();
    }catch(e){fails++;
      const why=e.status===503?'خدمة الحالة ما وصلت لقاعدة البيانات':'ما قدرنا نوصل لخدمة الحالة';
      if(!S.live){
        setNote(S.cached?`${why}. المعروض آخر حالة محفوظة على جهازك (${ago(S.cached)})، ونعيد المحاولة تلقائياً`:`${why} الحين، ونعيد المحاولة تلقائياً`);
        retryT=setTimeout(()=>load(true),Math.min(5000*fails,20000));
      }else if(fails>=3)setNote(`آخر تحديث للحالة ${ago(lastOk)}، ونحاول نتصل بخدمة الحالة`);
    }
    finally{clearTimeout(wake);loading=null}
  })();
  return loading;
}
/* الحفظ ما يصير على حالة قديمة: لازم توصل الحالة الحية أول */
function needLive(){if(S.live)return true;toast('لحظة، نجيب آخر حالة من الخدمة قبل الحفظ');load(true);return false}

/* ---------- واجهة ---------- */
const view=$('#view');
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2800)}
function waLink(text){return 'https://wa.me/?text='+encodeURIComponent(text)}
function setNote(m){const n=$('#note');n.textContent=m||'';n.style.display=m?'block':'none'}
function cardImg(t){const p=P[t.p];if(!p.photos.length)return '';const i=Object.keys(T).filter(k=>T[k].p==t.p).indexOf(t.key);return p.photos[(t.kind=='روف'&&p.roofPhoto)?p.photos.indexOf(p.roofPhoto):i%Math.min(4,p.photos.length)]}
function noPhoto(p){return `<div style="position:absolute;inset:0;background:var(--navy) repeating-linear-gradient(-53.55deg,rgba(255,255,255,.05) 0 2px,transparent 2px 26px);display:grid;place-items:center;color:#fff"><div style="text-align:center"><img src="img/icon-white.svg" alt="" style="height:64px;opacity:.9"><div style="font-weight:800;font-size:22px;margin-top:8px">${esc(p.name)}</div></div></div>`}
function instLine(t){const h=downHook(t);if(h)return `<div class="inst">أو دفعة أولى <b class="num">${h.p}%</b> = <b class="num">${fmt(h.v)}</b> ريال</div>`;
  const bi=bestInst(t);return bi?`<div class="inst">أو <b class="num">${fmt(bi.v)}</b> ${esc(bi.o.l)}</div>`:''}

function typeCard(t){
  const p=P[t.p],pr=price(t),av=avail(t),ph=cardImg(t),firstU=(av[0]||t.units[0]),w=wafiNo(p),ft=floorsTxt(known()?av:t.units);
  const full=t.units.every(u=>stOf(u)==='s')?'مباعة بالكامل':'محجوزة بالكامل';
  return `<article class="card">
  <div class="ph">${ph?`<img class="m" src="${sm(ph)}" alt="${esc(p.name)}" loading="lazy">`:noPhoto(p)}
   <span class="tag">${esc(p.name)}</span>${w?`<span class="lic">وافي ${esc(w)}</span>`:''}
   ${firstU.plan?`<span class="pl"><img src="${pimg(firstU.plan)}" alt="مخطط" loading="lazy"></span>`:''}</div>
  <div class="cb">
   <div class="pr"><b>${fmt(pr.cash)}</b><small>ريال كاش</small></div>
   ${instLine(t)}
   <h3>${esc(t.kind)} ${t.a} م²${t.tag?' · '+esc(t.tag):''} · ${esc(t.fac)}</h3>
   <ul class="meta">${t.r?`<li>${roomsTxt(t.r)}</li>`:''}${t.baths?`<li>${t.baths} حمامات</li>`:''}${t.note?`<li>${esc(t.note)}</li>`:''}</ul>
   <p class="loc">${esc(p.pill)}</p>
   ${known()?(av.length?`<p class="av">${av.length} متاحة${ft?' · '+esc(ft):''}</p>`:`<p class="av none">${full}</p>`):`<p class="av">${countTxt(t.units.length)}${ft?' · '+esc(ft):''}</p>`}
   <div class="acts"><a class="btn" href="#u-${firstU.id}">التفاصيل</a>${av.length||!known()?`<button class="btn pri" data-share="${firstU.id}">مشاركة مع عميل</button>`:''}</div>
  </div></article>`;
}
function projCard(p){
  const ts=Object.values(T).filter(t=>t.p==p.id),us=U.filter(u=>u.p==p.id),av=us.filter(isAv).length;
  const lo=Math.min(...ts.map(t=>price(t).cash)),w=wafiNo(p);
  return `<article class="card pcard"><div class="ph">${p.photos.length?`<img class="m" src="${sm(p.photos[0])}" alt="${esc(p.name)}" loading="lazy">`:noPhoto(p)}${w?`<span class="lic">ترخيص وافي ${esc(w)}</span>`:''}</div>
  <div class="cb"><h3>${esc(p.name)}</h3><p class="loc">${esc(p.pill)}</p>
  <div class="pr"><small>تبدأ من</small><b>${fmt(lo)}</b><small>ريال</small></div>
  <p class="av">${known()?av+' متاحة من '+us.length:us.length+' شقة'} · ${p.pay.map(o=>o.l).join(' · ')}</p>
  <div class="acts"><a class="btn pri" href="#p-${p.id}">صفحة المشروع</a></div></div></article>`;
}

function renderHome(){
  const f=S.f,ts=Object.values(T).filter(t=>{
    const pr=price(t);
    if(f.p!='all'&&t.p!=f.p)return false;
    if(f.kind!='all'&&t.kind!=f.kind)return false;
    if(f.fk!='all'&&t.fk!=f.fk)return false;
    if(f.r!='all'){if(t.r==null)return false;if(f.r=='5'?t.r<5:t.r!=+f.r)return false}
    if(f.max&&pr.cash>f.max)return false;
    if(f.only&&known()&&!avail(t).length)return false;
    return true});
  ts.sort((a,b)=>f.sort=='pd'?price(b).cash-price(a).cash:f.sort=='ad'?b.a-a.a:price(a).cash-price(b).cash);
  const allAv=U.filter(isAv).length;
  const chips=(k,opts)=>opts.map(([v,l])=>`<button class="chip" data-f="${k}" data-v="${v}" aria-pressed="${S.f[k]==v}">${l}</button>`).join('');
  view.innerHTML=`
  <section class="hero"><img class="bg" src="${big('it-sunset')}" alt="">
   <div class="wrap"><h1><span>تملّك شقتك في جدة</span><span>بخطة دفع تناسبك</span></h1>
    <p>مشاريع سكنية مختارة من السامي العقارية بأسعار معلنة، كاش أو تقسيط، وكل شقة بدورها ومخططها وحالتها.</p>
    <span class="slog">حيث يلتقي السمو بالعمران</span>
    <div class="stats"><div><b class="num">${PJ.length}</b><span>مشاريع</span></div>${known()?`<div><b class="num">${allAv}</b><span>شقة متاحة الآن</span></div>`:`<div><b class="num">${U.length}</b><span>شقة</span></div>`}<div><b class="num">${fmt(Math.min(...Object.values(T).map(t=>price(t).cash)))}</b><span>أقل سعر بالريال</span></div></div>
   </div></section>
  <div class="wrap">
   <div class="search" id="filters">
    <div class="frow chips"><span>المشروع</span>${chips('p',[['all','الكل'],...PJ.map(p=>[p.id,p.name])])}</div>
    <div class="frow chips"><span>الغرف</span>${chips('r',[['all','الكل'],['2','2'],['3','3'],['4','4'],['5','5+']])}</div>
    <div class="frow chips"><span>الإطلالة</span>${chips('fk',[['all','الكل'],['F','أمامية'],['B','خلفية'],['P','ممر مشاة']])}</div>
    <div class="frow chips"><span>النوع</span>${chips('kind',[['all','الكل'],['شقة','شقق'],['روف','روف وملاحق']])}</div>
    <div class="frow"><span>السعر</span><select id="fMax" aria-label="أعلى سعر">${[[0,'أي سعر'],[300000,'حتى 300 ألف'],[400000,'حتى 400 ألف'],[500000,'حتى 500 ألف'],[650000,'حتى 650 ألف'],[900000,'حتى 900 ألف']].map(([v,l])=>`<option value="${v}" ${S.f.max==v?'selected':''}>${l}</option>`).join('')}</select>
     <select id="fSort" aria-label="الترتيب"><option value="pa" ${S.f.sort=='pa'?'selected':''}>الأقل سعراً</option><option value="pd" ${S.f.sort=='pd'?'selected':''}>الأعلى سعراً</option><option value="ad" ${S.f.sort=='ad'?'selected':''}>الأكبر مساحة</option></select>
     ${known()?`<label class="only"><input type="checkbox" id="fOnly" ${S.f.only?'checked':''}> المتاح فقط</label>`:''}</div>
   </div>
   <div class="bar"><b>${ts.length} نوع شقة</b><span class="small">اضغط «مشاركة مع عميل» يطلع لك بوست جاهز للإرسال</span></div>
   <div class="grid">${ts.map(typeCard).join('')||'<p class="empty">ما فيه شقق بهذي الفلاتر.</p>'}</div>
  </div>
  <section class="sec" id="projSec"><div class="wrap"><h2>المشاريع</h2><p class="lead">كل مشروع بصفحته: الصور، الأدوار والشقق المتاحة، أنظمة الدفع والترخيص.</p>
   <div class="grid">${PJ.map(projCard).join('')}</div></div></section>`;
}

function gallery(items){
  return `<div class="galw"><div class="gal" tabindex="0">${items.map(i=>i.plan?`<figure class="planfig"><img src="${pimg(i.plan)}" alt="مخطط الشقة" loading="lazy"></figure>`:`<figure><img src="${big(i.ph)}" alt="" loading="lazy"></figure>`).join('')}</div>
  ${items.length>1?`<button class="nav prev" data-g="-1" aria-label="السابق">›</button><button class="nav next" data-g="1" aria-label="التالي">‹</button>`:''}</div>`;
}
function wafiHTML(p){
  const per=[...new Set(U.filter(u=>u.p==p.id).map(u=>u.b))].map(b=>[b,wafiNo(p,{b})]),uniq=[...new Set(per.map(x=>x[1]))];
  if(uniq.length==1&&!uniq[0])return '<span>رقم ترخيص وافي لهذا المشروع لم يُضف بعد</span>';
  if(uniq.length==1)return `ترخيص البيع على الخارطة (وافي): <b class="num">${esc(uniq[0])}</b>${p.wafiTo&&uniq[0]==p.wafi?` <span>ساري حتى ${arDate(p.wafiTo)}</span>`:''}`;
  return 'تراخيص وافي: '+per.map(([b,w])=>`${esc(p.bl)} ${esc(b)} <b class="num">${esc(w||'—')}</b>`).join(' · ');
}
function payPlansHTML(p){
  const notes={cash:'دفع قيمة الشقة كاملة (100%)، وهو أقل سعر في الكشف.',wafi:'تقسيط عبر منصة وافي للبيع على الخارطة، والنسب حسب جدول العقد.',i24:'سداد على سنتين حسب كشف الأسعار.'};
  return `<div class="plans">${p.pay.map(o=>{const sc=o.k=='cash'?null:sched(p,o.k);
    return `<div class="plan"><b>${esc(o.l)}</b><p>${sc?sc.map(x=>`${esc(x.l)} ${+x.p}%`).join(' · '):(notes[o.k]||'')}</p></div>`}).join('')}${p.pay.length==1?'<div class="plan"><b>خيارات السداد</b><p>اسأل عن خيارات السداد المتاحة لهذا المشروع.</p></div>':''}</div>`;
}
function stackHTML(p){
  const blds=[...new Set(U.filter(u=>u.p==p.id).map(u=>u.b))];
  const b=S.bld[p.id]&&blds.includes(S.bld[p.id])?S.bld[p.id]:blds[0];
  const us=U.filter(u=>u.p==p.id&&u.b==b),fls=[...new Set(us.map(u=>u.fo))].sort((a,c)=>p.nf?a-c:c-a);
  const lg=known()?'<span><i style="background:var(--blue)"></i>متاحة</span><span><i style="background:var(--resbg);border:1.5px solid var(--res)"></i>محجوزة</span><span><i style="background:var(--soldbg);border:1.5px solid var(--sold)"></i>مباعة</span>':'<span>حالة الشقق تتحمّل…</span>';
  return `<div class="stack">
   ${blds.length>1?`<div class="btabs">${blds.map(x=>`<button class="chip" data-bld="${x}" aria-pressed="${x==b}">${esc(p.bl)} ${x}</button>`).join('')}</div>`:''}
   <div class="legend">${lg}<span>السعر كاش (K = ألف ريال)</span>${p.nf?'<span>الدور يتحدد عند الحجز</span>':''}</div>
   <div class="scroll"><div class="floors">${fls.map(fo=>{const row=us.filter(u=>u.fo==fo),u0=row[0],t0=typeOf(u0);
     const lab=p.nf?`${t0.a} م²<br>${esc(FK[t0.fk])}`:esc(flName(u0));
     return `<div class="floor"><div class="fl">${lab}${S.editing?`<button data-floor="${p.id}|${b}|${fo}">${row.every(u=>stOf(u)==='r')?'إتاحة الكل':'حجز الكل'}</button>`:''}</div><div class="cells">${row.map(u=>{const t=typeOf(u),s=stOf(u);
       return `<a class="cell ${known()?(s=='a'?'':s):'u'}" href="#u-${u.id}" data-unit="${u.id}"><span>${esc(u.lbl)}</span><small>${t.a} م² · ${esc(FK[t.fk]||'')}</small><b>${known()&&s!='a'?ST[s]:Math.round(price(t).cash/1000)+'K'}</b></a>`}).join('')}</div></div>`}).join('')}</div></div>
  </div>`;
}
function renderProject(p){
  const ts=Object.values(T).filter(t=>t.p==p.id).sort((a,b)=>price(a).cash-price(b).cash),us=U.filter(u=>u.p==p.id),av=us.filter(isAv).length;
  const lo=Math.min(...ts.map(t=>price(t).cash)),hi=Math.max(...ts.map(t=>price(t).cash));
  const cheapT=ts.find(t=>avail(t).length)||ts[0],cheapU=avail(cheapT)[0]||cheapT.units[0];
  const items=p.photos.map(ph=>({ph}));
  view.innerHTML=`<div class="wrap">
  <div class="crumb"><a href="#home">المتجر</a> › ${esc(p.name)}</div>
  ${items.length?gallery(items):`<div style="position:relative;aspect-ratio:16/7;border-radius:20px;overflow:hidden">${noPhoto(p)}</div>`}
  <div class="ttl"><div><h1>${esc(p.name)}</h1><span class="pill">${esc(p.pill)}</span></div><button class="btn pri" data-share="${cheapU.id}">مشاركة مع عميل</button></div>
  <p style="max-width:60em">${esc(p.line)}</p>
  <div class="licbox">${wafiHTML(p)} · رخصة فال: <b class="num">${esc(S.cfg.fal)}</b></div>
  <div class="kpis"><div><b>${us.length}</b><span>شقة في المتجر</span></div>${known()?`<div><b>${av}</b><span>متاحة الآن</span></div>`:''}<div><b>${fmt(lo)}</b><span>أقل سعر كاش</span></div><div><b>${fmt(hi)}</b><span>أعلى سعر كاش</span></div><div><b>${Math.min(...ts.map(t=>t.a))} إلى ${Math.max(...ts.map(t=>t.a))}</b><span>المساحات م²</span></div></div>
  <section class="sec" style="padding-top:8px"><h2>نظام الدفع</h2><p class="lead">الخيارات المعتمدة في كشف أسعار المشروع.</p>${payPlansHTML(p)}</section>
  <section class="sec" style="padding-top:0"><h2>${p.nf?'الشقق':'الأدوار والشقق'}</h2><p class="lead">${S.editing?'وضع التحديث شغّال: اضغط أي شقة وغيّر حالتها.':'كل مربع شقة: اضغطه تفتح صفحتها وتشاركها مع عميل.'}</p><div id="stack">${stackHTML(p)}</div></section>
  <section class="sec" style="padding-top:0"><h2>أنواع الشقق والأسعار</h2>
   <div class="box scroll"><table class="types"><thead><tr><th>النوع</th><th>المساحة</th><th>الغرف</th><th>الإطلالة</th>${p.pay.map(o=>`<th>${esc(o.l)}</th>`).join('')}${known()?'<th>المتاح</th>':''}</tr></thead>
   <tbody>${ts.map(t=>{const pr=price(t);return `<tr><td><a href="#u-${(avail(t)[0]||t.units[0]).id}">${esc(t.kind)}${t.tag?' · '+esc(t.tag):''}</a></td><td><b>${t.a}</b> م²</td><td>${t.r?roomsTxt(t.r):'—'}</td><td>${esc(t.fac)}</td>${p.pay.map(o=>`<td><b>${fmt(pr[o.k])}</b></td>`).join('')}${known()?`<td><b>${avail(t).length}</b> / ${t.units.length}</td>`:''}</tr>`}).join('')}</tbody></table></div></section>
  <div class="two">
   ${p.feats.length?`<div class="box"><h3>المزايا</h3><div class="tags">${p.feats.map(x=>`<span>${esc(x)}</span>`).join('')}</div></div>`:''}
   ${p.warr.length?`<div class="box"><h3>الضمانات</h3><div class="tags">${p.warr.map(x=>`<span>${esc(x)}</span>`).join('')}</div></div>`:''}
   ${p.near.length?`<div class="box"><h3>الموقع</h3><ul class="near">${p.near.map(([n,d])=>`<li>${esc(n)}${d?`<b>${esc(d)}</b>`:''}</li>`).join('')}</ul>${p.services?`<p class="small" style="margin-top:10px">الخدمات حول المشروع: ${p.services.join('، ')}</p>`:''}</div>`:''}
  </div></div>`;
}

function payDetail(u){
  return payPlansFor(u).map(r=>`<div class="po"><div class="h"><span>${esc(r.l)}</span><b>${fmt(r.v)} ريال</b></div>${r.sub?`<p>${esc(r.sub)}</p>`:''}${r.steps?`<ul class="steps">${r.steps.map(x=>`<li><span>${esc(x.l)} ${x.p}%</span><b>${fmt(x.v)} ريال</b></li>`).join('')}</ul>`:''}</div>`).join('');
}
function calcHTML(u){
  const t=typeOf(u),p=P[u.p],pr=price(t),opts=p.pay.filter(o=>o.k!='cash'&&o.k!='wafi'&&pr[o.k]!=null);
  if(!opts.length)return '';
  return `<div class="box" style="margin-top:14px"><h3>حاسبة الأقساط</h3><div class="calc" id="calc" data-u="${u.id}">
   <label>النظام<select id="cPlan">${opts.map(o=>`<option value="${o.k}">${esc(o.l)}</option>`).join('')}</select></label>
   <label>الدفعة الأولى %<input id="cDown" type="number" min="0" max="90" step="5" inputmode="numeric"></label>
   <label>عدد الأشهر<input id="cMon" type="number" min="1" max="60" inputmode="numeric"></label>
   <output id="cOut"></output></div><p class="small">حساب تقريبي للتوضيح، والجدول النهائي حسب العقد.</p></div>`;
}
function runCalc(){
  const c=$('#calc');if(!c)return;const u=UI[c.dataset.u],t=typeOf(u),p=P[u.p],pr=price(t);
  const o=p.pay.find(o=>o.k==$('#cPlan').value),tot=pr[o.k],sc=sched(p,o.k);
  const d=$('#cDown'),m=$('#cMon');
  if(!d.dataset.touched)d.value=sc?+sc[0].p:0; if(!m.dataset.touched)m.value=o.m||12;
  const dn=tot*(Math.min(90,Math.max(0,+d.value||0))/100),mo=Math.max(1,+m.value||1);
  $('#cOut').innerHTML=`الإجمالي <b>${fmt(tot)}</b><br>الدفعة الأولى <b>${fmt(dn)}</b><br>القسط الشهري تقريباً <b>${fmt((tot-dn)/mo)}</b>`;
}
function renderUnit(u){
  const t=typeOf(u),p=P[u.p],pr=price(t),s=stOf(u),x=S.st[u.id],w=wafiNo(p,u);
  const items=[...(u.plan?[{plan:u.plan}]:[]),...p.photos.map(ph=>({ph}))];
  view.innerHTML=`<div class="wrap">
  <div class="crumb"><a href="#home">المتجر</a> › <a href="#p-${p.id}">${esc(p.name)}</a> › ${esc(uName(u))}</div>
  <div class="uhead">
   <div>${items.length?gallery(items):`<div style="position:relative;aspect-ratio:16/10;border-radius:20px;overflow:hidden">${noPhoto(p)}</div>`}</div>
   <div>
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${known()?`<span class="status ${s=='a'?'':s}">${ST[s]}</span>`:'<span class="status u">الحالة تتحمّل…</span>'}<span class="pill">${esc(p.name)} · ${esc(p.pill)}</span></div>
    <h1 style="font-size:clamp(28px,5vw,40px);font-weight:800;margin:12px 0 6px">${esc(t.kind)} ${t.a} م² ${t.r?'· '+roomsTxt(t.r):''}</h1>
    <div class="small" style="font-size:16px">${esc(uName(u))} · ${esc(t.fac)}</div>
    <div style="margin:16px 0 4px" class="small">السعر كاش</div><div class="bigp">${fmt(pr.cash)} <span style="font-size:22px">ريال</span></div>
    <div class="specs"><div><span>النوع</span><b>${esc(t.kind)}</b></div><div><span>المساحة</span><b class="num">${t.a} م²</b></div>${t.r?`<div><span>الغرف</span><b>${roomsTxt(t.r)}</b></div>`:''}${t.baths?`<div><span>الحمامات</span><b>${t.baths}</b></div>`:''}<div><span>الإطلالة</span><b>${esc(t.fac)}</b></div><div><span>الموقع</span><b>${esc(where(u)||p.dist)}</b></div></div>
    ${t.note?`<p style="font-weight:700">${esc(t.note)}</p>`:''}
    <div style="display:flex;gap:10px;flex-wrap:wrap">${s=='a'||!known()?`<button class="btn pri" data-share="${u.id}" style="flex:1 1 200px">مشاركة مع عميل</button>`:''}<a class="btn" style="flex:1 1 140px" href="${waLink(caption(u,true))}">نص واتساب</a></div>
    <div class="box edit" style="margin-top:14px"><h3>تحديث الشقة</h3>
     <button class="btn pri" data-stm="${u.id}" style="width:100%">تغيير الحالة (${known()?ST[s]:'…'})</button>
     ${x&&x.note?`<p class="small">ملاحظة: ${esc(x.note)}</p>`:''}${x&&x.at?`<p class="small">آخر تحديث ${esc(when(x.at))}${x.by?' · '+esc(x.by):''}</p>`:''}
     <div class="form" style="margin-top:12px"><b class="small">أسعار هذا النوع (تتغير لكل الشقق المشابهة في المشروع)</b>
      ${p.pay.map(o=>`<label>${esc(o.l)}<input data-pk="${o.k}" inputmode="numeric" value="${pr[o.k]??''}"></label>`).join('')}
      <button class="btn" id="savePr" data-type="${t.key}">حفظ الأسعار</button></div></div>
   </div>
  </div>
  <section class="sec"><div class="two"><div class="box"><h3>نظام الدفع</h3><div class="payo">${payDetail(u)}</div>${p.pay.length==1?'<p class="small" style="margin-top:10px">اسأل عن خيارات السداد المتاحة.</p>':''}${calcHTML(u)}</div>
   <div class="box"><h3>الترخيص</h3><div class="licbox" style="background:transparent;padding:0">${w?`ترخيص البيع على الخارطة (وافي): <b class="num">${esc(w)}</b>`:'<span>رقم ترخيص وافي لم يُضف بعد</span>'}</div><p class="small">رخصة فال: <b class="num">${esc(S.cfg.fal)}</b>${S.cfg.ad?` · ترخيص الإعلان: <b class="num">${esc(S.cfg.ad)}</b>`:''}</p>
   ${p.warr.length?`<h3 style="margin-top:14px">الضمانات</h3><div class="tags">${p.warr.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}
   <p style="margin-top:14px"><a class="btn" href="#p-${p.id}">كل شقق ${esc(p.name)}</a></p></div></div></section></div>`;
  runCalc();
}
function kvName(k){
  if(k==='settings')return 'الإعدادات';
  if(k.startsWith('sched:')){const p=P[k.slice(6)];return 'نسب الدفعات'+(p?' · '+p.name:'')}
  if(k.startsWith('price:')){const t=T[k.slice(6)];return t?`أسعار ${t.kind} ${t.a} م² · ${P[t.p].name}`:'الأسعار'}
  return k;
}
async function renderLog(){
  view.innerHTML=`<div class="wrap"><div class="crumb"><a href="#home">المتجر</a> › سجل التحديثات</div><div class="ttl"><h1>سجل التحديثات</h1></div>
   <p class="small">كل تغيير في حالة الشقق والأسعار والإعدادات، بالوقت والاسم المكتوب في خانة «اسمك».</p><div class="box scroll" id="logBox"><p class="small">يتحمّل…</p></div></div>`;
  try{const j=await api('/api/log?limit=300');const rows=(j&&j.rows)||[];const box=$('#logBox');if(!box)return;
    box.innerHTML=rows.length?`<ul class="logl">${rows.map(r=>{const u=UI[r.unit_id];
      const lab=u?`<a href="#u-${u.id}">${esc(P[u.p].name)}</a> <small>${esc(uName(u))}</small>`:esc(kvName(r.unit_id));
      const ch=r.next==='edit'?'<span class="tagS a">تعديل</span>':`<span class="tagS ${esc(r.prev)}">${ST[r.prev]||esc(r.prev)}</span> ← <span class="tagS ${esc(r.next)}">${ST[r.next]||esc(r.next)}</span>`;
      return `<li><div class="t"><span>${esc(when(r.at))}</span><span>${esc(r.by_name||'بدون اسم')}</span></div><div class="u">${lab}</div><div class="c">${ch}</div>${r.note?`<div class="n">ملاحظة: ${esc(r.note)}</div>`:''}</li>`}).join('')}</ul>`:'<p class="small">ما فيه تحديثات للحين.</p>';
  }catch(e){const box=$('#logBox');if(box)box.innerHTML='<p class="small">تعذّر تحميل السجل، حدّث الصفحة بعد شوي.</p>'}
}

/* ---------- التوجيه ---------- */
function route(){
  const h=location.hash.slice(1);
  document.body.classList.toggle('editing',S.editing);
  if(h.startsWith('p-')&&P[h.slice(2)])renderProject(P[h.slice(2)]);
  else if(h.startsWith('u-')&&UI[h.slice(2)])renderUnit(UI[h.slice(2)]);
  else if(h==='log')renderLog();
  else renderHome();
  $('#footFal').textContent='رخصة فال: '+S.cfg.fal+(S.cfg.ad?' · ترخيص الإعلان: '+S.cfg.ad:'');
  $('#footPhone').textContent=S.cfg.phone;
}
function go(){route();const s=location.hash=='#projects'&&$('#projSec');if(s)s.scrollIntoView();else scrollTo(0,0)}
addEventListener('hashchange',go);
let pend=false;
function rerender(force){
  if(location.hash==='#log'&&!force)return;
  const a=document.activeElement;
  if(!force&&a&&view.contains(a)&&a.matches('input,textarea,select')){pend=true;return}
  pend=false;const y=scrollY;route();scrollTo(0,y)}
document.addEventListener('focusout',()=>{if(pend)setTimeout(()=>{if(pend)rerender()},0)});
function setEditing(on){
  S.editing=on;$('#owner').hidden=!on;$('#editBtn').setAttribute('aria-pressed',String(on));$('#whoIn').value=S.who;
  try{sessionStorage.setItem('alsami_store_edit',on?'1':'')}catch(e){}
  rerender(true);
  if(on&&!/^#(p-|u-)/.test(location.hash))toast('افتح صفحة المشروع واضغط على أي شقة تغيّر حالتها');
}

/* ---------- الأحداث ---------- */
let stU=null,stSel='a';
function openSt(u){if(!u)return;stU=u;const x=S.st[u.id],t=typeOf(u);stSel=stOf(u);
  $('#stT').textContent=P[u.p].name;$('#stSub').textContent=`${uName(u)} · ${t.kind} ${t.a} م²`;
  $$('#stSeg [data-st]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.st===stSel)));
  $('#stNote').value=(x&&x.note)||'';$('#stM').classList.add('on')}
document.addEventListener('click',async e=>{
  const el=e.target.closest('[data-f],[data-share],[data-bld],[data-floor],[data-stm],[data-st],[data-g],[data-close],#savePr,#cfgBtn,#cfSave,#editBtn,#editOff,#stSave,.cell');
  if(!el)return;
  if(el.dataset.f){S.f[el.dataset.f]=el.dataset.v;rerender(true);return}
  if(el.dataset.share){e.preventDefault();openShare(el.dataset.share);return}
  if(el.dataset.bld){const p=location.hash.slice(3);S.bld[p]=el.dataset.bld;$('#stack').innerHTML=stackHTML(P[p]);return}
  if(el.dataset.floor){
    if(el.dataset.ok!=='1'){const t0=el.textContent;el.dataset.ok='1';el.textContent='تأكيد؟';setTimeout(()=>{if(el.isConnected&&el.dataset.ok==='1'){el.dataset.ok='';el.textContent=t0}},3500);return}
    const [p,b,fo]=el.dataset.floor.split('|');const row=U.filter(u=>u.p==p&&u.b==b&&String(u.fo)==fo);const to=row.every(u=>stOf(u)==='r')?'a':'r';
    const ch=row.filter(u=>stOf(u)!==to);if(ch.length)await setStatus(ch,to,'');return}
  if(el.dataset.stm){openSt(UI[el.dataset.stm]);return}
  if(el.classList.contains('cell')&&S.editing){e.preventDefault();openSt(UI[el.dataset.unit]);return}
  if(el.dataset.st){stSel=el.dataset.st;$$('#stSeg [data-st]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));return}
  if(el.id=='stSave'){if(stU&&await setStatus([stU],stSel,$('#stNote').value.trim()))$('#stM').classList.remove('on');return}
  if(el.dataset.g){const g=el.closest('.galw').querySelector('.gal');g.scrollBy({left:(el.dataset.g=='1'?-1:1)*g.clientWidth,behavior:'smooth'});return}
  if(el.dataset.close!==undefined){el.closest('.modal').classList.remove('on');return}
  if(el.id=='savePr'){savePrices(el.dataset.type);return}
  if(el.id=='cfgBtn'){openCfg();return}
  if(el.id=='cfSave'){saveCfg();return}
  if(el.id=='editBtn'){setEditing(!S.editing);return}
  if(el.id=='editOff'){setEditing(false);return}
});
document.addEventListener('change',e=>{
  if(e.target.id=='fMax'){S.f.max=+e.target.value;rerender(true)}
  if(e.target.id=='fSort'){S.f.sort=e.target.value;rerender(true)}
  if(e.target.id=='fOnly'){S.f.only=e.target.checked;rerender(true)}
  if(e.target.id=='cPlan'){$('#cDown').dataset.touched='';$('#cMon').dataset.touched='';runCalc()}
});
document.addEventListener('input',e=>{
  if(e.target.id=='cDown'||e.target.id=='cMon'){e.target.dataset.touched='1';runCalc()}
  if(e.target.id=='whoIn'){S.who=e.target.value.trim();try{localStorage.setItem('alsami_store_who',S.who)}catch(_){}}
  if(e.target.closest('#shForm')&&e.target.id!='shUnit')schedulePost();
});
document.addEventListener('keydown',e=>{
  if(e.key=='Escape')$$('.modal.on').forEach(m=>m.classList.remove('on'));
  const g=e.target.closest&&e.target.closest('.gal');if(g&&(e.key=='ArrowLeft'||e.key=='ArrowRight')){e.preventDefault();g.scrollBy({left:(e.key=='ArrowLeft'?-1:1)*g.clientWidth,behavior:'smooth'})}
});
$$('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target==m)m.classList.remove('on')}));

/* ---------- الحفظ ---------- */
async function setStatus(us,s,note){
  if(!needLive())return false;
  const ids=us.map(u=>u.id),prev={};ids.forEach(id=>{prev[id]=S.st[id]});
  ids.forEach(id=>{if(s==='a')delete S.st[id];else S.st[id]={s,note:note||'',by:S.who,at:new Date().toISOString()}});rerender(true);
  try{await api('/api/units',{method:'POST',body:{ids,s,note:note||'',by:S.who}});
    toast(ids.length==1?`${uName(us[0])}: ${ST[s]}`:`${countTxt(ids.length)} صارت ${ST[s]}`);load(true);return true}
  catch(e){ids.forEach(id=>{if(prev[id])S.st[id]=prev[id];else delete S.st[id]});rerender(true);
    toast(e.status==429?'تحديثات كثيرة، انتظر دقيقة وجرّب':'ما انحفظ التحديث، جرّب مرة ثانية');return false}
}
async function savePrices(tk){
  const t=T[tk],o={};$$('[data-pk]').forEach(i=>{const v=+String(i.value).replace(/[^\d.]/g,'');if(v>0)o[i.dataset.pk]=Math.round(v)});
  if(!o.cash){toast('اكتب سعر الكاش');return}
  if(!needLive())return;
  try{await api('/api/price/'+encodeURIComponent(tk),{method:'PUT',body:{price:o,by:S.who}});S.prices[tk]=o;rerender(true);toast('انحفظت الأسعار لـ'+countTxt(t.units.length));load(true)}
  catch(e){toast('ما انحفظت الأسعار')}
}
function schedText(p,k){const sc=sched(p,k);return sc?sc.map(x=>`${x.l} | ${+x.p}`).join('\n'):''}
function openCfg(){
  $('#cfPhone').value=S.cfg.phone;$('#cfFal').value=S.cfg.fal;$('#cfAd').value=S.cfg.ad||'';
  $('#cfWafi').innerHTML=PJ.map(p=>`<label>ترخيص وافي · ${esc(p.name)}<input data-wafi="${p.id}" value="${esc(wafiNo(p))}"></label>`).join('')
   +['C','D'].map(b=>`<label>ترخيص وافي · إطلالة تاورز برج ${b} (إذا يختلف عن رقم المشروع)<input data-wafi="it-${b}" value="${esc((S.cfg.wafi||{})['it-'+b]||'')}" placeholder="نفس رقم المشروع"></label>`).join('');
  $('#cfSched').innerHTML=PJ.flatMap(p=>p.pay.filter(o=>o.k!='cash').map(o=>`<label>${esc(p.name)} · ${esc(o.l)}<textarea data-sched="${p.id}|${o.k}" placeholder="الدفعة الأولى | 30&#10;الباقي على 24 شهر | 70">${esc(schedText(p,o.k))}</textarea></label>`)).join('');
  $('#cfgM').classList.add('on');
}
function parseSched(txt){const out=[];for(const line of String(txt).split('\n')){const m=line.split(/[|،,]/);if(m.length<2)continue;const l=m[0].trim().slice(0,40),pc=parseFloat(String(m[m.length-1]).replace(/[^\d.]/g,''));if(l&&pc>0&&pc<=100)out.push({l,p:Math.round(pc*10)/10})}return out.slice(0,8)}
async function saveCfg(){
  const c={phone:$('#cfPhone').value.trim()||DEF.phone,fal:$('#cfFal').value.trim()||DEF.fal,ad:$('#cfAd').value.trim(),wafi:{}};
  $$('[data-wafi]').forEach(i=>{const k=i.dataset.wafi,v=i.value.trim();if(v||!k.includes('-'))c.wafi[k]=v});
  const sc={},warn=[];
  $$('[data-sched]').forEach(a=>{const [pid,k]=a.dataset.sched.split('|');const st=parseSched(a.value);(sc[pid]=sc[pid]||{})[k]=st;
    const sum=st.reduce((s,x)=>s+x.p,0);if(st.length&&Math.abs(sum-100)>.01)warn.push(`${P[pid].name}: ${sum}%`)});
  if(!needLive())return;
  try{
    await api('/api/settings',{method:'PUT',body:{settings:c,by:S.who}});
    for(const pid of Object.keys(sc)){if(JSON.stringify(sc[pid])!==JSON.stringify(S.sched[pid]||null))await api('/api/sched/'+pid,{method:'PUT',body:{sched:sc[pid],by:S.who}})}
    S.cfg={...DEF,...c};Object.assign(S.sched,sc);$('#cfgM').classList.remove('on');rerender(true);
    toast(warn.length?'انحفظت، وانتبه مجموع النسب ما يساوي 100%: '+warn.join('، '):'انحفظت الإعدادات');load(true);
  }catch(e){toast('ما انحفظت الإعدادات، جرّب مرة ثانية')}
}

/* ---------- البوست ---------- */
const W=1080,H=1920,NAVY='#081E3D',IVORY='#F5F1EA',ICE='#9FB8DA',LB='#8FB4E8';
const fontsReady=()=>Promise.all([['800 80px Cairo'],['700 40px Cairo'],['600 30px Cairo'],['500 30px Cairo'],['700 100px Saira',1],['600 40px Saira',1]].map(([f,s])=>document.fonts.load(f,s?'0123456789,+ m²':'السامي العقارية 0123456789 m² AB %'))).catch(()=>{});
const imgs=new Map();
const loadImg=src=>{if(!imgs.has(src))imgs.set(src,(async()=>{const r=await fetch(src);if(!r.ok)throw new Error(src);const u=URL.createObjectURL(await r.blob());const i=new Image();
  await new Promise((ok,no)=>{i.onload=ok;i.onerror=()=>no(new Error(src));i.src=u});return i})().catch(e=>{imgs.delete(src);throw e}));return imgs.get(src)};
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function cover(x,im,X,Y,w,h,fy=.5){const k=Math.max(w/im.width,h/im.height),iw=im.width*k,ih=im.height*k;x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();x.drawImage(im,X+(w-iw)/2,Y+(h-ih)*fy,iw,ih);x.restore()}
function contain(x,im,X,Y,w,h){const k=Math.min(w/im.width,h/im.height),iw=im.width*k,ih=im.height*k;x.drawImage(im,X+(w-iw)/2,Y+(h-ih)/2,iw,ih)}
function tx(x,s,X,Y,size,w,color,align='right',fam='Cairo',max=0,dir='rtl'){
  x.direction=dir;x.textAlign=align;x.fillStyle=color;let z=size;x.font=`${w} ${z}px ${fam}`;
  if(max)while(z>14&&x.measureText(s).width>max){z-=2;x.font=`${w} ${z}px ${fam}`}
  x.fillText(s,X,Y);return x.measureText(s).width}
function grooves(x,X,Y,w,h,a){x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();x.strokeStyle=`rgba(255,255,255,${a})`;x.lineWidth=2;const k=1/Math.tan(36.45*Math.PI/180);
  for(let i=-h*k;i<w;i+=30){x.beginPath();x.moveTo(X+i,Y+h);x.lineTo(X+i+h*k,Y);x.stroke()}x.restore()}
function badgeFor(u,o){
  const t=typeOf(u),p=P[u.p],h=downHook(t),bi=bestInst(t);
  if(h)return ['دفعة أولى '+h.p+'%',fmt(h.v)+' ريال'];
  if(!bi)return ['متاحة الآن',o.floor&&where(u)?flName(u)||p.dist:'في '+p.dist];
  if(bi.o.k=='wafi')return ['تقسيط على وافي','أو كاش بسعر أقل'];
  if(bi.o.m)return ['تقسيط على '+(bi.o.m==24?'سنتين':bi.o.m+' شهر'),'أو كاش بسعر أقل'];
  return [bi.o.l,''];
}
async function drawPost(u,o){
  await fontsReady();
  const t=typeOf(u),p=P[u.p],pr=price(t),plans=payPlansFor(u),badge=badgeFor(u,o),bul=[...(t.note?[t.note]:[]),...p.bullets].slice(0,4);
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  x.fillStyle=NAVY;x.fillRect(0,0,W,H);
  const HH=1010;
  let im=null,icon=null;
  try{if(o.photo)im=await loadImg(big(o.photo))}catch(e){}
  try{icon=await loadImg('img/icon-white.png')}catch(e){}
  if(im&&o.style=='win'){
    const s=document.createElement('canvas');s.width=54;s.height=50;cover(s.getContext('2d'),im,0,0,54,50);
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(s,0,0,W,HH);
    x.fillStyle='rgba(10,73,146,.5)';x.fillRect(0,0,W,HH);grooves(x,0,0,W,HH,.07);
    const cx=540,top=120,ww=620,shd=190,bot=470,L=cx-ww/2,R=cx+ww/2;
    const path=()=>{x.beginPath();x.moveTo(cx,top);x.lineTo(R,top+shd);x.lineTo(R,bot);x.lineTo(L,bot);x.lineTo(L,top+shd);x.closePath()};
    x.save();path();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=40;x.shadowOffsetY=16;x.fillStyle=NAVY;x.fill();x.restore();
    x.save();path();x.clip();cover(x,im,L,top,ww,bot-top);x.restore();
    x.save();path();x.lineWidth=16;x.strokeStyle='rgba(228,232,238,.92)';x.stroke();x.lineWidth=3;x.strokeStyle='rgba(8,30,61,.55)';x.stroke();x.restore();
  }else if(im){cover(x,im,0,0,W,HH,u.p=='rb'?.32:.5)}
  else{const rg=x.createRadialGradient(540,330,20,540,330,520);rg.addColorStop(0,'rgba(10,73,146,.75)');rg.addColorStop(1,'rgba(10,73,146,0)');x.fillStyle=rg;x.fillRect(0,0,W,HH);grooves(x,0,0,W,HH,.07);if(icon){x.globalAlpha=.92;contain(x,icon,425,165,230,300);x.globalAlpha=1}}
  let g=x.createLinearGradient(0,0,0,330);g.addColorStop(0,'rgba(8,30,61,.85)');g.addColorStop(1,'rgba(8,30,61,0)');x.fillStyle=g;x.fillRect(0,0,W,330);
  g=x.createLinearGradient(0,390,0,HH);g.addColorStop(0,'rgba(8,30,61,0)');g.addColorStop(.5,'rgba(8,30,61,.82)');g.addColorStop(1,NAVY);x.fillStyle=g;x.fillRect(0,390,W,HH-390);
  grooves(x,0,HH,W,H-HH,.035);
  /* الشعار والموقع */
  try{const lg=await loadImg('img/logo-carved.webp');x.drawImage(lg,42,40,330,330*lg.height/lg.width)}catch(e){}
  tx(x,'حيث يلتقي السمو بالعمران',64,196,25,600,'rgba(228,236,248,.9)','left');
  const pill=p.name+' · '+p.dist;x.font='700 28px Cairo';x.direction='rtl';const pw=Math.min(560,x.measureText(pill).width+60);
  rr(x,1016-pw,66,pw,68,34);x.fillStyle='rgba(8,30,61,.38)';x.fill();x.lineWidth=2;x.strokeStyle='rgba(255,255,255,.55)';x.stroke();
  tx(x,pill,1016-30,111,28,700,'#fff','right','Cairo',pw-60);
  /* العنوان */
  const kick=o.client?('مقدّم لـ '+o.client+(o.kick?' · '+o.kick:'')):o.kick;
  if(kick){x.font='800 29px Cairo';x.direction='rtl';const kw=Math.min(952,x.measureText(kick).width+56);rr(x,1016-kw,500,kw,64,14);x.fillStyle=IVORY;x.fill();tx(x,kick,1016-28,543,29,800,NAVY,'right','Cairo',kw-56)}
  const h1=o.h1||'',h2=o.h2||'';
  tx(x,h1,1016,h2?652:700,90,800,'#fff','right','Cairo',952);
  if(h2)tx(x,h2,1016,752,90,800,'#fff','right','Cairo',952);
  tx(x,o.sub||p.sub,1016,812,32,500,'#D8E2F0','right','Cairo',952);
  /* بطاقة السعر */
  rr(x,64,848,952,316,30);x.fillStyle='rgba(255,255,255,.06)';x.fill();x.lineWidth=2;x.strokeStyle='rgba(255,255,255,.16)';x.stroke();
  tx(x,'السعر كاش',976,904,26,600,ICE);
  const nw=tx(x,fmt(pr.cash),976,1012,112,700,'#fff','right','Saira',540,'ltr');
  tx(x,'ريال',976-nw-18,1004,38,700,LB);
  rr(x,100,884,290,128,20);x.fillStyle=IVORY;x.fill();
  tx(x,badge[0],245,938,31,800,NAVY,'center','Cairo',256);tx(x,badge[1]||'',245,982,25,700,'#2A4A78','center','Cairo',256);
  x.fillStyle='rgba(255,255,255,.14)';x.fillRect(64,1050,952,2);
  const loc=o.floor&&where(u)?where(u).replace('الدور ','دور '):p.dist;
  const cells=[['النوع',t.kind],['المساحة',t.a+' m²','ltr'],...(t.r?[['الغرف',roomsTxt(t.r)]]:[]),['الإطلالة',FK[t.fk]||t.fac],['الموقع',loc]];
  const cw=952/cells.length;cells.forEach(([l,v,d],i)=>{const cx=1016-cw*i-cw/2;tx(x,l,cx,1094,23,600,ICE,'center');tx(x,v,cx,1140,30,700,'#fff','center','Cairo',cw-20,d||'rtl');if(i){x.fillStyle='rgba(255,255,255,.14)';x.fillRect(1016-cw*i-1,1068,2,94)}});
  /* المخطط */
  const Y0=1192,LH=460;
  rr(x,64,Y0,330,LH,28);x.fillStyle='#fff';x.fill();
  let pl=null;try{if(u.plan)pl=await loadImg(pimg(u.plan))}catch(e){}
  if(pl){contain(x,pl,86,Y0+22,286,LH-70);tx(x,'مخطط تخيلي',229,Y0+LH-20,20,600,'#5B6B82','center')}
  else{x.save();rr(x,64,Y0,330,LH,28);x.clip();let alt=null;try{const ph=p.roofPhoto||p.photos[1];if(ph)alt=await loadImg(big(ph))}catch(e){}
    if(alt){cover(x,alt,64,Y0,330,LH);const gg=x.createLinearGradient(0,Y0+LH-120,0,Y0+LH);gg.addColorStop(0,'rgba(8,30,61,0)');gg.addColorStop(1,'rgba(8,30,61,.85)');x.fillStyle=gg;x.fillRect(64,Y0,330,LH);tx(x,'صورة تخيلية',229,Y0+LH-22,20,600,'#E4ECF8','center')}
    else{x.fillStyle='#0C2A55';x.fillRect(64,Y0,330,LH);grooves(x,64,Y0,330,LH,.08);if(icon){x.globalAlpha=.85;contain(x,icon,169,Y0+90,120,190);x.globalAlpha=1}tx(x,'المخطط يُرسل عند الطلب',229,Y0+LH-60,23,700,'#E4ECF8','center','Cairo',290)}
    x.restore()}
  /* نظام الدفع: الإجمالي، ثم نسبة كل دفعة وقيمتها */
  const RX=1016,BW=572,bx=RX-BW,Y1=Y0;
  let hh=104;for(const r of plans)hh+=(r.steps?38*r.steps.length:(r.sub?32:0))+54;hh=hh-54+28;if(p.pay.length==1)hh+=36;
  rr(x,bx,Y1,BW,hh,24);x.fillStyle='rgba(10,73,146,.42)';x.fill();x.lineWidth=2;x.strokeStyle='rgba(143,180,232,.45)';x.stroke();
  tx(x,'نظام الدفع',RX-26,Y1+50,32,800,'#fff');
  let yy=Y1+104;
  for(const r of plans){
    tx(x,r.l,RX-26,yy,27,800,'#fff','right','Cairo',300);
    const vw=tx(x,fmt(r.v),bx+26,yy,31,700,'#fff','left','Saira',0,'ltr');tx(x,'ريال',bx+34+vw,yy,21,700,LB,'left');
    let ly=yy;
    if(r.steps){for(const s of r.steps){ly+=38;x.fillStyle=LB;x.beginPath();x.arc(RX-34,ly-9,4.5,0,7);x.fill();
      tx(x,`${s.l} ${s.p}%`,RX-48,ly,23,600,'#D3E0F2','right','Cairo',280);const sw=tx(x,fmt(s.v),bx+26,ly,25,600,'#E4ECF8','left','Saira',0,'ltr');tx(x,'ريال',bx+32+sw,ly,18,600,LB,'left')}}
    else if(r.sub){ly+=32;tx(x,r.sub,RX-26,ly,22,600,ICE,'right','Cairo',BW-52)}
    yy=ly+54;
  }
  if(p.pay.length==1)tx(x,'اسأل عن خيارات السداد الأخرى',RX-26,yy-12,23,600,ICE,'right','Cairo',BW-52);
  let by=Y1+hh+46;
  if(by<=Y0+LH-60){tx(x,'مزايا المشروع',RX,by,29,800,LB);by+=48;
    for(const b of bul){if(by>Y0+LH-8)break;x.fillStyle=LB;x.beginPath();x.arc(RX-8,by-10,6,0,7);x.fill();tx(x,b,RX-26,by,26,600,'#fff','right','Cairo',BW-30);by+=44}}
  /* التراخيص والتواصل */
  const w=wafiNo(p,u);
  const lic=[w?'ترخيص وافي رقم '+w:'ترخيص وافي: …………','رخصة فال: '+S.cfg.fal,...(S.cfg.ad?['ترخيص الإعلان: '+S.cfg.ad]:[])].join('   |   ');
  x.fillStyle='rgba(255,255,255,.12)';x.fillRect(64,1676,952,2);
  tx(x,lic,540,1722,24,600,'#C8D6EA','center','Cairo',952);
  rr(x,64,1752,952,122,32);x.fillStyle=IVORY;x.fill();
  tx(x,'احجز وحدتك الآن',982,1806,35,800,NAVY,'right','Cairo',420);tx(x,'للحجز والاستفسار · السامي العقارية',982,1846,21,600,'#53647C','right','Cairo',420);
  tx(x,S.cfg.phone,100,1832,54,700,NAVY,'left','Saira',470,'ltr');
  return c;
}

/* ---------- نافذة المشاركة ---------- */
const sh={u:null,photo:'',style:'full',blob:null,url:'',timer:0,seq:0};
function defaults(u){const t=typeOf(u),p=P[u.p];
  return {h1:t.kind=='روف'?`روف ${t.a} م²`:`شقة ${roomsTxt(t.r)||t.a+' م²'}`,h2:`في ${p.dist}`,kick:price(t).cash<=minCash(u.p)?'أقل سعر في المشروع':'متاحة الآن للحجز'}}
function openShare(uid){
  let u=UI[uid];const p=P[u.p];
  const ts=Object.values(T).filter(t=>t.p==p.id).sort((a,b)=>price(a).cash-price(b).cash);
  const pick=t=>known()?avail(t):t.units;
  if(known()&&!isAv(u)){const alt=pick(typeOf(u))[0]||ts.map(pick).flat()[0];if(alt)u=alt}
  $('#shUnit').innerHTML=ts.map(t=>{let us=pick(t);if(!us.length){if(t.key!=u.t)return '';us=[u]}
    return `<optgroup label="${esc(`${t.kind} ${t.a} م²${t.tag?' · '+t.tag:''} · ${t.fac} · ${fmt(price(t).cash)} ريال`)}">${us.map(x=>`<option value="${x.id}" ${x.id==u.id?'selected':''}>${esc(uName(x))}</option>`).join('')}</optgroup>`}).join('');
  sh.photo=u.f=='R'&&p.roofPhoto?p.roofPhoto:(p.photos[0]||'');
  setUnit(u);
  $('#shPhotos').innerHTML=p.photos.map(ph=>`<button data-ph="${ph}" aria-pressed="${ph==sh.photo}" aria-label="اختيار صورة"><img src="${sm(ph)}" alt=""></button>`).join('')||'<span class="small">ما فيه صور لهذا المشروع، والبوست يطلع بخلفية الهوية.</span>';
  $('#stWin').disabled=!p.photos.length;if(!p.photos.length)sh.style='full';
  $('#stFull').setAttribute('aria-pressed',String(sh.style=='full'));$('#stWin').setAttribute('aria-pressed',String(sh.style=='win'));
  $('#shareM').classList.add('on');
  makePost();
}
function setUnit(u){sh.u=u;const d=defaults(u);$('#shH1').value=d.h1;$('#shH2').value=d.h2;$('#shKick').value=d.kick}
$('#shUnit').addEventListener('change',e=>{setUnit(UI[e.target.value]);makePost()});
$('#shPhotos').addEventListener('click',e=>{const b=e.target.closest('[data-ph]');if(!b)return;sh.photo=b.dataset.ph;$$('#shPhotos [data-ph]').forEach(x=>x.setAttribute('aria-pressed',String(x==b)));makePost()});
const setStyle=s=>{sh.style=s;$('#stFull').setAttribute('aria-pressed',String(s=='full'));$('#stWin').setAttribute('aria-pressed',String(s=='win'));makePost()};
$('#stFull').addEventListener('click',()=>setStyle('full'));
$('#stWin').addEventListener('click',()=>setStyle('win'));
function schedulePost(){clearTimeout(sh.timer);sh.timer=setTimeout(makePost,350)}
function caption(u,floor){const t=typeOf(u),p=P[u.p],w=wafiNo(p,u),loc=where(u);
  const pays=payPlansFor(u).flatMap(r=>[`${r.l}: ${fmt(r.v)} ريال${r.k=='cash'?' (100% دفعة واحدة)':''}`,...(r.steps?r.steps.map(s=>`  • ${s.l} ${s.p}%: ${fmt(s.v)} ريال`):[])]);
  return [`${p.name} | ${p.pill}`,`${t.kind} ${t.a} م²${t.r?' · '+roomsTxt(t.r):''} · ${t.fac}`,floor&&loc?loc+' · '+u.lbl:null,t.note||null,'',
   ...pays,'',
   (w?'ترخيص وافي رقم '+w+' · ':'')+'رخصة فال: '+S.cfg.fal,`للحجز والاستفسار: ${S.cfg.phone}`,'السامي العقارية | حيث يلتقي السمو بالعمران'].filter(l=>l!=null).join('\n')}
async function makePost(){
  const my=++sh.seq,u=sh.u;sh.blob=null;$('#pvMsg').textContent='يتجهز البوست…';
  const o={photo:sh.photo,style:sh.style,h1:$('#shH1').value.trim(),h2:$('#shH2').value.trim(),kick:$('#shKick').value.trim(),client:$('#shClient').value.trim(),floor:$('#shFloor').checked};
  const cap=caption(u,o.floor);$('#shWa').href=waLink(cap);$('#shCopy').dataset.cap=cap;
  let c;try{c=await drawPost(u,o)}catch(e){if(my==sh.seq)$('#pvMsg').textContent='تعذّر تجهيز البوست';return}
  if(my!=sh.seq)return;
  try{c.toBlob(b=>{if(my!=sh.seq||!b)return;sh.blob=b;if(sh.url)URL.revokeObjectURL(sh.url);sh.url=URL.createObjectURL(b);$('#pvImg').src=sh.url;$('#pvMsg').textContent='بوست 1080×1920 جاهز للستوري والواتساب'},'image/jpeg',.92)}
  catch(e){$('#pvMsg').textContent='تعذّر تجهيز صورة البوست'}
}
function postName(){const t=typeOf(sh.u),p=P[sh.u.p];return `السامي العقارية - ${p.name} - ${t.kind} ${t.a}م - ${uName(sh.u)}`.replace(/[^\p{L}\p{N} _-]/gu,' ').replace(/\s+/g,' ').trim()+'.jpg'}
$('#shSave').addEventListener('click',async()=>{
  if(!sh.blob){toast('لحظة، البوست يتجهز');return}
  const file=new File([sh.blob],postName(),{type:'image/jpeg'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e&&e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=sh.url;a.download=file.name;document.body.append(a);a.click();a.remove();toast('انحفظ البوست');
});
$('#shCopy').addEventListener('click',async e=>{const cap=e.currentTarget.dataset.cap||'';try{await navigator.clipboard.writeText(cap);toast('انسخ نص الرسالة')}catch(err){const ta=document.createElement('textarea');ta.value=cap;document.body.append(ta);ta.select();try{document.execCommand('copy');toast('انسخ نص الرسالة')}catch(_){toast('ما قدرت أنسخ')}ta.remove()}});

/* ---------- البداية ---------- */
try{if(sessionStorage.getItem('alsami_store_edit')==='1'){S.editing=true;$('#owner').hidden=false;$('#editBtn').setAttribute('aria-pressed','true')}}catch(e){}
$('#whoIn').value=S.who;
{const c=readCache();if(c){apply(c.j);S.cached=c.t}}
go();
load(true);
setInterval(()=>{if(document.visibilityState==='visible')load()},25000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')load()});
}
