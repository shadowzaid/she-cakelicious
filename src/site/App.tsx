import { Suspense, lazy, useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Flower2, Instagram, Menu, MessageCircle, Minus, Plus, Sparkles, X } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

const CakeScene = lazy(() => import('./Scene').then((module) => ({ default: module.CakeScene })))

gsap.registerPlugin(ScrollTrigger)

const categories = [
  { title: 'Birthday cakes', sub: 'For the candles, the wishes, the whole room singing.', shape: 'round' },
  { title: 'Wedding cakes', sub: 'A little work of art for your once-in-a-lifetime day.', shape: 'tiered' },
  { title: 'Bento cakes', sub: 'Small in size, made for the big little moments.', shape: 'bento' },
  { title: 'Chocolate cakes', sub: 'Deep cocoa, velvet ganache, the good kind of indulgence.', shape: 'chocolate' },
  { title: 'Luxury bouquets', sub: 'A beautiful gesture, wrapped with a little extra love.', shape: 'bouquet' },
  { title: 'Gift hampers', sub: 'Thoughtfully gathered treats for someone worth celebrating.', shape: 'hamper' },
]

const images = [
  'photo-1578985545062-69928b1d9587', 'photo-1519225421980-715cb0215aed', 'photo-1576618148400-f54bed99fcfd',
  'photo-1606313564200-e75d5e30476c', 'photo-1563241527-3004b7be0ffd', 'photo-1549465220-1a8b9238cd48',
]
const imageUrl = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`

function Header({ onOrder }: { onOrder: () => void }) {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <a href="#top" className="wordmark" aria-label="She Cakelicious home"><span className="brand-flower"><Flower2 size={22} strokeWidth={1.35}/></span><span>SHE <i>CAKELICIOUS</i><small>CAKES · BLOOMS · LITTLE JOYS</small></span></a>
    <nav className={open ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
      <a onClick={() => setOpen(false)} href="#story">Our story</a><a onClick={() => setOpen(false)} href="#collections">Collections</a><a onClick={() => setOpen(false)} href="#gallery">Gallery</a>
      <button className="nav-mobile-order" onClick={() => { setOpen(false); onOrder() }}>Plan your order <ArrowUpRight size={15}/></button>
    </nav>
    <button className="header-cta" onClick={onOrder}>Make it yours <ArrowUpRight size={15}/></button>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X/> : <Menu/>}</button>
  </header>
}

function useSoftScroll() {
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ lerp: .085, wheelMultiplier: .92, touchMultiplier: 1.1 })
    const raf = (time: number) => lenis.raf(time * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(raf); lenis.destroy() }
  }, [reduced])
}

function Story({ onOrder }: { onOrder: () => void }) {
  const story = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!story.current) return
    const ctx = gsap.context(() => {
      const beats = gsap.utils.toArray<HTMLElement>('.story-beat')
      beats.forEach((beat, index) => {
        gsap.fromTo(beat, { autoAlpha: index === 0 ? 1 : 0, y: index === 0 ? 0 : 32, filter: 'blur(12px)' }, {
          autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: .35, ease: 'power2.out',
          scrollTrigger: { trigger: story.current, start: `${index * 21}% top`, end: `${index * 21 + 24}% top`, scrub: true },
        })
        if (index > 0) gsap.to(beats[index - 1], { autoAlpha: 0, y: -24, filter: 'blur(9px)', scrollTrigger: { trigger: story.current, start: `${index * 21 - 4}% top`, end: `${index * 21 + 8}% top`, scrub: true } })
      })
    }, story)
    return () => ctx.revert()
  }, [])
  return <section id="story" className="story-scroll" ref={story}>
    <div className="story-stage">
      <div className="story-wash"/><Suspense fallback={<div className="hero-scene-fallback" aria-hidden="true"/>}><CakeScene storyRef={story} className="hero-canvas" /></Suspense>
      <div className="story-progress"><span>THE MAKING OF A MEMORY</span><span className="progress-line"><i/></span><span>01 — 05</span></div>
      <div className="story-beat hero-copy"><span className="eyebrow"><span className="eyebrow-star">✳</span> MADE BY HAND IN BENGALURU</span><h1>Crafted with love.<br/><em>Made for memories.</em></h1><p>Every celebration deserves a masterpiece.</p><div className="hero-actions"><button className="button-dark" onClick={onOrder}>Create something lovely <ArrowUpRight size={16}/></button><a href="#collections" className="text-link">Explore our collections <ArrowDown size={14}/></a></div></div>
      <div className="story-beat story-side story-ingredients"><span className="eyebrow">01 — THE ART OF BAKING</span><h2>Good things<br/>take <em>gentle hands.</em></h2><p>From the first whisk to the final petal, every detail is made with intention.</p><span className="hand-note">a little flour, a lot of love</span></div>
      <div className="story-beat story-side story-create"><span className="eyebrow">02 — SOMETHING SPECIAL</span><h2>Made around<br/><em>your moment.</em></h2><p>Choose your colours, your flavours, your little finishing touches. We’ll make it yours.</p><button className="line-button" onClick={onOrder}>Tell us what you’re dreaming of <ArrowRight size={15}/></button></div>
      <div className="story-beat story-side story-finish"><span className="eyebrow">03 — THE FINISHING TOUCH</span><h2>A little more<br/><em>than dessert.</em></h2><p>A centrepiece for the table. A reason to gather close. A memory with the first slice missing.</p></div>
      <a href="#collections" className="scroll-cue"><span>SCROLL TO DISCOVER</span><ArrowDown size={14}/></a>
    </div>
  </section>
}

function Collections({ onChoose }: { onChoose: (name: string) => void }) {
  return <section id="collections" className="collections section-pad">
    <div className="section-head"><div><span className="eyebrow">A LITTLE SOMETHING FOR EVERY OCCASION</span><h2>Find your kind<br/><em>of lovely.</em></h2></div><p>From candle-lit celebrations to just-because surprises, there’s something here for your moment.</p></div>
    <div className="collection-grid">
      {categories.map((category, i) => <motion.article key={category.title} className={`collection-card card-${i + 1}`} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .16 }} transition={{ duration: .65, delay: (i % 3) * .08 }}>
        <div className={`collection-art art-${category.shape}`}><div className="art-photo" style={{ backgroundImage: `url(${imageUrl(images[i], 760)})` }}/><div className="art-tint"/><Suspense fallback={null}><CakeScene categoryIndex={i} className="category-canvas"/></Suspense><span className="art-number">0{i + 1}</span><span className="art-glow"/></div>
        <div className="collection-info"><div><span className="eyebrow">THE COLLECTION</span><h3>{category.title}</h3></div><button className="circle-arrow" onClick={() => onChoose(category.title)} aria-label={`Enquire about ${category.title}`}><ArrowUpRight size={18}/></button></div><p>{category.sub}</p><button className="card-order" onClick={() => onChoose(category.title)}>Explore and enquire <ArrowRight size={14}/></button>
      </motion.article>)}
    </div>
  </section>
}

function CraftNotes() {
  const notes = [['01', 'Handmade, always', 'Mixed, baked and finished by hand, especially for your celebration.'], ['02', 'Thoughtfully yours', 'Tell us the little details. We love making the idea in your head real.'], ['03', 'Made for the moment', 'A birthday, a wedding, a thank-you, or a Tuesday that needs a little sweetness.']]
  return <section className="craft-section section-pad"><div className="craft-art"><img src={imageUrl('photo-1558301211-0d8c8ddee6ec', 1200)} alt="Freshly finished celebration cake in soft natural light" loading="lazy"/><span className="image-caption">A little joy, made by hand <i>♡</i></span><div className="craft-stamp"><span>MADE WITH</span><span>♡</span><span>INTENTION</span></div></div><div className="craft-copy"><span className="eyebrow">THE SHE CAKELICIOUS WAY</span><h2>Sweet things<br/>mean <em>more.</em></h2><p className="craft-intro">The best celebrations are the ones that feel like you. We make each creation with a little care, a lot of imagination and all the details that make it personal.</p><div className="craft-notes">{notes.map(([n, title, text]) => <article key={n}><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
}

function Gallery({ onChoose }: { onChoose: () => void }) {
  return <section id="gallery" className="gallery-section section-pad"><div className="gallery-top"><div><span className="eyebrow">A FEW THINGS WE’VE MADE</span><h2>Love looks<br/><em>like this.</em></h2></div><a href="https://www.instagram.com/she.cakelicious_/" target="_blank" rel="noreferrer" className="instagram-link"><Instagram size={15}/> @she.cakelicious_ <ArrowUpRight size={14}/></a></div>
    <div className="gallery-grid"><button className="gallery-tile gallery-tall" onClick={onChoose}><img src={imageUrl(images[1], 1000)} alt="Elegant celebration cake" loading="lazy"/><span>the day you said yes <ArrowUpRight size={14}/></span></button><button className="gallery-tile gallery-short" onClick={onChoose}><img src={imageUrl(images[4], 720)} alt="Soft pastel bouquet arrangement" loading="lazy"/><span>just because <ArrowUpRight size={14}/></span></button><button className="gallery-tile gallery-medium" onClick={onChoose}><img src={imageUrl(images[0], 800)} alt="Hand-finished celebration cake" loading="lazy"/><span>another candle, another wish <ArrowUpRight size={14}/></span></button><button className="gallery-tile gallery-wide" onClick={onChoose}><img src={imageUrl(images[5], 1000)} alt="Thoughtful gift arrangement" loading="lazy"/><span>wrapped up with love <ArrowUpRight size={14}/></span></button></div>
    <a href="https://www.instagram.com/she.cakelicious_/" target="_blank" rel="noreferrer" className="gallery-follow"><span><Instagram size={16}/> Find a little more loveliness on Instagram</span><span>@she.cakelicious_ <ArrowUpRight size={14}/></span></a>
  </section>
}

function Testimonials() {
  return <section className="kind-words section-pad"><span className="eyebrow">A NOTE FOR YOUR NEXT CELEBRATION</span><div className="kind-inner"><span className="quote-mark">“</span><div><h2>We believe every lovely thing begins with <em>a little care.</em></h2><p>Thoughtfully made in JC Nagar, Bengaluru · By appointment and enquiry</p></div><span className="petal-doodle">✳</span></div><div className="kind-foot"><span>NO TWO CELEBRATIONS ARE QUITE THE SAME.</span><span>THAT’S THE LOVELY PART. <i>♡</i></span></div></section>
}

function CustomOrder({ initialCategory, onClear }: { initialCategory: string; onClear: () => void }) {
  const [notice, setNotice] = useState('')
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const fields = [['Name', data.get('name')], ['Phone', data.get('phone')], ['Creation', data.get('type')], ['Flavour', data.get('flavour')], ['Size', data.get('size')], ['Date', data.get('date')], ['Budget range', data.get('budget')], ['Details', data.get('details')]] as const
    const reference = (form.elements.namedItem('reference') as HTMLInputElement).files?.[0]?.name
    const message = `Hello She Cakelicious! I'd love to enquire about a custom creation.\n\n${fields.map(([label, value]) => `${label}: ${value || 'Not specified'}`).join('\n')}${reference ? `\nReference image: ${reference} (I will attach it here)` : ''}`
    const phone = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '')
    if (!phone) { setNotice('Your enquiry is ready, but the business WhatsApp number hasn’t been configured yet. Please use the Instagram link below to get in touch.'); return }
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setNotice('Your enquiry is ready in WhatsApp. Add your reference image there, then send it when you’re ready.')
  }
  useEffect(() => {
    const select = document.querySelector<HTMLSelectElement>('#custom-form select[name="type"]')
    if (select && initialCategory) select.value = initialCategory
  }, [initialCategory])
  return <section id="custom" className="custom-section section-pad"><div className="custom-left"><span className="eyebrow">YOUR IDEA, MADE LOVELY</span><h2>Tell us what<br/>you’re <em>dreaming of.</em></h2><p>Every great creation starts with a little conversation. Share the details you know and we’ll take it from there.</p><div className="custom-detail"><span>FIND US</span><p>JC Nagar, Ankapappa Block<br/>Bengaluru, Karnataka, India</p></div><div className="custom-detail"><span>SAY HELLO</span><a href="https://www.instagram.com/she.cakelicious_/" target="_blank" rel="noreferrer">Instagram @she.cakelicious_ <ArrowUpRight size={13}/></a></div><span className="custom-scribble">a little something, just for you <i>♡</i></span></div>
    <form id="custom-form" className="custom-form" onSubmit={submit}><div className="form-top"><span>LET’S MAKE SOMETHING</span><Sparkles size={17}/></div><div className="form-row"><label>Your name<input name="name" placeholder="What should we call you?" required autoComplete="name"/></label><label>Phone number<input name="phone" placeholder="So we can say hello" required type="tel" autoComplete="tel"/></label></div><div className="form-row"><label>What are we making?<select name="type" defaultValue={initialCategory || ''} required><option value="" disabled>Choose a creation</option>{categories.map(c => <option key={c.title}>{c.title}</option>)}<option>Custom celebration cake</option></select></label><label>Flavour, if you know<select name="flavour" defaultValue=""><option value="">Surprise me / let’s discuss</option><option>Chocolate</option><option>Vanilla</option><option>Red velvet</option><option>Something else</option></select></label></div><div className="form-row"><label>Size or servings<input name="size" placeholder="e.g. 1 kg / 12 servings"/></label><label>Celebration date<input name="date" type="date"/></label></div><div className="form-row"><label>Budget range<input name="budget" placeholder="Optional — helps us guide you"/></label><label>Add a reference<input name="reference" type="file" accept="image/*" className="file-input"/></label></div><label>Tell us a little more<textarea name="details" placeholder="Colours, theme, message on the cake — anything you’ve pictured…" rows={3}/></label><button className="button-dark submit-button" type="submit">Prepare my WhatsApp enquiry <MessageCircle size={16}/></button>{notice && <p className="form-notice" role="status">{notice}</p>}<p className="form-small">We’ll open your enquiry in WhatsApp so you can review it before sending. Attach any reference photos there.</p><button type="button" className="reset-form" onClick={(e) => { e.currentTarget.form?.reset(); onClear(); setNotice('') }} aria-label="Clear form"><Minus size={12}/> clear</button></form></section>
}

