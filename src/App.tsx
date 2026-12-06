import { useEffect, useMemo, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowUpRight, Camera, Check, ChevronDown, CloudUpload, Crown, Gift, Heart, ImagePlus, LockKeyhole, Music2, Sparkles, Stars, Trash2, Upload, X } from "lucide-react";
import type { MemoryPhoto } from "./types";

const STORE_KEY = "edina-birthday-gallery-v1";
const readPhotos = (): MemoryPhoto[] => {
  try { return JSON.parse(localStorage.getItem(STORE_KEY) || "[]") as MemoryPhoto[]; } catch { return []; }
};

function FloatingDecor() {
  return <div className="ambient" aria-hidden="true">
    {Array.from({length: 24}, (_, i) => <motion.i key={i} className={`spark spark-${i % 5}`}
      initial={{ opacity: 0, y: 30 }} animate={{ opacity: [0.15, 0.8, 0.15], y: [-10, -90 - (i % 4) * 25], x: [0, (i % 2 ? 24 : -24)] }}
      transition={{ duration: 5 + (i % 5), repeat: Infinity, delay: i * .22, ease: "easeInOut" }}
      style={{ left: `${(i * 37) % 100}%`, top: `${(i * 19) % 100}%` }} />)}
  </div>;
}

function Confetti({ run }: { run: number }) {
  return <AnimatePresence>{run > 0 && <motion.div className="confetti-layer" key={run} initial={{opacity:1}} animate={{opacity:0}} transition={{delay:2.7,duration:.8}}>
    {Array.from({length:90},(_,i)=><motion.i key={i} initial={{y:-40, x:0, rotate:0, opacity:1}} animate={{y:"110vh",x:(i%2?1:-1)*(30+(i*17)%150),rotate:720,opacity:.9}} transition={{duration:2.2+(i%8)*.12,delay:(i%15)*.035,ease:"easeIn"}} style={{left:`${(i*29)%100}%`,background:["#ff8dbb","#f9d58c","#b8a2ff","#fff0f7","#9ed9d0"][i%5]}} />)}
  </motion.div>}</AnimatePresence>;
}

function Header() {
  const location = useLocation();
  return <header className="topbar wrap">
    <Link to="/" className="brand"><span className="brand-mark"><Heart size={16} fill="currentColor"/></span><span>FOR EDINA<span className="brand-dot">.</span></span></Link>
    <nav><a href={location.pathname === "/" ? "#story" : "/#story"}>The message</a><a href={location.pathname === "/" ? "#memories" : "/#memories"}>Memories</a><Link className="nav-upload" to="/upload"><ImagePlus size={15}/> Add photos</Link></nav>
  </header>;
}

