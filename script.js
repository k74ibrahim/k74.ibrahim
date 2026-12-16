const projects=[
{title:"AZURA Dining",brand:"Luxury Restaurant Branding",category:"branding",art:"art-restaurant",wide:true},
{title:"RIYADH 360",brand:"Saudi Real Estate Campaign",category:"advertising",art:"art-realestate"},
{title:"ELARA",brand:"Premium Fashion Identity",category:"branding",art:"art-fashion"},
{title:"MAHRA",brand:"Luxury Perfume Advertising",category:"advertising",art:"art-perfume"},
{title:"NŌR Coffee",brand:"Restaurant Social Campaign",category:"social",art:"art-coffee"},
{title:"NOVA Systems",brand:"Technology Company Branding",category:"branding",art:"art-tech",wide:true},
{title:"+ CARE",brand:"Healthcare Marketing Campaign",category:"advertising",art:"art-health"},
{title:"VOLT V8",brand:"Automotive Advertising",category:"advertising",art:"art-automotive"},
{title:"FORGE",brand:"Construction Materials Marketing",category:"advertising",art:"art-construction"},
{title:"NŌR Café",brand:"Coffee Shop Brand Identity",category:"branding",art:"art-coffee"},
{title:"KINDA",brand:"E-commerce Social Campaign",category:"social",art:"art-commerce"},
{title:"KHALIL Group",brand:"Corporate Business Identity",category:"digital",art:"art-corporate"}
];
const grid=document.getElementById("projectGrid");
projects.forEach((p,i)=>{const card=document.createElement("article");card.className=`project ${p.wide?"wide":""}`;card.dataset.category=p.category;card.innerHTML=`<div class="project-card"><span class="concept">CONCEPT PROJECT</span><div class="project-art ${p.art}"></div><div class="project-meta"><span>${String(i+1).padStart(2,"0")} / ${p.category}</span><h3>${p.title}</h3><i>↗</i></div></div>`;grid.appendChild(card)});
document.querySelectorAll(".filters button").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll(".filters button").forEach(b=>b.classList.remove("active"));button.classList.add("active");const filter=button.dataset.filter;document.querySelectorAll(".project").forEach(card=>card.classList.toggle("hidden",filter!=="all"&&card.dataset.category!==filter))}));
const testimonials=[{quote:"The identity gave our new venture the confidence and clarity we needed from day one.",name:"Nadia Hassan",role:"Illustrative founder profile",initial:"NH"},{quote:"A sharp, strategic approach that translated our ideas into a campaign people remembered.",name:"Omar Al-Rashid",role:"Illustrative marketing director",initial:"OA"},{quote:"The team understood our market, then built a visual system that felt premium and consistent.",name:"Sara Khalil",role:"Illustrative brand manager",initial:"SK"},{quote:"Clear thinking, beautiful execution and an excellent focus on our commercial goals.",name:"Hassan Mahmoud",role:"Illustrative agency partner",initial:"HM"}];
const track=document.getElementById("testimonialTrack");testimonials.forEach(t=>{const el=document.createElement("article");el.className="testimonial-card";el.innerHTML=`<div class="quote">“</div><p>${t.quote}</p><footer><div class="testimonial-avatar">${t.initial}</div><div><b>${t.name}</b><small>${t.role}</small></div><em>ILLUSTRATIVE</em></footer>`;track.appendChild(el)});
let testimonialIndex=0;function moveTestimonials(direction){testimonialIndex=Math.max(0,Math.min(testimonials.length-1,testimonialIndex+direction));const cardWidth=track.children[0].offsetWidth;track.scrollTo({left:testimonialIndex*(cardWidth+18),behavior:"smooth"})}document.getElementById("prevTest").addEventListener("click",()=>moveTestimonials(-1));document.getElementById("nextTest").addEventListener("click",()=>moveTestimonials(1));
window.addEventListener("load",()=>setTimeout(()=>document.getElementById("loader").classList.add("done"),550));
const heroObject=document.getElementById("heroObject");window.addEventListener("mousemove",e=>{const x=(e.clientX/window.innerWidth-.5)*16,y=(e.clientY/window.innerHeight-.5)*16;heroObject.style.transform=`translate(${x}px,${y}px)`;document.querySelector(".cursor-dot").style.left=e.clientX+"px";document.querySelector(".cursor-dot").style.top=e.clientY+"px";document.querySelector(".cursor-ring").style.left=e.clientX+"px";document.querySelector(".cursor-ring").style.top=e.clientY+"px"});
document.querySelectorAll("a,button,.project-card").forEach(el=>{el.addEventListener("mouseenter",()=>document.querySelector(".cursor-ring").classList.add("active"));el.addEventListener("mouseleave",()=>document.querySelector(".cursor-ring").classList.remove("active"))});
document.querySelectorAll(".magnetic").forEach(el=>{el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.12}px,${(e.clientY-r.top-r.height/2)*.12}px)`});el.addEventListener("mouseleave",()=>el.style.transform="")});
const menuToggle=document.querySelector(".menu-toggle");menuToggle.addEventListener("click",()=>{const open=document.querySelector(".menu").classList.toggle("open");menuToggle.setAttribute("aria-expanded",open)});document.querySelectorAll(".menu a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".menu").classList.remove("open")));
document.querySelectorAll(".service-item").forEach(item=>{
  const details=item.querySelector(".service-details");
  details.setAttribute("aria-hidden","true");
  item.addEventListener("mouseenter",()=>details.setAttribute("aria-hidden","false"));
  item.addEventListener("mouseleave",()=>{
    if(!item.classList.contains("expanded"))details.setAttribute("aria-hidden","true");
  });
});
function toggleService(item){
  const button=item.querySelector(".service-toggle");
  const expanded=button.getAttribute("aria-expanded")==="true";
  button.setAttribute("aria-expanded",String(!expanded));
  item.classList.toggle("expanded",!expanded);
  item.querySelector(".service-details").setAttribute("aria-hidden",String(expanded));
}
document.querySelectorAll(".service-item").forEach(item=>{
  item.addEventListener("click",event=>{
    if(event.target.closest(".service-toggle"))return;
    toggleService(item);
  });
});
document.querySelectorAll(".service-toggle").forEach(button=>{
  button.type="button";
  button.addEventListener("click",()=>toggleService(button.closest(".service-item")));
});
const translations={
ar:{
"nav.work":"الأعمال","nav.services":"الخدمات","nav.about":"نبذة","nav.contact":"لنبدأ","hero.available":"متاح لمشاريع جديدة","hero.role":"مصمم إبداعي · مسوق رقمي","hero.line1":"نصنع","hero.line2":"علامات تجارية","hero.line3":"تلفت الانتباه.","hero.copy":"تصميم إبداعي، هوية قوية وتسويق رقمي يحوّل الأعمال إلى علامات لا تُنسى.","hero.work":"استكشف أعمالنا","hero.talk":"لنعمل معًا","hero.scroll":"مرر",
"services.kicker":"ماذا نقدم","services.title":"خدمات إبداعية متكاملة.","services.s1":"تصميم جرافيك","services.d1":"تصميمات وسائل التواصل والحملات الموازية لعلامتك.","services.s1a":"تصميمات التواصل الاجتماعي","services.s1b":"الحملات الإعلانية","services.s1c":"التصاميم الترويجية","services.s2":"الهوية البصرية","services.d2":"أنظمة هويات مميزة تمنح أعمالك صوتًا متسقًا.","services.s2a":"تصميم الشعارات","services.s2b":"أنظمة الهوية البصرية","services.s2c":"دليل العلامة التجارية","services.s3":"إدارة وسائل التواصل","services.d3":"استراتيجية وتخطيط وتنفيذ يحول الانتباه إلى مجتمع.","services.s3a":"إدارة الحسابات","services.s3b":"التخطيط للمحتوى","services.s3c":"التفاعل مع الجمهور","services.s4":"التسويق الرقمي","services.d4":"حملات أداء تركّز على الوصول المؤهل والعملاء المحتملين.","services.s4a":"الإعلانات المدفوعة","services.s4b":"توليد العملاء المحتملين","services.s4c":"الاستراتيجية التسويقية","services.s5":"تصميم المواقع","services.d5":"مواقع وصفحات هبوط تحقق التحويل وتتميز بصريًا.","services.s5a":"مواقع ووردبريس","services.s5b":"صفحات الهبوط","services.s5c":"تصميم تجربة المستخدم","services.moreDeliver":"مخرجات الخدمة","services.more1Title":"ماذا ستحصل عليه","services.more1":"مجموعة متناسقة من التصاميم الجاهزة للحملات، بمقاسات مناسبة لكل منصة ومتوافقة مع هويتك. تشمل التوجيه الفني وتكييف التصاميم وملفات جاهزة للنشر.","services.deliver1":"الفكرة البصرية للحملة · منشورات وقصص · تصاميم ترويجية · ملفات المصدر والتصدير","services.more2Title":"هوية يسهل تذكرها","services.more2":"أساس بصري متكامل يعكس مكانة علامتك وجمهورها وشخصيتها، وليس مجرد شعار منفصل.","services.deliver2":"شعار أساسي وفرعي · ألوان وخطوط · تطبيقات الهوية · دليل استخدام عملي","services.more3Title":"حضور متناسق","services.more3":"من إعداد الحساب وخطة الشهر إلى النشر وإدارة المجتمع، تُدار قنواتك بصوت واضح وهدف محدد.","services.deliver3":"تقويم محتوى شهري · نظام تصميم للمنشورات · تنسيق النشر · ملخص الأداء","services.more4Title":"استراتيجية بمؤشرات واضحة","services.more4":"تُبنى الحملات حول جمهورك وأهدافك، مع اختبار مستمر للأفكار ومتابعة واضحة للأداء.","services.deliver4":"استراتيجية حملة · تنويعات إعلانية · إعداد الجمهور ومسار التحويل · تقرير النتائج","services.more5Title":"تصميم يتمحور حول المستخدم","services.more5":"هيكل صفحات واضح وتجربة متجاوبة ودعوات لاتخاذ إجراء، ضمن موقع أنيق يجعل الخطوة التالية سهلة.","services.deliver5":"خريطة الموقع ومخططات أولية · تصميم واجهات متجاوبة · صفحة هبوط أو موقع ووردبريس · ملفات جاهزة للإطلاق",
"work.kicker":"أعمال مختارة","work.title":"مشاريع لها شخصية.","filters.all":"الكل","filters.branding":"الهوية","filters.social":"التواصل الاجتماعي","filters.advertising":"الإعلانات","filters.digital":"التصميم الرقمي",
"social.kicker":"إدارة المنصات","social.title":"أكثر من منشور.","social.posts":"منشور","social.followers":"متابع","social.reach":"الوصول","social.calendar":"خطة المحتوى الشهرية","social.account":"وصول الحساب","social.engagement":"معدل التفاعل","social.note":"لوحة بيانات توضيحية · بيانات تجريبية فقط",
"process.kicker":"طريقة العمل","process.title":"من الفكرة إلى الأثر.","process.s1":"الاكتشاف","process.d1":"فهم النشاط والجمهور المستهدف.","process.s2":"الاستراتيجية","process.d2":"بناء الاتجاه الإبداعي والتسويقي.","process.s3":"الإبداع","process.d3":"تصميم التجربة البصرية والمحتوى.","process.s4":"الإطلاق","process.d4":"نشر وتطبيق الاستراتيجية.","process.s5":"النمو","process.d5":"قياس الأداء وتحسين النتائج.",
"about.kicker":"نبذة عن كريم","about.title":"خلف كل علامة عظيمة فكرة عظيمة.","about.copy":"أنا كريم إبراهيم، مصمم إبداعي ومتخصص في التسويق الرقمي، أساعد الشركات الطموحة على بناء هويات ومحتوى وحملات يستحضرها الناس.","about.years":"سنوات من الخبرة الإبداعية","about.skill1":"التصميم الجرافيكي","about.skill2":"الهوية البصرية","about.skill3":"التواصل الاجتماعي","about.skill4":"الإعلانات الرقمية","about.skill5":"الواجهات والمواقع","about.skill6":"سير عمل الذكاء الاصطناعي",
"why.kicker":"لماذا العمل معنا","why.title":"تصميم يعمل بقوة.","why.s1":"تفكير إبداعي","why.d1":"أفكار مصممة للانتباه والملاءمة والتذكر.","why.s2":"تنفيذ احترافي","why.d2":"أنظمة دقيقة، تواصل واضح وتسليم موثوق.","why.s3":"تركيز تسويقي","why.d3":"كل قرار إبداعي يدعم هدفًا تجاريًا عمليًا.","why.s4":"اتساق الهوية","why.d4":"عالم بصري متسق عبر نقاط التواصل.","why.s5":"تعامل دولي","why.d5":"شراكات مرنة بين مصر وأسواق الخليج.","why.s6":"عقلية النمو","why.d6":"استراتيجية وتحليلات تحسن النتائج باستمرار.",
"test.kicker":"آراء العملاء","test.title":"ماذا قد يقول الشركاء.","test.note":"آراء توضيحية — استبدلها بتقييمات موثقة قبل النشر","contact.kicker":"ابدأ مشروعًا","contact.title":"لنصنع شيئًا <br><span>استثنائيًا.</span>","contact.copy":"هل لديك علامة تجارية أو حملة أو مشروع رقمي؟ أخبرنا بما تريد بناءه.","contact.phone":"الهاتف","form.name":"الاسم","form.email":"البريد الإلكتروني","form.service":"مهتم بـ","form.message":"اخبرنا عن مشروعك","form.send":"إرسال الطلب","footer.top":"العودة للأعلى"
}};
const originalText={};document.querySelectorAll("[data-i18n]").forEach(el=>originalText[el.dataset.i18n]=el.innerHTML);
function applyLanguage(lang){document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.documentElement.lang=lang;document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;el.innerHTML=lang==="ar"&&translations.ar[key]?translations.ar[key]:originalText[key]||el.innerHTML});document.querySelector(".lang-switch b").style.color=lang==="en"?"white":"#777a70";document.querySelector(".lang-switch em").style.color=lang==="ar"?"white":"#777a70"}
document.getElementById("langSwitch").addEventListener("click",()=>applyLanguage(document.documentElement.lang==="ar"?"en":"ar"));
document.getElementById("inquiryForm").addEventListener("submit",e=>{
  e.preventDefault();
  const form=new FormData(e.target);
  const name=String(form.get("name")||"").trim();
  const email=String(form.get("email")||"").trim();
  const service=String(form.get("service")||"").trim();
  const message=String(form.get("message")||"").trim();
  const isArabic=document.documentElement.lang==="ar";
  const text=isArabic
    ?`مرحبًا كريم، أريد طلب خدمة جديدة.\n\nالاسم: ${name}\nالبريد الإلكتروني: ${email}\nالخدمة المطلوبة: ${service}\nتفاصيل المشروع:\n${message}`
    :`Hello Kareem, I would like to request a new service.\n\nName: ${name}\nEmail: ${email}\nInterested in: ${service}\nProject details:\n${message}`;
  document.getElementById("formStatus").textContent=isArabic?"سيتم فتح واتساب لإرسال طلبك…":"Opening WhatsApp to send your inquiry…";
  window.open(`https://wa.me/201026307240?text=${encodeURIComponent(text)}`,"_blank","noopener,noreferrer");
  e.target.reset();
});

// Premium entrance and depth interactions
const revealTargets=document.querySelectorAll(".section-head,.service-item,.project-card,.why-grid article,.process-grid article,.about-image,.about-copy,.profile-card,.social-content,.testimonial-card");
revealTargets.forEach(el=>el.classList.add("reveal-item"));
const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("revealed");revealObserver.unobserve(entry.target)}
  })
},{threshold:.12,rootMargin:"0px 0px -40px"});
revealTargets.forEach(el=>revealObserver.observe(el));

window.addEventListener("scroll",()=>{
  document.getElementById("nav").classList.toggle("scrolled",window.scrollY>40);
},{passive:true});

document.querySelectorAll(".project-card").forEach(card=>{
  card.addEventListener("mousemove",e=>{
    if(window.innerWidth<761)return;
    const rect=card.getBoundingClientRect();
    const x=(e.clientX-rect.left)/rect.width-.5;
    const y=(e.clientY-rect.top)/rect.height-.5;
    card.querySelector(".project-art").style.transform=`scale(1.035) translate(${x*-8}px,${y*-8}px)`;
  });
  card.addEventListener("mouseleave",()=>{
    card.querySelector(".project-art").style.transform="";
  });
});