function Footer({ onAdmin }: { onAdmin: () => void }) {
  return <footer className="site-footer"><div className="footer-main"><a href="#top" className="footer-brand">SHE <i>CAKELICIOUS</i><span>MADE WITH A LITTLE MORE LOVE</span></a><p>Handcrafted sweet things<br/>for all your lovely moments.</p><a href="https://www.instagram.com/she.cakelicious_/" target="_blank" rel="noreferrer" className="footer-insta"><Instagram size={16}/> @she.cakelicious_ <ArrowUpRight size={14}/></a><a href="#custom" className="footer-order">Let’s plan a little something <ArrowUpRight size={15}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SHE CAKELICIOUS · BENGALURU, INDIA</span><span>MADE BY HAND, ALWAYS <i>♡</i></span><button onClick={onAdmin}>Admin</button></div></footer>
}

function AdminGate({ onClose }: { onClose: () => void }) {
  return <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}><section className="admin-gate" role="dialog" aria-modal="true" aria-labelledby="admin-heading"><button className="modal-close" onClick={onClose} aria-label="Close"><X/></button><span className="eyebrow">STAFF ACCESS</span><h2 id="admin-heading">Admin setup<br/><em>isn’t connected yet.</em></h2><p>This fresh workspace doesn’t include the original admin backend. To securely manage products and enquiries, connect a server-side authentication and database service before enabling staff sign-in.</p><button className="button-dark" onClick={onClose}>Back to the shop <ArrowRight size={15}/></button></section></div>
}