function Home({ photos }: { photos: MemoryPhoto[] }) {
  const [celebration, setCelebration] = useState(0);
  const [giftOpen, setGiftOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [lightbox, setLightbox] = useState<MemoryPhoto | null>(null);

  const celebrate = () => { setCelebration(v => v + 1); };
  return <main>
    <Confetti run={celebration}/>
    <section className="hero wrap">
      <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
      <motion.div className="hero-copy" initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:.9}}>
        <div className="eyebrow"><span className="eyebrow-line"/> DECEMBER 07, 1998 <span className="eyebrow-line"/></div>
        <div className="crown"><Crown size={20}/><span> A DAY MADE FOR YOU </span><Crown size={20}/></div>
        <h1>Happy Birthday,<br/><em>Edina.</em></h1>
        <p className="hero-lead">Twenty-eight years of becoming, blooming, and making the world a little more beautiful.</p>
        <div className="hero-tags"><span><Sparkles size={14}/> Chapter 28</span><span>✦</span><span>07 · 12 · 2026</span></div>
        <div className="hero-actions"><button className="button button-primary" onClick={celebrate}>Let the magic begin <Sparkles size={17}/></button><a className="button button-ghost" href="#story">Read your letter <ArrowDown size={16}/></a></div>
      </motion.div>
      <motion.div className="hero-art" initial={{opacity:0,scale:.82,rotate:4}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1.1,delay:.25}}>
        <div className="portrait-frame"><div className="portrait-inner"><div className="portrait-glow"/><div className="portrait-placeholder"><div className="portrait-flower">✿</div><span>YOUR PHOTO<br/>GOES HERE</span><small>Upload Edina's favourite portrait</small><Link to="/upload" className="mini-upload"><Camera size={14}/> Add photo</Link></div></div></div>
        <div className="floating-note note-top"><Sparkles size={14}/> One of a kind</div><div className="floating-note note-bottom"><Heart size={14} fill="currentColor"/> So loved</div>
        <div className="art-star star-a">✦</div><div className="art-star star-b">✧</div>
      </motion.div>
      <a href="#story" className="scroll-cue"><span>SCROLL TO FEEL THE LOVE</span><ChevronDown size={16}/></a>
    </section>

    <section className="intro-section wrap" id="story">
      <motion.div className="section-kicker" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>A LETTER FROM THE HEART</motion.div>
      <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>To my wonderful <em>sister.</em></motion.h2>
      <motion.div className="letter-card" initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
        <div className="letter-top"><span>✧ &nbsp; A LITTLE NOTE FOR YOU</span><Heart size={18}/></div>
        <p>Dear Edina,</p>
        <p>Today is all about celebrating <strong>you</strong> — the beautiful person you are and the light you bring into the lives around you. As you step into 28, I hope life surprises you in the loveliest ways.</p>
        <p>May your days be filled with genuine laughter, a peaceful heart, good health, bold dreams, answered prayers, and people who love you as beautifully as you deserve. May every new door lead to something wonderful.</p>
        <p>Keep growing. Keep glowing. Keep being unapologetically you. Your story is still unfolding, and I know there are extraordinary chapters ahead.</p>
        <div className="letter-sign">With all my love, <span>Luis Reginald</span> ♡</div>
        <div className="letter-watermark">E</div>
      </motion.div>
    </section>

    <section className="memory-section" id="memories"><div className="wrap">
      <div className="section-heading"><div><div className="section-kicker">THE MOMENTS THAT MATTER</div><h2>Your little world<br/><em>of memories.</em></h2></div><Link to="/upload" className="button button-outline"><ImagePlus size={16}/> Add your photos</Link></div>
      {photos.length ? <div className="memory-grid">{photos.map((photo,i)=><motion.button key={photo.id} className={`memory-tile tile-${i%4}`} onClick={()=>setLightbox(photo)} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}}><img src={photo.url} alt={photo.name}/><span className="tile-overlay"><Heart size={17}/> A moment to treasure</span></motion.button>)}</div> :
      <div className="empty-gallery"><div className="empty-icon"><Camera size={28}/></div><h3>Your memories belong here.</h3><p>Start the gallery with Edina's favourite photos. Every smile deserves a place.</p><Link to="/upload" className="button button-primary">Upload beautiful moments <ArrowUpRight size={16}/></Link></div>}
    </div></section>

    <section className="gift-section wrap">
      <motion.div className="gift-panel" initial={{opacity:0,scale:.96}} whileInView={{opacity:1,scale:1}} viewport={{once:true}}>
        <div className="gift-spark gift-spark-1">✦</div><div className="gift-spark gift-spark-2">✧</div>
        <div className="section-kicker">WAIT… THERE'S MORE</div><div className="gift-emoji"><Gift size={52} strokeWidth={1.1}/></div>
        <h2>A little <em>surprise</em><br/>just for you.</h2>
        <p>Some words are too special to leave unopened.</p>
        <button className="button button-primary" onClick={()=>{setGiftOpen(v=>!v);if(!giftOpen)celebrate()}}>{giftOpen ? "Close your surprise" : "Unwrap your surprise"} <Sparkles size={16}/></button>
        <AnimatePresence>{giftOpen && <motion.div className="surprise-note" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}><p>Edina, never forget how much you matter. I am grateful to call you my sister. May 28 be your most beautiful chapter yet — full of favour, growth, laughter and unforgettable wins. The best is still ahead. Happy birthday! ❤️</p><strong>— Luis, always cheering for you.</strong></motion.div>}</AnimatePresence>
      </motion.div>
    </section>

    <footer className="footer"><div className="footer-heart">♡</div><p>Made with love, just for <strong>Edina Reginald</strong>.</p><span>FROM YOUR BROTHER · LUIS REGINALD · 07.12.2026</span><Link to="/upload">Manage birthday photos <ArrowUpRight size={13}/></Link></footer>
    <AnimatePresence>{lightbox && <motion.div className="lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setLightbox(null)}><button className="lightbox-close"><X/></button><motion.img src={lightbox.url} alt={lightbox.name} initial={{scale:.9}} animate={{scale:1}}/></motion.div>}</AnimatePresence>
  </main>;
}

