import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ChevronDown, Heart, Mail, Music2, Pause, Play, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { CONFIG } from './config';
import './styles.css';

const photoFiles = [
  'photo-01.jpg','photo-02.jpg','Snapchat-1009650167.jpg','Snapchat-1009672539.jpg',
  'Snapchat-1032795742.jpg','Snapchat-1077498167.jpg','Snapchat-1105975783.jpg','Snapchat-1147565270.jpg',
  'Snapchat-115972921.jpg','Snapchat-1231696415.jpg','Snapchat-1233883448.jpg','Snapchat-1234021425.jpg',
  'Snapchat-1253663225.jpg','Snapchat-1287560463.jpg','Snapchat-1381996207.jpg','Snapchat-1396060456.jpg',
  'Snapchat-142690537.jpg','Snapchat-1451756501.jpg','Snapchat-1464851985.jpg','Snapchat-1467686108.jpg',
  'Snapchat-1543707263.jpg','Snapchat-1558043310.jpg','Snapchat-1570180949.jpg','Snapchat-1593447840.jpg',
  'Snapchat-1606275141.jpg','Snapchat-165462528.jpg','Snapchat-1680565118.jpg','Snapchat-1719119833.jpg',
  'Snapchat-1749343090.jpg','Snapchat-1758048480.jpg','Snapchat-1775721829.jpg','Snapchat-1800498688.jpg',
  'Snapchat-1809872243.jpg','Snapchat-1827261766.jpg','Snapchat-1846503811.jpg','Snapchat-1895678360.jpg',
  'Snapchat-1932898001.jpg','Snapchat-1937904123.jpg','Snapchat-1959367614.jpg','Snapchat-2054519654.jpg',
  'Snapchat-2113110320.jpg','Snapchat-24931428.jpg','Snapchat-355302034.jpg','Snapchat-373567618.jpg',
  'Snapchat-377945768.jpg','Snapchat-380540859.jpg','Snapchat-40062696.jpg','Snapchat-474869711.jpg',
  'Snapchat-482086955.jpg','Snapchat-521792565.jpg','Snapchat-527223978.jpg','Snapchat-579829970.jpg',
  'Snapchat-616369373.jpg','Snapchat-633235793.jpg','Snapchat-645022580.jpg','Snapchat-697869912.jpg',
  'Snapchat-792855052.jpg','Snapchat-863458596.jpg','Snapchat-863643222.jpg','Snapchat-883372852.jpg',
  'Snapchat-893972870.jpg','Snapchat-920040837.jpg','Snapchat-992178492.jpg',
];
const photos = photoFiles.map((filename, i) => ({
  id: i + 1,
  src: `/photos/${filename}`,
  caption: CONFIG.photoCaptions[i % CONFIG.photoCaptions.length],
}));
const floatingBits = Array.from({ length: 22 }, (_, i) => ({ left: `${(i * 37) % 100}%`, delay: `${(i % 7) * -1.7}s`, duration: `${12 + (i % 6) * 3}s`, size: 10 + (i % 4) * 5 }));

