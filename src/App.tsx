import { useState } from "react";
import { ArrowLeft, ArrowUpLeft, Eye, Heart, Sparkles, LockKeyhole, Camera, Music2, ChevronDown, X } from "lucide-react";

type Template = { id: string; name: string; en: string; desc: string; className: string; mood: string };
const templates: Template[] = [
  { id:"royal", name:"الحب الملكي", en:"Royal Love", desc:"تفاصيل فاخرة ولمسات ذهبية تحكي حكاية مميزة.", className:"royal", mood:"فاخر وسينمائي" },
  { id:"dream", name:"الحلم", en:"Dreamy", desc:"ألوان هادئة وأجواء حالمة مليانة رقة.", className:"dream", mood:"ناعم وحالم" },
  { id:"memories", name:"ذكرياتنا", en:"Memories", desc:"صور ورسائل كأنها ألبوم ذكريات حقيقي.", className:"memories", mood:"دافئ وحنين" },
  { id:"minimal", name:"البساطة", en:"Minimal", desc:"أناقة هادئة ومساحات بسيطة تبرز الكلام.", className:"minimal", mood:"راقي وهادئ" },
];
const demoPhotos = [
  "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=900&q=85"
];

function GiftPreview({ template, onBack, onChoose }: { template: Template; onBack:()=>void; onChoose:()=>void }) {
  const [opened,setOpened] = useState<number[]>([]);
  const [showFinal,setShowFinal] = useState(false);
  const [photo,setPhoto] = useState<string|null>(null);
  const toggle = (i:number) => setOpened(old=>old.includes(i)?old.filter(x=>x!==i):[...old,i]);
  return <main className={`gift-preview theme-${template.id}`}>
    <div className="preview-toolbar"><button onClick={onBack}><ArrowLeft size={17}/> رجوع للقوالب</button><span>معاينة تجريبية — محتوى ثابت</span><button className="preview-pick" onClick={onChoose}>اختيار القالب</button></div>
    <section className="gift-cover">
      <div className="cover-stars">✦　✧　✦</div><span className="cover-overline">A LITTLE STORY MADE WITH LOVE</span>
      <div className="cover-heart">♥</div><p className="cover-small">إلى</p><h1>مريم</h1><p className="cover-message">في حكايات بتبدأ صدفة… وبتفضل أجمل حاجة حصلت لنا.</p>
      <span className="cover-scroll">انزل واكتشف حكايتنا <ChevronDown size={17}/></span>
    </section>
    <section className="gift-section intro-scene"><span className="gift-label">01 — OUR STORY</span><h2>حكايتنا بدأت من هنا</h2><p>يمكن أول لقاء كان عادي جدًا، بس من اليوم ده كل تفصيلة صغيرة بقت ذكرى تستاهل تتحكي.</p><div className="sample-date">14 فبراير 2023 <span>✦</span> أول لقاء</div></section>
    <section className="gift-section"><span className="gift-label">02 — LITTLE MOMENTS</span><h2>لحظات مش بننساها</h2><div className="memory-list">{["أول مرة اتكلمنا فيها","مشوارنا على النيل","ضحكنا من قلبنا"].map((v,i)=><article className="memory-item" key={v}><img src={demoPhotos[i]} alt="صورة تجريبية لذكرى"/><div><small>0{i+1} / ذكرى</small><h3>{v}</h3><p>{["كانت صدفة بسيطة، لكنها كانت بداية حكاية كبيرة.","فضلنا نتمشى ونتكلم لحد ما الوقت جري مننا.","تفاصيل صغيرة، بس لسه فاكرينها كأنها امبارح."][i]}</p></div></article>)}</div></section>
    <section className="gift-section album-scene"><span className="gift-label">03 — PHOTO ALBUM</span><h2>ألبوم ذكرياتنا</h2><p>كل صورة وراها حكاية.</p><div className="demo-gallery">{demoPhotos.map((src,i)=><button key={src} onClick={()=>setPhoto(src)}><img src={src} alt={`صورة تجريبية ${i+1}`}/><span>ذكرى رقم {i+1} ♥</span></button>)}</div></section>
    <section className="gift-section reasons-scene"><span className="gift-label">04 — WHY YOU</span><h2>حاجات بحبها فيكي</h2><div className="reason-grid">{["ضحكتك اللي بتغير يومي","اهتمامك بالتفاصيل","وجودك وقت ما أحتاجك"].map((v,i)=><button className={opened.includes(i)? "reason-card is-open":"reason-card"} key={v} onClick={()=>toggle(i)}><span className="reason-icon">♡</span><b>{v}</b><small>{opened.includes(i)?["ضحكتك بتخلّي أبسط يوم يبقى أحلى يوم.","بتفتكري الحاجات الصغيرة اللي بتفرق.","كلمة منك ساعات بتكون كفاية."][i]:"اضغط عشان تكتشف الرسالة"}</small></button>)}</div></section>
    <section className="gift-section notes-scene"><span className="gift-label">05 — A FEW WORDS</span><h2>رسائل صغيرة ليكي</h2><div className="note-stack">{["رسالة من القلب","وعد صغير","حاجة نفسي أقولها"].map((v,i)=><button key={v} onClick={()=>toggle(i+10)} className={opened.includes(i+10)?"note-card opened":"note-card"}><span>✉</span><b>{v}</b><p>{opened.includes(i+10)?["وجودك في حياتي خلّى للأيام العادية معنى مختلف.","نفسي نفضل نصنع ذكريات حلوة ونفتكرها سوا.","شكرًا على كل لحظة حلوة وعلى كل تفصيلة منك."][i]:"افتح الرسالة"}</p></button>)}</div></section>
    <section className="gift-ending"><div className="cover-heart">♥</div><span className="gift-label">ONE LAST THING</span><h2>ولسه في كلام كتير…</h2><p>بس أهم حاجة إنك تعرفي إنك شخص غالي، وإن كل ذكرى حلوة ليها مكان خاص.</p><button onClick={()=>setShowFinal(true)}>افتحي الرسالة الأخيرة</button>{showFinal&&<div className="final-note">كل سنة وإنتِ أجمل صدفة وأحلى حكاية. ♥</div>}</section>
    <footer className="gift-footer">صُنعت هذه الحكاية بكل حب <span>♥</span></footer>
    {photo&&<div className="photo-lightbox" onClick={()=>setPhoto(null)}><button aria-label="إغلاق"><X/></button><img src={photo} alt="صورة مكبرة"/></div>}
  </main>;
}

