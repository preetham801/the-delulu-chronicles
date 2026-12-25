import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CakeSlice,
  ChevronRight,
  CirclePlay,
  Flower2,
  Gift,
  Heart,
  Mail,
  Music2,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { birthdayPhotos, finaleMessage, friendshipChapters, friendshipLetters, friendshipStartDate, futureCapsuleHighlight, futureCapsuleMessage, memoryClips, starMessages, surpriseBoxes } from "./data/chronicles";
import "./App.css";

type MemoryClip = (typeof memoryClips)[number];

const starField = Array.from({ length: 76 }, (_, index) => ({
  left: `${(index * 47.31 + 9) % 100}%`,
  top: `${(index * 73.17 + 3) % 100}%`,
  delay: `${(index % 11) * -0.47}s`,
  size: index % 9 === 0 ? "2px" : "1px",
}));

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" as const } },
};

function App() {
  const [stage, setStage] = useState(0);
  const [selectedClip, setSelectedClip] = useState<MemoryClip | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [openLetter, setOpenLetter] = useState<number | null>(null);
  const [openGift, setOpenGift] = useState<number | null>(null);
  const [starMessage, setStarMessage] = useState<number | null>(null);
  const [capsuleOpen, setCapsuleOpen] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const stars = useMemo(() => starField, []);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedClip) return;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedClip(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [selectedClip]);

  useEffect(() => {
    if (selectedPhoto === null) return;
    const handlePhotoKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPhoto(null);
      if (event.key === "ArrowRight") setSelectedPhoto((current) => current === null ? null : (current + 1) % birthdayPhotos.length);
      if (event.key === "ArrowLeft") setSelectedPhoto((current) => current === null ? null : (current - 1 + birthdayPhotos.length) % birthdayPhotos.length);
    };
    window.addEventListener("keydown", handlePhotoKeys);
    return () => window.removeEventListener("keydown", handlePhotoKeys);
  }, [selectedPhoto]);

  const enterChronicles = () => {
    setStage(3);
    window.setTimeout(() => {
      document.getElementById("chronicles")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <MotionConfig reducedMotion="user">
    <main className={stage < 3 ? "opening-screen" : "chronicles-page"}>
      <div className="stars" aria-hidden="true">
        {stars.map((star, index) => (
            <span
            key={index}
              className="star"
            style={{
              left: star.left,
              top: star.top,
              animationDelay: star.delay,
              width: star.size,
              height: star.size,
            }}
            />
        ))}
      </div>
      <div className="ambient-glow" aria-hidden="true" />

      <AnimatePresence mode="wait">
        {stage < 3 ? (
          <motion.div
            className="opening-stage"
            key={stage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98, filter: "blur(8px)" }}
            transition={{ duration: 0.8 }}
          >
            {stage === 0 && (
              <motion.section className="intro-content" variants={reveal} initial="hidden" animate="visible">
                <div className="opening-mark"><Sparkles size={17} /> THE DELULU CHRONICLES</div>
                <p className="eyebrow">A LITTLE SOMETHING FOR SOMEONE SPECIAL</p>
                <h1>
                  Some people make
                  <br />
                  ordinary days
                  <br />
                  <span>unforgettable.</span>
                </h1>
                <p className="intro-description">
                  And this little universe is dedicated to one of them.
                </p>
                <button className="surprise-button" onClick={() => setStage(1)}>
                  Open Your Surprise, Nandhu <ArrowRight size={16} />
                </button>
                <p className="bottom-note">MADE WITH A LITTLE MAGIC & MANY MEMORIES</p>
                <div className="scroll-cue" aria-hidden="true"><ArrowDown size={14} /></div>
              </motion.section>
            )}

            {stage === 1 && (
              <motion.section className="birthday-content" variants={reveal} initial="hidden" animate="visible">
                <p className="eyebrow">TODAY IS ALL ABOUT YOU</p>
                <h1>
                  Happy Birthday,
                  <br />
                  <span>Nandhu!</span>
                </h1>
                <p className="intro-description">Welcome to The Delulu Chronicles.</p>
                <div className="birthday-decoration" aria-hidden="true">
                  <span>✳</span><Heart size={19} /><span>✳</span>
                </div>
                <button className="surprise-button" onClick={() => setStage(2)}>
                  Let&apos;s Celebrate <Heart size={15} />
                </button>
              </motion.section>
            )}

            {stage === 2 && (
              <motion.section className="celebration-content" variants={reveal} initial="hidden" animate="visible">
                <div className="celebration-confetti" aria-hidden="true">
                  {Array.from({ length: 24 }, (_, index) => <i key={index} />)}
                </div>
                <motion.div
                  className="floating-icons"
                  animate={{ y: [0, -9, 0], rotate: [0, 3, -3, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  aria-hidden="true"
                >
                  <Flower2 /><Heart /><Sparkles />
                </motion.div>
                <p className="eyebrow">A DAY AS BEAUTIFUL AS YOUR SMILE</p>
                <h1 className="celebration-heading">
                  Happy Birthday
                  <br />
                  <span>My Delulu!</span>
                </h1>
                <div className="cake-container" aria-label="Birthday cake illustration">
                  <div className="cake-glow" />
                  <CakeSlice className="cake-icon" strokeWidth={1.15} />
                  <span className="cake-sparkles">✦　✧　✦</span>
                </div>
                <div className="date-card">
                  <span>DECEMBER</span><strong>26</strong><span>A DAY TO CELEBRATE YOU</span>
                </div>
                <p className="celebration-message">
                  Five years of friendship, countless memories,
                  <br className="desktop-break" /> and a million reasons to celebrate you.
                </p>
                <button className="surprise-button" onClick={enterChronicles}>
                  Explore Our Memories <ArrowRight size={16} />
                </button>
              </motion.section>
            )}
          </motion.div>
        ) : (
          <motion.div
            className="chronicles-content"
            id="chronicles"
            key="chronicles"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <header className="site-header">
              <a className="wordmark" href="#top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                <Sparkles size={16} /> <span>THE DELULU CHRONICLES</span>
              </a>
              <nav aria-label="Main navigation">
                <a href="#story">Our story</a>
                <a href="#memories">Memory lane</a>
                <a href="#letters">Letters</a>
                <a href="#note">A little note</a>
              </nav>
              <span className="header-date">DEC 26 <span>·</span> FOR NANDHU</span>
            </header>

            <section className="story-hero" id="top">
              <div className="hero-orbit orbit-one" aria-hidden="true" />
              <div className="hero-orbit orbit-two" aria-hidden="true" />
              <motion.div className="story-hero-copy" initial="hidden" animate="visible" variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.13 } },
              }}>
                <motion.p className="eyebrow" variants={reveal}>FIVE YEARS, AND STILL OURS TO WRITE</motion.p>
                <motion.h1 variants={reveal}>A friendship written<br />in <span>little moments.</span></motion.h1>
                <motion.p className="hero-subtitle" variants={reveal}>
                  The laughs, the long conversations, the little misunderstandings — and the way we find our way back.
                </motion.p>
                <motion.a className="text-link" href="#story" variants={reveal}>
                  Turn the first page <ArrowDown size={14} />
                </motion.a>
              </motion.div>
              <div className="hero-caption"><span>01 / 05</span><span>A STORY STILL UNFOLDING</span></div>
              <span className="hero-sparkle sparkle-a" aria-hidden="true">✦</span>
              <span className="hero-sparkle sparkle-b" aria-hidden="true">✧</span>
              <span className="hero-sparkle sparkle-c" aria-hidden="true">✦</span>
            </section>

            <section className="universe-section section-wrap" id="universe">
              <div className="universe-copy">
                <p className="eyebrow">A SMALL UNIVERSE, JUST FOR YOU</p>
                <h2>Nandhu, you are<br /><em>made of stardust.</em></h2>
                <p>Tap a star and find a little reminder tucked into the night.</p>
                <div className="star-message" aria-live="polite">{starMessage === null ? "✦ Choose a star to discover a note" : <><span className="message-label">{starMessages[starMessage].title}</span><strong className="message-display">{starMessages[starMessage].highlight}</strong><span className="message-body">{starMessages[starMessage].message}</span></>}</div>
              </div>
              <div className="universe-orb"><span>Nandhu</span>{starMessages.map((star, index) => <button className="universe-star" key={star.title} style={{ left: `${9 + index * 15}%`, top: `${18 + (index % 3) * 27}%`, animationDelay: `${index * -0.47}s` }} onClick={() => setStarMessage(index)} aria-label={`Reveal ${star.title}`} />)}</div>
            </section>

            <section className="milestone-section section-wrap">
              <p className="eyebrow">A FRIENDSHIP STILL GROWING</p>
              <h2>Every year, a little more <em>us.</em></h2>
              {friendshipStartDate ? <p className="milestone-count">{formatFriendshipDuration(friendshipStartDate)}</p> : <p className="milestone-note">Five years of friendship, and so many pages still unwritten.<br />Set the start date in <code>src/data/chronicles.ts</code> to see our live count.</p>}
              <span className="milestone-caption">OF LAUGHTER, CONVERSATIONS & FINDING OUR WAY BACK</span>
            </section>

            <section className="letters-section section-wrap" id="letters">
              <div className="section-heading"><p className="eyebrow">A NOTE FOR EVERY KIND OF DAY</p><h2>Open <em>when...</em></h2><p>Four little letters, waiting right here whenever you need them.</p></div>
              <div className="letters-grid">{friendshipLetters.map((letter, index) => <motion.button className={`letter-card ${openLetter === index ? "is-open" : ""}`} key={letter.title} onClick={() => setOpenLetter(openLetter === index ? null : index)} aria-expanded={openLetter === index} whileHover={{ y: -4 }}><span className="envelope-art"><Mail size={28} /><i /></span><span className="message-label">{letter.title}</span>{openLetter === index ? <><strong className="message-display">{letter.highlight}</strong><span className="letter-reveal">{letter.message}</span></> : <span className="letter-reveal">Open this letter when you need it</span>}</motion.button>)}</div>
            </section>

            <section className="surprises-section section-wrap">
              <div className="section-heading"><p className="eyebrow">A LITTLE MYSTERY</p><h2>Pick a <em>present.</em></h2><p>Three small surprises, each with a note inside.</p></div>
              <div className="gift-grid">{surpriseBoxes.map((gift, index) => <motion.button className={`gift-card ${openGift === index ? "is-open" : ""}`} key={gift.title} onClick={() => setOpenGift(openGift === index ? null : index)} aria-expanded={openGift === index} whileHover={{ y: -5 }}><span className="gift-art"><Gift size={31} /><i /></span><strong>{openGift === index ? gift.title : "A wrapped surprise"}</strong><span>{openGift === index ? gift.message : "Unwrap when ready"}</span></motion.button>)}</div>
            </section>

            <section className="timeline-section section-wrap" id="story">
              <div className="section-heading">
                <p className="eyebrow">A LITTLE LOOK BACK</p>
                <h2>Our story, <em>chapter by chapter.</em></h2>
                <p>Five chapters, no made-up details. Add your dates, words, and photos in the chronicles data file.</p>
              </div>
              <div className="timeline">
                {friendshipChapters.map((chapter, index) => (
                  <motion.article
                    className={`timeline-card ${index % 2 === 1 ? "timeline-card-reverse" : ""}`}
                    key={chapter.number}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{ duration: 0.65, delay: (index % 2) * 0.08 }}
                  >
                    <div className="timeline-art" style={{ "--chapter-hue": chapter.hue } as React.CSSProperties}>
                      {chapter.image ? (
                        <img src={chapter.image} alt={chapter.imageAlt} />
                      ) : (
                        <div className="art-placeholder">
                          <span className="art-number">{chapter.number}</span>
                          <span className="art-caption"><Sparkles size={13} /> YOUR PHOTO OR VIDEO HERE</span>
                        </div>
                      )}
                      <span className="art-chapter">CHAPTER {chapter.number}</span>
                    </div>
                    <div className="timeline-copy">
                      <span className="timeline-date">{chapter.date}</span>
                      <h3>{chapter.title}</h3>
                      <p>{chapter.description}</p>
                      <span className="chapter-rule"><span /></span>
                    </div>
                    <span className="timeline-node" aria-hidden="true">{chapter.number}</span>
                  </motion.article>
                ))}
              </div>
            </section>

            <section className="birthday-gallery section-wrap" aria-labelledby="birthday-gallery-title">
              <div className="section-heading"><p className="eyebrow">A LITTLE ALBUM OF US</p><h2 id="birthday-gallery-title">The moments <em>we keep.</em></h2><p>A collection of photographs, kept just as they are.</p></div>
              <div className="photo-grid">{birthdayPhotos.map((photo, index) => <motion.button className="photo-card" key={photo.src} onClick={() => setSelectedPhoto(index)} aria-label={`View photo: ${photo.title}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.5, delay: (index % 4) * 0.055 }}><span className="photo-frame"><img src={photo.src} alt="" loading="lazy" onError={(event) => { event.currentTarget.style.visibility = "hidden"; }} /></span><span className="photo-card-title">{photo.title}</span></motion.button>)}</div>
            </section>

            <section className="memory-section" id="memories">
              <div className="memory-inner section-wrap">
                <div className="section-heading memory-heading">
                  <p className="eyebrow">THE GOOD BITS, ON REPLAY</p>
                  <h2 id="memory-title">The Moments We Shared,<br /><em>Even Through a Screen.</em></h2>
                  <p>Video-call moments, saved here to revisit whenever we like.</p>
                </div>
                <div className="memory-grid">
                  {memoryClips.map((clip, index) => (
                    <motion.button
                      className={`memory-card memory-card-${index + 1}`}
                      key={clip.title}
                      onClick={() => { setVideoFailed(false); setSelectedClip(clip); }}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.55, delay: index * 0.1 }}
                    >
                      <span className="memory-thumb">
                        {clip.poster ? <img src={clip.poster} alt="" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} /> : <span className="thumb-art" aria-hidden="true"><Music2 /></span>}
                        <span className="play-button"><Play size={16} fill="currentColor" /></span>
                        <span className="memory-counter">RECORDING 0{index + 1}</span>
                      </span>
                      <span className="memory-card-copy">
                        <span><strong>{clip.title}</strong><small>{clip.caption}</small></span>
                        <ArrowUpRight size={17} />
                      </span>
                    </motion.button>
                  ))}
                </div>
                <p className="gallery-hint"><CirclePlay size={14} /> Select a recording to play, pause, or revisit the moment.</p>
              </div>
            </section>

            <section className="media-signoff" aria-label="Friendship memory"><p>Different screens. Countless conversations.<br /><em>One unforgettable friendship.</em></p></section>

            <section className="capsule-section">
              <div className="capsule-inner"><p className="eyebrow">A NOTE ACROSS THE YEARS</p><h2>To the Nandhu<br /><em>of the Future.</em></h2><p>There are still so many beautiful memories for us to make.</p><button className={`capsule-envelope ${capsuleOpen ? "is-open" : ""}`} onClick={() => setCapsuleOpen(!capsuleOpen)} aria-expanded={capsuleOpen}><Mail size={28} /><span>{capsuleOpen ? "SEALED WITH LOVE" : "OPEN YOUR TIME CAPSULE"}</span></button>{capsuleOpen && <motion.div className="capsule-message" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><strong className="message-display">{futureCapsuleHighlight}</strong><p>{futureCapsuleMessage}</p></motion.div>}</div>
            </section>

            <section className="finale-section" aria-label="Birthday wishes for Nandhu">
              <div className="finale-particles" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 8) * -0.7}s` }} />)}</div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.3 }}><p className="eyebrow">AND THE STORY GOES ON</p><div className="finale-flowers" aria-hidden="true">✿　✧　✿</div><p className="finale-memory-line">Some memories never become old. They simply become more precious with time.</p><div className="finale-full-message">{finaleMessage.split(/\r?\n\r?\n/).map((paragraph) => <p className={paragraph === "YOU ARE A BEAUTIFUL PART OF MY STORY." ? "message-display" : "message-body"} key={paragraph}>{paragraph}</p>)}</div><motion.h2 className="finale-birthday" aria-label="Happy Birthday, Nandhuu!" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: {}, visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.045, delayChildren: shouldReduceMotion ? 0 : 0.25 } } }}>{Array.from("HAPPY BIRTHDAY, NANDHUU!").map((letter, index) => <motion.span aria-hidden="true" key={`${letter}-${index}`} variants={{ hidden: { opacity: 0, y: 22, filter: "blur(7px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: shouldReduceMotion ? 0 : 0.48, ease: "easeOut" } } }}>{letter === " " ? "\u00a0" : letter}</motion.span>)}</motion.h2><p className="finale-signoff">Here's to more laughter, more memories and many more beautiful chapters ahead.<br />— Your Best Friend</p></motion.div>
            </section>

            <section className="little-things-section section-wrap">
              <div className="little-things-card">
                <div className="little-things-icon"><Heart size={22} strokeWidth={1.4} /></div>
                <div>
                  <p className="eyebrow">THE LITTLE THINGS</p>
                  <h2>It&apos;s never just one thing.</h2>
                  <p>
                    It&apos;s the funny conversations, the honest disagreements, the quiet patches, and the small talk that somehow gets us back to normal. All of it is part of a friendship I&apos;m grateful to have.
                  </p>
                </div>
                <span className="little-things-star" aria-hidden="true">✧</span>
              </div>
            </section>

            <section className="note-section" id="note">
              <div className="note-inner">
                <p className="eyebrow">ONE THING I HOPE YOU KNOW</p>
                <span className="note-quote-mark" aria-hidden="true">“</span>
                <h2>Thank you for being<br />part of my <em>everyday.</em></h2>
                <p>
                  Five years of being friends is something special. I&apos;m grateful for every laugh, every conversation, every comeback, and for you being you. I hope this next year brings you the kind of joy you give to the people around you.
                </p>
                <div className="note-signoff"><span>ALWAYS CHEERING YOU ON</span><Heart size={15} fill="currentColor" /></div>
                <div className="note-flower" aria-hidden="true">✳</div>
              </div>
            </section>

            <footer className="site-footer">
              <a className="footer-top" href="#top">BACK TO THE BEGINNING <ChevronRight size={13} /></a>
              <p>MADE WITH LOVE, LAUGHTER & A LITTLE DELULU</p>
              <span>HAPPY BIRTHDAY, NANDHU <span>✦</span> DECEMBER 26</span>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedClip && (
          <motion.div
            className="video-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedClip(null)}
          >
            <motion.div
              className="video-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="video-modal-title"
              tabIndex={-1}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button className="modal-close" aria-label="Close video details" onClick={() => setSelectedClip(null)}><X size={18} /></button>
              <div className="modal-media">
                {selectedClip.src && !videoFailed ? (
                  <video src={selectedClip.src} controls playsInline preload="metadata" poster={selectedClip.poster || undefined} onError={() => setVideoFailed(true)}>
                    Your browser does not support video playback.
                  </video>
                ) : (
                  <div className="video-empty-state">
                    <CirclePlay size={35} strokeWidth={1.2} />
                    <span>{videoFailed ? "THIS VIDEO COULD NOT BE LOADED" : "YOUR MEMORY, HERE"}</span>
                  </div>
                )}
              </div>
              <p className="eyebrow">MEMORY LANE</p>
              <h2 id="video-modal-title">{selectedClip.title}</h2>
              <p className="modal-caption">
                {selectedClip.src && !videoFailed
                  ? selectedClip.caption
                  : <>Add your video path to <code>src/data/chronicles.ts</code> to make this memory playable.</>}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {selectedPhoto !== null && <motion.div className="video-modal-backdrop photo-viewer-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedPhoto(null)}><motion.div className="photo-viewer" role="dialog" aria-modal="true" aria-label={`Photo ${selectedPhoto + 1} of ${birthdayPhotos.length}: ${birthdayPhotos[selectedPhoto].title}`} initial={{ opacity: 0, scale: 0.97, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }} onClick={(event) => event.stopPropagation()}><button className="modal-close" aria-label="Close photo viewer" onClick={() => setSelectedPhoto(null)}><X size={18} /></button><button className="photo-nav photo-prev" aria-label="Previous photo" onClick={() => setSelectedPhoto((selectedPhoto - 1 + birthdayPhotos.length) % birthdayPhotos.length)}><ChevronRight size={20} /></button><img src={birthdayPhotos[selectedPhoto].src} alt={birthdayPhotos[selectedPhoto].alt} /><button className="photo-nav photo-next" aria-label="Next photo" onClick={() => setSelectedPhoto((selectedPhoto + 1) % birthdayPhotos.length)}><ChevronRight size={20} /></button><p className="photo-viewer-caption">{birthdayPhotos[selectedPhoto].title}<span>{String(selectedPhoto + 1).padStart(2, "0")} / {String(birthdayPhotos.length).padStart(2, "0")}</span></p></motion.div></motion.div>}
      </AnimatePresence>
    </main>
    </MotionConfig>
  );
}

function formatFriendshipDuration(start: string) {
  const beginning = new Date(`${start}T00:00:00`);
  if (Number.isNaN(beginning.getTime()) || beginning > new Date()) return "Add a valid past date to begin the count.";
  const now = new Date();
  let years = now.getFullYear() - beginning.getFullYear();
  let months = now.getMonth() - beginning.getMonth();
  let days = now.getDate() - beginning.getDate();
  if (days < 0) { months -= 1; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
  if (months < 0) { years -= 1; months += 12; }
  return `${years} years · ${months} months · ${days} days`;
}

export default App;





