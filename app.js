const T={
ar:{soon:'قريبًا، وهنفتح 24 ساعة',allday:'فاتحين 24 ساعة',later:'لسه بنجهز المكان. الحجز هيفتح مع الافتتاح.',visit:'توصلنا',vT:'تعالى اشرب معانا',map:'افتح الخريطة',wa:'كلمنا واتساب',ig:'إنستجرام',opened:'فاتحين دلوقتي',closed:'قافلين دلوقتي',lab:'اقرا فنجانك',menu:'المنيو',book:'احجز',h1:'من أول شفطة، اليوم بيتظبط',intro:'قهوة مختصة وحاجات تانية حلوة، في الحي التامن.',labT:'اقرا فنجانك',labP:'اقلب الفنجان وشوف البن شايفلك إيه النهارده.',tap:'دوس على الفنجان',f:['قدامك خبر حلو','في سكة سفر، ولو لحد الحي التامن','حد بيفكر فيك وعايز يعزمك','يومك هيروق بعد أول شفطة'],yours:'ومشروبك: ',bookT:'احجز ترابيزتك',name:'الاسم',phone:'الموبايل',people:'عدد الأفراد',when:'اليوم والساعة',send:'احجز',addr:'الحي التامن، مدينة نصر، القاهرة',all:'الكل',hot:'سخن',cold:'ساقع',food:'أكل',cur:'ج',ok:'حجزك اتسجل، مستنيينك',demo:'دي نسخة معاينة، فالحجز مش بيتسجل.',err:'الحجز متسجلش. راجع البيانات وجرب تاني.',btn:'English'},
en:{soon:'Opening soon, 24 hours a day',allday:'Open 24 hours',later:'We’re still getting ready. Booking opens with our doors.',visit:'Visit',vT:'Come have a cup',map:'Open in Maps',wa:'WhatsApp us',ig:'Instagram',opened:'Open now',closed:'Closed now',lab:'Read your cup',menu:'Menu',book:'Book',h1:'One sip and your day settles',intro:'Specialty coffee and more, in Nasr City’s 8th District.',labT:'Read your cup',labP:'Flip the cup and see what the grounds say today.',tap:'Tap the cup',f:['Good news is on its way','A journey awaits, even if it’s just to us','Someone wants to treat you','Your day gets better after one sip'],yours:'Your drink: ',bookT:'Book a table',name:'Name',phone:'Mobile',people:'Guests',when:'Date and time',send:'Book table',addr:'8th District, Nasr City, Cairo',all:'All',hot:'Hot',cold:'Iced',food:'Food',cur:'EGP',ok:'Your table is booked. See you soon.',demo:'This is a preview, so bookings aren’t saved.',err:'Booking failed. Check your details and try again.',btn:'عربي'}};
const $=id=>document.getElementById(id), calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const el=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text||'';if(cls)e.className=cls;return e};
let lang='ar',menu=[],cat='all',luck=null;
function tilt(box,target,p){box.onpointermove=e=>{if(calm)return;const r=box.getBoundingClientRect();target.style.transform=`perspective(800px) rotateY(${(e.clientX-r.left-r.width/2)/p}deg) rotateX(${-(e.clientY-r.top-r.height/2)/p}deg)`};box.onpointerleave=()=>target.style.transform=''}
$('logo').onanimationend=()=>{$('logo').style.animation='none'};
tilt($('top'),$('logo'),22);
function text(){
 const t=T[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);$('lang').textContent=t.btn;$('msg').textContent='';
 $('open').textContent=openNow();$('fl').textContent=luck?t.f[luck[0]]:'';$('fd').textContent=luck&&menu[luck[1]]?t.yours+menu[luck[1]][lang]:'';
 $('cats').replaceChildren(...['all','hot','cold','food'].map(c=>{const b=el('button',t[c]);b.setAttribute('aria-pressed',c===cat);b.onclick=()=>{cat=c;text()};return b}));
 $('items').replaceChildren(...menu.filter(m=>cat==='all'||m.cat===cat).map(m=>{const c=el('div','','card');if(m.photo){const im=el('img','','ph');im.src=m.photo;im.alt=m[lang];c.append(im)}c.append(el('b',m[lang]),el('p',m['d'+lang]),el('p',m.price+' '+t.cur));tilt(c,c,16);return c}));
}
// بيانات الكافيه: املاها هنا. whatsapp بالشكل 2010xxxxxxxx، والمواعيد بالساعة (0-23) مثلا open:8, close:2
const INFO={whatsapp:'201117995416',instagram:'https://www.instagram.com/juvacoffee.eg',soon:true}; // يوم الافتتاح خليها soon:false عشان الحجز يظهر
if(INFO.whatsapp){$('wa').href='https://wa.me/'+INFO.whatsapp;$('wa').hidden=false}
if(INFO.instagram){$('ig').href=INFO.instagram;$('ig').hidden=false}
function openNow(){return T[lang][INFO.soon?'soon':'allday']}
$('form').hidden=INFO.soon;$('later').hidden=!INFO.soon;
$('cup').onclick=()=>{if(!menu.length)return;const c=$('cup');c.classList.remove('flip');void c.offsetWidth;c.classList.add('flip');luck=[Math.floor(Math.random()*4),Math.floor(Math.random()*menu.length)];setTimeout(text,calm?0:900)};
$('lang').onclick=()=>{lang=lang==='ar'?'en':'ar';text()};
$('form').onsubmit=async e=>{e.preventDefault();if(window.DEMO)return $('msg').textContent=T[lang].demo;
 const f=e.target,data=Object.fromEntries(new FormData(f));data.when=new Date(data.when).toISOString();
 try{const r=await fetch('/api/bookings',{method:'POST',body:JSON.stringify(data)});$('msg').textContent=T[lang][r.ok?'ok':'err'];if(r.ok)f.reset()}catch{$('msg').textContent=T[lang].err}};
text();
const start=d=>{menu=d;text()};
if(window.MENU)start(window.MENU);else fetch('/api/menu').then(r=>r.json()).then(start).catch(()=>$('items').textContent='Menu failed to load. Refresh the page.');
