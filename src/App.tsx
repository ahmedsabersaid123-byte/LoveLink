import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpLeft, Eye, Heart, Sparkles } from "lucide-react";

type Template = { id: string; name: string; en: string; desc: string; className: string; mood: string };
const templates: Template[] = [
  { id:"royal", name:"الحب الملكي", en:"Royal Love", desc:"تفاصيل فاخرة ولمسات ذهبية تحكي حكاية مميزة.", className:"royal", mood:"فاخر وسينمائي" },
  { id:"dream", name:"الحلم", en:"Dreamy", desc:"ألوان هادئة وأجواء حالمة مليانة رقة.", className:"dream", mood:"ناعم وحالم" },
  { id:"memories", name:"ذكرياتنا", en:"Memories", desc:"صور ورسائل كأنها ألبوم ذكريات حقيقي.", className:"memories", mood:"دافئ وحنين" },
  { id:"minimal", name:"البساطة", en:"Minimal", desc:"أناقة هادئة ومساحات بسيطة تبرز الكلام.", className:"minimal", mood:"راقي وهادئ" },
];

export default function App() {
  const [page,setPage] = useState<"home"|"templates"|"preview"|"customization"|"finalPreview">("home");
  const [selected,setSelected] = useState<string|null>(null);
  const [preview,setPreview] = useState<string>("royal");
  const [giftSlug,setGiftSlug] = useState<string>("");
  const previewNavigationPending = useRef(false);
  useEffect(() => {
    const syncPageFromHistory = () => {
      const frame = document.querySelector<HTMLIFrameElement>(".stitch-custom-frame");
      if (!frame) return;
      try {
        const path = new URL(frame.contentWindow?.location.href || "", window.location.href).pathname;
        if (previewNavigationPending.current && path.endsWith("/stitch/customization.html")) return;
        if (path.endsWith("/stitch/customization.html")) setPage("customization");
        else if (path.endsWith("/stitch/final-preview.html")) {
          previewNavigationPending.current = false;
          setPage("finalPreview");
        }
      } catch {
        // Ignore transient iframe navigation states.
      }
    };
    window.addEventListener("pageshow", syncPageFromHistory);
    window.addEventListener("popstate", syncPageFromHistory);
    const timer = window.setInterval(syncPageFromHistory, 250);
    return () => {
      window.removeEventListener("pageshow", syncPageFromHistory);
      window.removeEventListener("popstate", syncPageFromHistory);
      window.clearInterval(timer);
    };
  }, []);
  useEffect(() => {
    const handlePreviewRequest = (event: MessageEvent) => {
      const frame = document.querySelector<HTMLIFrameElement>(".stitch-custom-frame");
      if (!frame || event.source !== frame.contentWindow) return;
      if (event.data?.type === "LOVELINK_OPEN_FINAL_PREVIEW") {
        previewNavigationPending.current = true;
        if (typeof event.data?.gift === "string") setGiftSlug(event.data.gift);
        setPage("finalPreview");
        window.scrollTo(0, 0);
      } else if (event.data?.type === "LOVELINK_OPEN_CUSTOMIZATION") {
        setPage("customization");
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener("message", handlePreviewRequest);
    return () => window.removeEventListener("message", handlePreviewRequest);
  }, []);
  const goTemplates = () => { setPage("templates"); window.scrollTo(0,0); };
  const choose = (id:string) => {
    setSelected(id);
    localStorage.removeItem("lovelink_cloud_gift_slug");
    localStorage.setItem("lovelink_gift_state", JSON.stringify({templateId:id}));
  };
  if(page==="customization") { const cloud = new URLSearchParams({ api: `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/dynamic-api`, key: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || "" }); return <main className="stitch-custom-shell"><iframe className="stitch-custom-frame" title="تخصيص هدية LoveLink" src={`/stitch/customization.html?${cloud.toString()}`} allow="microphone; autoplay" /></main>; }
  if(page==="finalPreview") { const cloud = new URLSearchParams({ api: `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/dynamic-api`, key: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || "" }); if (giftSlug) cloud.set("gift", giftSlug); return <main className="stitch-custom-shell"><iframe className="stitch-custom-frame" title="المعاينة النهائية لهدية LoveLink" src={`/stitch/final-preview.html?${cloud.toString()}`} allow="autoplay" /></main>; }
  if(page==="preview") return <main className="stitch-preview-shell">
    <div className="stitch-preview-topbar">
      <button onClick={()=>{setPage("templates");window.scrollTo(0,0)}}><ArrowLeft size={17}/> رجوع للقوالب</button>
      <span>معاينة Stitch الأصلية — بيانات تجريبية</span>
      <button className="preview-pick" onClick={()=>{choose(preview);setPage("templates");window.scrollTo(0,0)}}>اختيار القالب</button>
    </div>
    <iframe
      className="stitch-preview-frame"
      title="معاينة قالب LoveLink الأصلية"
      src={`/stitch/template-preview.html?demo=${encodeURIComponent(preview)}`}
      allow="autoplay"
    />
  </main>;
  return <main className="app-shell">
    <header className="topbar"><a className="brand" href="#" onClick={e=>{e.preventDefault();setPage("home");}}><span className="brand-mark"><Heart size={18}/></span> LoveLink</a><span className="top-note">A little love, made personal</span></header>
    {page==="home" ? <section className="hero">
      <div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> هدية مختلفة عن أي هدية</div><h1>مش مجرد لينك…<br/><em>دي حكايتكم.</em></h1><p>اصنع تجربة رقمية خاصة، فيها صوركم ورسائلكم وتفاصيل صغيرة تفضل فاكرة كل لحظة حلوة.</p><div className="hero-actions"><button className="primary" onClick={goTemplates}>اصنع هديتك <ArrowLeft size={18}/></button><button className="text-button" onClick={goTemplates}>استكشف القوالب <ArrowUpLeft size={17}/></button></div><div className="hero-foot"><span><i/> بدون حساب</span><span><i/> خطوات بسيطة</span><span><i/> رابط للمشاركة</span></div></div>
      <div className="hero-art"><div className="glow"/><div className="floating-note note-one">كل تفصيلة بينا…<br/>ليها مكان.</div><div className="photo-frame"><div className="photo-placeholder"><Heart size={42}/><span>YOUR STORY</span></div><div className="photo-caption">our little universe <b>♥</b></div></div><div className="floating-note note-two">Made with love ✦</div><div className="orbit orbit-one"/><div className="orbit orbit-two"/></div>
    </section> : <section className="templates-page">
      <button className="back-link" onClick={()=>setPage("home")}><ArrowLeft size={16}/> الرئيسية</button><div className="section-heading"><div className="eyebrow"><Sparkles size={15}/> اختاروا شكل حكايتكم</div><h1>كل قصة وليها <em>ستايل.</em></h1><p>اختار القالب الأقرب لروح هديتك. المعاينة تفتح صفحة Stitch الأصلية بكامل تفاصيلها ومحتواها التجريبي.</p></div>
      <div className="template-grid">{templates.map(t=><article className={`template-card ${t.className} ${selected===t.id?"chosen":""}`} key={t.id}><div className="template-visual"><span className="visual-kicker">{t.en}</span><div className="visual-symbol">{t.id==="royal"?"✦":t.id==="dream"?"☾":t.id==="memories"?"♡":"—"}</div><div className="visual-line"/><span className="visual-mood">{t.mood}</span></div><div className="template-info"><div><h2>{t.name}</h2><p>{t.desc}</p></div><div className="card-actions"><button className="outline" onClick={()=>{setPreview(t.id);setPage("preview");window.scrollTo(0,0)}}><Eye size={16}/> معاينة كاملة</button><button className="primary small" onClick={()=>choose(t.id)}>{selected===t.id?"تم الاختيار":"اختيار القالب"}</button></div></div></article>)}</div>
      {selected && <div className="selection-bar"><span>تم اختيار قالب <b>{templates.find(t=>t.id===selected)?.name}</b></span><button className="primary small" onClick={()=>{setPage("customization");window.scrollTo(0,0)}}>كمّل التخصيص <ArrowLeft size={16}/></button></div>}
    </section>}
    <footer>LoveLink <span>•</span> كل حكاية تستاهل تتقال بطريقتها.</footer>
  </main>;
}