function FloatingDecor() {
  return <div className="float-layer" aria-hidden="true">{floatingBits.map((b, i) => <span key={i} className={i % 3 === 0 ? 'petal' : 'float-heart'} style={{ left: b.left, animationDelay: b.delay, animationDuration: b.duration, fontSize: b.size }}>{i % 3 === 0 ? '✿' : '♥'}</span>)}</div>;
}
function SectionTitle({ eyebrow, children, sub }) { return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{children}</h2>{sub && <p>{sub}</p>}</div>; }
function App() {
  const [entered, setEntered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [selected, setSelected] = useState(null);
  const [openedReason, setOpenedReason] = useState(null);
  const [letterOpen, setLetterOpen] = useState(false);
  const [finalOpen, setFinalOpen] = useState(false);
  const [heartCount, setHeartCount] = useState(0);
  const audioRef = useRef(null);
  const [audioMissing, setAudioMissing] = useState(false);
  const reasons = useMemo(() => Array.from({ length: 50 }, (_, i) => CONFIG.reasons[i % CONFIG.reasons.length]), []);

  useEffect(() => { document.title = `${CONFIG.title} ♥`; }, []);
  useEffect(() => {
    if (!selected && !letterOpen && !finalOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelected(null);
        setLetterOpen(false);
        setFinalOpen(false);
      }
      if (selected && event.key === 'ArrowLeft') changePhoto(-1);
      if (selected && event.key === 'ArrowRight') changePhoto(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selected, letterOpen, finalOpen]);
  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try { if (playing) { audio.pause(); setPlaying(false); } else { await audio.play(); setPlaying(true); setAudioMissing(false); } }
    catch { setAudioMissing(true); setPlaying(false); }
  };
  const openMemory = (photo) => setSelected(photo);
  const changePhoto = (direction) => setSelected((current) => {
    if (!current) return current;
    const idx = photos.findIndex(p => p.id === current.id);
    return photos[(idx + direction + photos.length) % photos.length];
  });
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return <>
    <audio ref={audioRef} src={CONFIG.songSrc} loop onEnded={() => setPlaying(false)} onError={() => setAudioMissing(true)} />
    <FloatingDecor />
    {!entered ? <main className="welcome-screen">
      <div className="welcome-glow" />
      <motion.div className="welcome-card" initial={{ opacity: 0, y: 28, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, ease: 'easeOut' }}>
        <motion.div className="tiny-heart" animate={{ scale: [1, 1.16, 1], rotate: [0, -8, 8, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>♥</motion.div>
        <span className="eyebrow">A little something, made with love</span>
        <h1>Hey, <em>{CONFIG.nickname}</em><span className="pink-dot">.</span></h1>
        <p className="welcome-sub">Before you step into another year, I wanted to give you a little place filled with our favourite kind of magic.</p>
        <p className="welcome-note">A few memories. A few words. A million feelings.</p>
        <button className="primary-btn" onClick={() => { startMusic(); setEntered(true); }}><Heart size={17} fill="currentColor" /> Enter our little universe</button>
        <div className="welcome-foot"><Sparkles size={14}/> made just for you <Sparkles size={14}/></div>
      </motion.div>
      <div className="corner-note">turn the page, my love ♥</div>
    </main> : <>
      <header className="topbar"><a className="brand" href="#top" onClick={e => {e.preventDefault(); scrollTo('top')}}><span>♥</span> our little universe</a><nav><button onClick={() => scrollTo('memories')}>Memories</button><button onClick={() => scrollTo('reasons')}>Reasons</button><button onClick={() => scrollTo('letter')}>A letter</button></nav><button className={`music-pill ${playing ? 'is-playing' : ''}`} onClick={startMusic}><span className="music-bars"><i/><i/><i/></span>{playing ? 'Playing our song' : 'Play our song'} {playing ? <Pause size={14}/> : <Play size={14}/>}</button></header>
      <main id="top">
        <section className="hero section-wrap"><div className="hero-copy"><span className="eyebrow">A little website, a million feelings</span><motion.h1 initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.8}}>Every little thing<br/>leads me back <em>to you.</em></motion.h1><p>This is a tiny collection of moments, smiles and words I never want to forget. Take your time, pretty girl.</p><div className="hero-actions"><button className="primary-btn" onClick={() => scrollTo('memories')}>Explore our memories <ArrowDown size={16}/></button><button className="text-btn" onClick={startMusic}><Music2 size={16}/> {playing ? 'Pause the soundtrack' : 'Set the mood'}</button></div></div><div className="hero-art"><div className="sun-disc"/><div className="hero-photo-frame"><img className="hero-photo" src="/photos/photo-01.jpg" alt="Chinnu in a favourite memory"/><div className="tape tape-one"/><div className="tape tape-two"/></div><div className="scribble">my favourite<br/><em>human</em> ✿</div><div className="orbit-heart">♥</div></div><div className="hero-bottom"><span>SCROLL A LITTLE, STAY A WHILE</span><span>01 / OUR STORY</span></div></section>

        <section id="memories" className="memories-section section-wrap"><SectionTitle eyebrow="THE LITTLE THINGS I KEEP" sub="Sixty-three little windows into moments worth keeping.">A gallery of <em>us.</em></SectionTitle><div className="gallery-intro"><span>01 — 63</span><p>Tap any photograph to make it a little bigger.</p><span>♡</span></div><div className="photo-grid">{photos.map((photo, i) => <motion.button className={`photo-card photo-card-${i % 5}`} key={photo.id} onClick={() => openMemory(photo)} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true, amount:.12}} transition={{duration:.45, delay:(i%6)*.045}} whileHover={{y:-7, rotate: i%2 ? 1.5 : -1.5}}><div className="photo-image"><img src={photo.src} alt={`Memory ${photo.id}`} loading="lazy" onError={e => { e.currentTarget.style.display='none'; e.currentTarget.parentElement.classList.add('missing-photo'); }} /><span className="photo-fallback">Memory {String(photo.id).padStart(2,'0')}<small>♥</small></span><span className="photo-number">{String(photo.id).padStart(2,'0')}</span></div><span className="photo-caption">{photo.caption}</span></motion.button>)}</div><p className="gallery-footnote">Every photo has a place here. Every memory is yours to keep. ♥</p></section>

        <section className="soundtrack-section"><div className="soundtrack-inner"><div className="record-wrap"><div className={`record ${playing ? 'spinning' : ''}`}><div className="record-label">♥<small>for you</small></div></div><span className="record-spark">✧</span></div><div className="sound-copy"><span className="eyebrow">A SOUNDTRACK FOR THIS LITTLE WORLD</span><h2>Some songs just<br/><em>feel like you.</em></h2><p>Press play and let this song keep us company while you wander through these memories.</p><div className="track-card"><div className="track-icon"><Music2 size={20}/></div><div className="track-info"><b>{CONFIG.songTitle}</b><span>{CONFIG.songArtist}</span></div><button className="round-play" onClick={startMusic} aria-label={playing ? 'Pause music' : 'Play music'}>{playing ? <Pause size={18}/> : <Play size={18} fill="currentColor"/>}</button></div>        {audioMissing && <small className="audio-hint">The soundtrack couldn't load. Please check the MP3 in <code>public/music</code>.</small>}</div></div></section>

        <section id="reasons" className="reasons-section section-wrap"><SectionTitle eyebrow="A FEW THINGS I ADORE" sub="A little reminder, in case you ever forget. Open any heart.">50 reasons, <em>and counting.</em></SectionTitle><div className="love-jar" role="region" aria-label="A jar filled with 50 love notes"><div className="jar-lid" aria-hidden="true"><span/><span/><span/></div><div className="jar-ribbon" aria-hidden="true"><i/><i/></div><div className="jar-label"><span>love</span><b>notes</b></div><div className="reasons-grid">{reasons.map((reason, i) => <button key={i} type="button" className={`reason-card ${openedReason === i ? 'reason-open' : ''}`} aria-expanded={openedReason === i} aria-label={openedReason === i ? `Reason ${i+1}: ${reason}. Close reason` : `Open reason ${i+1}`} onClick={() => setOpenedReason(openedReason === i ? null : i)}><span className="reason-number">{String(i+1).padStart(2,'0')}</span><Heart className="reason-heart" size={21} fill={openedReason === i ? 'currentColor' : 'none'}/>{openedReason === i ? <span className="reason-content"><span className="reason-text">{reason}</span><img className="reason-photo" src={photos[i].src} alt={`Photo corresponding to reason ${i+1}: ${reason}`} loading="lazy"/></span> : <span className="reason-prompt">tap to open</span>}</button>)}</div></div></section>

        <section className="timeline-section"><div className="section-wrap"><SectionTitle eyebrow="A STORY STILL BEING WRITTEN" sub="The dates and details are yours to personalise — these are just gentle prompts.">Little moments, <em>big feelings.</em></SectionTitle><div className="timeline"><div className="timeline-item"><span className="timeline-dot">♥</span><span className="timeline-label">THE BEGINNING</span><h3>When our story started</h3><p>The first hello, the first conversation, the first little spark. Add your date and memory here.</p></div><div className="timeline-item"><span className="timeline-dot">♥</span><span className="timeline-label">A FAVOURITE CHAPTER</span><h3>A day I wish I could replay</h3><p>Write about a day that still makes you smile whenever you think about it.</p></div><div className="timeline-item"><span className="timeline-dot">♥</span><span className="timeline-label">RIGHT NOW</span><h3>Still my favourite person</h3><p>And somehow, there are still so many beautiful memories waiting for us.</p></div></div></div></section>

        <section id="letter" className="letter-section section-wrap"><div className="letter-decoration">✿</div><div className="letter-card"><span className="eyebrow">A NOTE FROM MY HEART</span><h2>For you, <em>always.</em></h2><p className="letter-teaser">Some things are easier to write than say out loud. I saved a few of them here.</p><button className="envelope-btn" onClick={() => setLetterOpen(true)}><Mail size={18}/> Open your letter <span>♥</span></button><div className="letter-sign">with love, always</div></div></section>

        <section className="final-section"><div className="final-stars">✧　·　♡　·　✧</div><span className="eyebrow">AND BEFORE YOU GO…</span><h2>Here's to another year<br/>of <em>little moments.</em></h2><p>More laughter. More adventures. More reasons to smile.</p><button className="final-btn" onClick={() => setFinalOpen(true)}>One last little surprise <Heart size={17} fill="currentColor"/></button><div className="final-sign">Happy New Year, {CONFIG.nickname}. ♥</div><span className="final-year">WITH LOVE, INTO EVERY TOMORROW</span></section>
      </main>
      <footer className="footer"><span>made with a whole lot of love ♥</span><button onClick={() => scrollTo('top')}>back to the beginning ↑</button></footer>
      <button className={`floating-music ${playing ? 'active' : ''}`} onClick={startMusic} aria-label="Toggle music"><Music2 size={18}/></button>
    </>}

    <AnimatePresence>{selected && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setSelected(null)}><motion.div className="memory-modal" initial={{y:25,scale:.96}} animate={{y:0,scale:1}} exit={{y:20,scale:.97}} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}><X size={19}/></button><button className="modal-arrow left" onClick={() => changePhoto(-1)}><ArrowLeft size={18}/></button><div className="modal-photo"><img src={selected.src} alt={`Memory ${selected.id}`} onError={e => {e.currentTarget.style.display='none';}}/><span className="modal-fallback">Your memory belongs here ♥</span></div><span className="eyebrow">A MEMORY TO KEEP · {String(selected.id).padStart(2,'0')}</span><p>{selected.caption}</p><button className="modal-arrow right" onClick={() => changePhoto(1)}><ArrowRight size={18}/></button></motion.div></motion.div>}</AnimatePresence>
    <AnimatePresence>{letterOpen && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setLetterOpen(false)}><motion.div className="letter-modal" role="dialog" aria-modal="true" aria-label="Your letter" initial={{y:30,rotate:1}} animate={{y:0,rotate:0}} exit={{y:20}} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setLetterOpen(false)} aria-label="Close letter"><X size={19}/></button><div className="letter-modal-paper"><span className="eyebrow">JUST BETWEEN YOU AND ME</span><h2>My dearest <em>{CONFIG.nickname},</em></h2><p className="letter-body">{CONFIG.letter.replace('Chinnu', CONFIG.nickname)}</p><div className="letter-end">♡</div></div></motion.div></motion.div>}</AnimatePresence>
    <AnimatePresence>{finalOpen && <motion.div className="modal-backdrop finale-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setFinalOpen(false)}><motion.div className="final-modal" initial={{scale:.7,y:20}} animate={{scale:1,y:0}} exit={{scale:.8}} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setFinalOpen(false)}><X size={19}/></button><div className="big-heart">♥</div><span className="eyebrow">MY FAVOURITE WISH</span><h2>May the year be<br/><em>as lovely as you.</em></h2><p>And if I get to be part of even a few of your smiles, I'll call that a beautiful year.</p><div className="confetti-line">✧　♡　✦　♡　✧</div><b>Happy New Year, {CONFIG.nickname}!</b></motion.div></motion.div>}</AnimatePresence>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