export default function App() {
  useSoftScroll()
  const [orderCategory, setOrderCategory] = useState('')
  const [showAdmin, setShowAdmin] = useState(false)
  const goOrder = useCallback((category = '') => {
    setOrderCategory(category)
    document.getElementById('custom')?.scrollIntoView({ behavior: 'smooth' })
  }, [])
  return <div id="top" className="app-shell">
    <div className="announcement"><span>HANDMADE WITH LOVE IN BENGALURU</span><span>FOR THE LITTLE MOMENTS & THE BIG ONES <i>♡</i></span></div>
    <Header onOrder={() => goOrder()}/>
    <main>
      <Story onOrder={() => goOrder()}/>
      <div className="marquee"><div>{Array.from({ length: 4 }, (_, i) => <span key={i}>MADE FOR YOUR MOMENT <i>✳</i> A LITTLE EXTRA LOVELY <i>♡</i> HANDCRAFTED IN BENGALURU <i>✳</i></span>)}</div></div>
      <Collections onChoose={goOrder}/><CraftNotes/><Gallery onChoose={() => goOrder()}/><Testimonials/>
      <CustomOrder initialCategory={orderCategory} onClear={() => setOrderCategory('')}/>
    </main>
    <Footer onAdmin={() => setShowAdmin(true)}/>
    <a className="floating-whatsapp" href="#custom" onClick={(e) => { e.preventDefault(); goOrder() }} aria-label="Start a WhatsApp cake enquiry"><MessageCircle size={19}/><span>LET’S CHAT</span><Plus size={13}/></a>
    {showAdmin && <AdminGate onClose={() => setShowAdmin(false)}/>}
  </div>
}
