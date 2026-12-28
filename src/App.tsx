import { useState } from "react";
import { ArrowLeft, ArrowUpLeft, Eye, Heart, Sparkles } from "lucide-react";

type Template = { id: string; name: string; en: string; desc: string; className: string; mood: string };
const templates: Template[] = [
  { id:"royal", name:"الحب الملكي", en:"Royal Love", desc:"تفاصيل فاخرة ولمسات ذهبية تحكي حكاية مميزة.", className:"royal", mood:"فاخر وسينمائي" },
  { id:"dream", name:"الحلم", en:"Dreamy", desc:"ألوان هادئة وأجواء حالمة مليانة رقة.", className:"dream", mood:"ناعم وحالم" },
  { id:"memories", name:"ذكرياتنا", en:"Memories", desc:"صور ورسائل كأنها ألبوم ذكريات حقيقي.", className:"memories", mood:"دافئ وحنين" },
  { id:"minimal", name:"البساطة", en:"Minimal", desc:"أناقة هادئة ومساحات بسيطة تبرز الكلام.", className:"minimal", mood:"راقي وهادئ" },
];

export default function App() {
  const [page,setPage] = useState<"home"|"templates">("home");
  const [selected,setSelected] = useState<string|null>(null);
  const [preview,setPreview] = useState<string|null>(null);
  const goTemplates = () => { setPreview(null); setPage("templates"); window.scrollTo(0,0); };
  const choose = (id:string) => { setSelected(id); localStorage.setItem("lovelink_draft_v1",JSON.stringify({templateId:id})); };
  return <main className="app-shell">
    <header className="topbar"><a className="brand" href="#" onClick={e=>{e.preventDefault();setPage("home");}}><span className="brand-mark"><Heart size={18}/></span> LoveLink</a><span className="top-note">A little love, made personal</span></header>
    {page==="home" ? <section className="hero">
      <div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> هدية مختلفة عن أي هدية</div><h1>مش مجرد لينك…<br/><em>دي حكايتكم.</em></h1><p>اصنع تجربة رقمية خاصة، فيها صوركم ورسائلكم وتفاصيل صغيرة تفضل فاكرة كل لحظة حلوة.</p><div className="hero-actions"><button className="primary" onClick={goTemplates}>اصنع هديتك <ArrowLeft size={18}/></button><button className="text-button" onClick={goTemplates}>استكشف القوالب <ArrowUpLeft size={17}/></button></div><div className="hero-foot"><span><i/> بدون حساب</span><span><i/> خطوات بسيطة</span><span><i/> رابط للمشاركة</span></div></div>
      <div className="hero-art"><div className="glow"/><div className="floating-note note-one">كل تفصيلة بينا…<br/>ليها مكان.</div><div className="photo-frame"><div className="photo-placeholder"><Heart size={42}/><span>YOUR STORY</span></div><div className="photo-caption">our little universe <b>♥</b></div></div><div className="floating-note note-two">Made with love ✦</div><div className="orbit orbit-one"/><div className="orbit orbit-two"/></div>
    </section> : <section className="templates-page">
      <button className="back-link" onClick={()=>setPage("home")}><ArrowLeft size={16}/> الرئيسية</button><div className="section-heading"><div className="eyebrow"><Sparkles size={15}/> اختاروا شكل حكايتكم</div><h1>كل قصة وليها <em>ستايل.</em></h1><p>اختار القالب الأقرب لروح هديتك. تقدر تشوف معاينة قبل ما تختار.</p></div>
      <div className="template-grid">{templates.map(t=><article className={`template-card ${t.className} ${selected===t.id?"chosen":""}`} key={t.id}><div className="template-visual"><span className="visual-kicker">{t.en}</span><div className="visual-symbol">{t.id==="royal"?"✦":t.id==="dream"?"☾":t.id==="memories"?"♡":"—"}</div><div className="visual-line"/><span className="visual-mood">{t.mood}</span></div><div className="template-info"><div><h2>{t.name}</h2><p>{t.desc}</p></div><div className="card-actions"><button className="outline" onClick={()=>setPreview(t.id)}><Eye size={16}/> معاينة</button><button className="primary small" onClick={()=>choose(t.id)}>{selected===t.id?"تم الاختيار":"اختيار القالب"}</button></div></div></article>)}</div>
      {selected && <div className="selection-bar"><span>تم اختيار قالب <b>{templates.find(t=>t.id===selected)?.name}</b></span><button className="primary small" onClick={()=>alert("الخطوة التالية: صفحة التخصيص")}>كمّل التخصيص <ArrowLeft size={16}/></button></div>}
      {preview && <div className="preview-overlay" onClick={()=>setPreview(null)}><div className={`preview-panel ${templates.find(t=>t.id===preview)?.className}`} onClick={e=>e.stopPropagation()}><button className="preview-close" onClick={()=>setPreview(null)}>إغلاق ×</button><span className="visual-kicker">{templates.find(t=>t.id===preview)?.en}</span><div className="preview-heart">♥</div><h2>{templates.find(t=>t.id===preview)?.name}</h2><p>{templates.find(t=>t.id===preview)?.desc}</p><button className="primary small" onClick={()=>{choose(preview);setPreview(null)}}>اختيار القالب</button></div></div>}
    </section>}
    <footer>LoveLink <span>•</span> كل حكاية تستاهل تتقال بطريقتها.</footer>
  </main>;
}