export default function App() {
  const [page,setPage] = useState<"home"|"templates"|"preview">("home");
  const [selected,setSelected] = useState<string|null>(null);
  const [preview,setPreview] = useState<string|null>(null);
  const current = templates.find(t=>t.id===preview) || templates[0];
  const goTemplates = () => { setPreview(null); setPage("templates"); window.scrollTo(0,0); };
  const choose = (id:string) => { setSelected(id); localStorage.setItem("lovelink_draft_v1",JSON.stringify({templateId:id})); };
  if(page==="preview") return <GiftPreview template={current} onBack={()=>{setPage("templates");window.scrollTo(0,0)}} onChoose={()=>{choose(current.id);setPage("templates");window.scrollTo(0,0)}}/>;
  return <main className="app-shell">
    <header className="topbar"><a className="brand" href="#" onClick={e=>{e.preventDefault();setPage("home");}}><span className="brand-mark"><Heart size={18}/></span> LoveLink</a><span className="top-note">A little love, made personal</span></header>
    {page==="home" ? <section className="hero">
      <div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> هدية مختلفة عن أي هدية</div><h1>مش مجرد لينك…<br/><em>دي حكايتكم.</em></h1><p>اصنع تجربة رقمية خاصة، فيها صوركم ورسائلكم وتفاصيل صغيرة تفضل فاكرة كل لحظة حلوة.</p><div className="hero-actions"><button className="primary" onClick={goTemplates}>اصنع هديتك <ArrowLeft size={18}/></button><button className="text-button" onClick={goTemplates}>استكشف القوالب <ArrowUpLeft size={17}/></button></div><div className="hero-foot"><span><i/> بدون حساب</span><span><i/> خطوات بسيطة</span><span><i/> رابط للمشاركة</span></div></div>
      <div className="hero-art"><div className="glow"/><div className="floating-note note-one">كل تفصيلة بينا…<br/>ليها مكان.</div><div className="photo-frame"><div className="photo-placeholder"><Heart size={42}/><span>YOUR STORY</span></div><div className="photo-caption">our little universe <b>♥</b></div></div><div className="floating-note note-two">Made with love ✦</div><div className="orbit orbit-one"/><div className="orbit orbit-two"/></div>
    </section> : <section className="templates-page">
      <button className="back-link" onClick={()=>setPage("home")}><ArrowLeft size={16}/> الرئيسية</button><div className="section-heading"><div className="eyebrow"><Sparkles size={15}/> اختاروا شكل حكايتكم</div><h1>كل قصة وليها <em>ستايل.</em></h1><p>اختار القالب الأقرب لروح هديتك. زر المعاينة يفتح تجربة كاملة بمحتوى تجريبي ثابت.</p></div>
      <div className="template-grid">{templates.map(t=><article className={`template-card ${t.className} ${selected===t.id?"chosen":""}`} key={t.id}><div className="template-visual"><span className="visual-kicker">{t.en}</span><div className="visual-symbol">{t.id==="royal"?"✦":t.id==="dream"?"☾":t.id==="memories"?"♡":"—"}</div><div className="visual-line"/><span className="visual-mood">{t.mood}</span></div><div className="template-info"><div><h2>{t.name}</h2><p>{t.desc}</p></div><div className="card-actions"><button className="outline" onClick={()=>{setPreview(t.id);setPage("preview");window.scrollTo(0,0)}}><Eye size={16}/> معاينة كاملة</button><button className="primary small" onClick={()=>choose(t.id)}>{selected===t.id?"تم الاختيار":"اختيار القالب"}</button></div></div></article>)}</div>
      {selected && <div className="selection-bar"><span>تم اختيار قالب <b>{templates.find(t=>t.id===selected)?.name}</b></span><button className="primary small" onClick={()=>alert("الخطوة التالية: صفحة التخصيص")}>كمّل التخصيص <ArrowLeft size={16}/></button></div>}
    </section>}
    <footer>LoveLink <span>•</span> كل حكاية تستاهل تتقال بطريقتها.</footer>
  </main>;
}