function UploadPage({ photos, setPhotos }: { photos: MemoryPhoto[]; setPhotos: (p: MemoryPhoto[])=>void }) {
  const [files,setFiles] = useState<File[]>([]);
  const [previews,setPreviews] = useState<string[]>([]);
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState("");
  const [drag,setDrag] = useState(false);

  useEffect(()=>()=>previews.forEach(URL.revokeObjectURL),[previews]);
  const choose = (incoming: FileList | null) => {
    if(!incoming)return;
    const valid=Array.from(incoming).filter(f=>f.type.startsWith("image/"));
    const next=[...files,...valid].slice(0,12);
    setFiles(next);setPreviews(next.map(f=>URL.createObjectURL(f)));setMessage("");
  };
  const upload = async () => {
    if(!files.length){setMessage("Choose at least one photo first.");return;}
    setBusy(true);setMessage("Uploading your photos securely…");
    const added:MemoryPhoto[]=[];
    try{
      for(const file of files){
        const form=new FormData();form.append("image",file);
        const response=await fetch("/api/upload",{method:"POST",body:form});
        const result=await response.json();
        if(!response.ok||!result.success)throw new Error(result.error||"An upload failed.");
        added.push({id:result.image.id,url:result.image.display_url||result.image.url,thumb:result.image.thumb,name:file.name,addedAt:Date.now()});
      }
      const updated=[...added,...photos];setPhotos(updated);localStorage.setItem(STORE_KEY,JSON.stringify(updated));
      setFiles([]);setPreviews([]);setMessage(`Lovely! ${added.length} photo${added.length===1?"":"s"} uploaded successfully.`);
    }catch(e){setMessage(e instanceof Error?e.message:"Upload failed. Please try again.");}
    finally{setBusy(false);}
  };
  const remove = (id:string) => {const updated=photos.filter(p=>p.id!==id);setPhotos(updated);localStorage.setItem(STORE_KEY,JSON.stringify(updated));};

  return <main className="upload-page wrap">
    <Link to="/" className="back-link"><ArrowLeft size={16}/> Back to the birthday page</Link>
    <motion.div className="upload-heading" initial={{opacity:0,y:25}} animate={{opacity:1,y:0}}><div className="section-kicker">THE PRIVATE PHOTO STUDIO</div><h1>Make her memories<br/><em>shine.</em></h1><p>Upload the photos that make Edina smile. They'll become part of her birthday gallery.</p></motion.div>
    <motion.div className={`dropzone ${drag?"dragging":""}`} initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{delay:.1}} onDragOver={e=>{e.preventDefault();setDrag(true)}} onDragLeave={()=>setDrag(false)} onDrop={e=>{e.preventDefault();setDrag(false);choose(e.dataTransfer.files)}}>
      <div className="drop-icon"><CloudUpload size={30}/></div><h2>Drop your photos here</h2><p>or choose images from your device</p>
      <label className="button button-primary file-button"><Upload size={16}/> Choose photos<input type="file" accept="image/*" multiple onChange={e=>choose(e.target.files)}/></label>
      <small>JPG, PNG, WEBP · Up to 4 MB per photo · 12 photos per batch</small>
    </motion.div>
    {previews.length>0 && <section className="preview-area"><div className="preview-title"><h3>Ready to upload <span>{files.length}</span></h3><button className="text-button" onClick={()=>{setFiles([]);setPreviews([])}}>Clear all</button></div><div className="preview-grid">{previews.map((src,i)=><div className="preview-item" key={src}><img src={src} alt={files[i]?.name||"Selected photo"}/><span>{files[i]?.name}</span></div>)}</div><button className="button button-primary upload-submit" disabled={busy} onClick={upload}>{busy?<><span className="spinner"/> Uploading…</>:<>Upload to ImgBB <CloudUpload size={17}/></>}</button></section>}
    {message && <motion.div className={`upload-message ${message.startsWith("Lovely")?"success":""}`} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}><Sparkles size={16}/>{message}</motion.div>}
    <div className="privacy-note"><LockKeyhole size={17}/><div><strong>Your API key stays private.</strong><p>Uploads go through this project's server endpoint. The ImgBB key is read from the server-side <code>IMGBB_API</code> environment variable and is never sent to the browser.</p></div></div>
    <section className="uploaded-list"><div className="preview-title"><h3>Photos in this browser <span>{photos.length}</span></h3><Link to="/" className="text-button">View birthday page ↗</Link></div>{photos.length===0?<p className="no-photos">Your uploaded gallery will appear here.</p>:<div className="preview-grid saved-grid">{photos.map(p=><div className="preview-item saved-item" key={p.id}><img src={p.thumb||p.url} alt={p.name}/><span>{p.name}</span><button onClick={()=>remove(p.id)} aria-label={`Remove ${p.name}`}><Trash2 size={14}/></button></div>)}</div>}</section>
    <p className="upload-footnote">A little corner of the internet, made with love by Luis Reginald. ♡</p>
  </main>;
}

export default function App(){
  const [photos,setPhotosState]=useState<MemoryPhoto[]>(readPhotos);
  const setPhotos=(p:MemoryPhoto[])=>{setPhotosState(p);localStorage.setItem(STORE_KEY,JSON.stringify(p));};
  const location=useLocation();
  useEffect(()=>{window.scrollTo({top:0,behavior:"instant" as ScrollBehavior})},[location.pathname]);
  return <><FloatingDecor/><Header/><AnimatePresence mode="wait"><Routes location={location} key={location.pathname}><Route path="/" element={<Home photos={photos}/>}/><Route path="/upload" element={<UploadPage photos={photos} setPhotos={setPhotos}/>}/><Route path="*" element={<Home photos={photos}/>}/></Routes></AnimatePresence></>;
}