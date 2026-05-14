'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Flame, 
  Package, 
  Truck, 
  Instagram, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCheck, 
  Loader2, 
  ArrowRight, 
  ImageOff,
  Calendar,
  Utensils,
  Menu,
  X
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: bold
// Depth Treatment: glassmorphic
// Divider Style: D-QUOTE
// Typography Personality: editorial

const brand = {
  name: "Justwings_ng",
  tagline: "The Gold Standard of Abuja Finger Foods",
  description: "Premium flame-grilled wings, burgers, and gourmet small chops crafted for those who crave street-luxe flavors.",
  industry: "food/beverage",
  region: "nigeria"
};

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1615766470816-820b6986dfdc?auto=format&fit=crop&q=80&w=1080",
  products: [
    "https://images.unsplash.com/photo-1736952332338-44dc07283462?auto=format&fit=crop&q=80&w=1080",
    "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&q=80&w=1080",
    "https://images.unsplash.com/photo-1619096252214-ef06c45683e3?auto=format&fit=crop&q=80&w=1080",
    "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&q=80&w=1080"
  ]
};

const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

function SafeImage({ src, alt, fill, width, height, className, priority, fallbackClassName }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean; fallbackClassName?: string;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-primary/60 border border-white/10 ${fallbackClassName ?? className ?? ''}`}>
        <ImageOff size={28} className="text-white/20" />
      </div>
    );
  }
  return (
    <Image src={src} alt={alt} fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} priority={priority}
      onError={() => setError(true)} />
  );
}

export default function JustwingsSite() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const { ref: heroRef, isVisible: heroVisible } = useScrollReveal();
  const { ref: featRef, isVisible: featVisible } = useScrollReveal();
  const { ref: gallRef, isVisible: gallVisible } = useScrollReveal();
  const { ref: prodRef, isVisible: prodVisible } = useScrollReveal();
  const { ref: aboutRef, isVisible: aboutVisible } = useScrollReveal();
  const { ref: testRef, isVisible: testVisible } = useScrollReveal();
  const { ref: contactRef, isVisible: contactVisible } = useScrollReveal();

  return (
    <main className="relative">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-primary/95 backdrop-blur-xl py-4 shadow-2xl border-b border-white/5' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-accent flex items-center justify-center rounded-lg rotate-3 group-hover:rotate-0 transition-transform">
              <span className="text-primary font-black text-xl font-heading">J</span>
            </div>
            <span className="font-heading text-2xl font-black tracking-tighter text-white">JUSTWINGS</span>
          </a>

          <div className="hidden md:flex items-center gap-10">
            {['Home', 'Menu', 'Gallery', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-white/70 hover:text-accent font-medium text-sm tracking-widest uppercase transition-colors">
                {item}
              </a>
            ))}
            <a href="#products" className="bg-accent text-primary px-6 py-2.5 rounded-full font-black text-sm hover:brightness-110 transition-all scale-100 hover:scale-105">
              Order Now
            </a>
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileMenu(true)}>
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-[60] transition-transform duration-500 ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="absolute inset-0 bg-primary/60 backdrop-blur-md" onClick={() => setMobileMenu(false)} />
        <div className="absolute right-0 top-0 h-full w-[80%] max-w-sm bg-primary border-l border-white/10 p-10 flex flex-col">
          <button className="self-end text-white mb-10" onClick={() => setMobileMenu(false)}>
            <X size={32} />
          </button>
          <div className="flex flex-col gap-8">
            {['Home', 'Menu', 'Gallery', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenu(false)} className="text-4xl font-heading font-black text-white hover:text-accent">
                {item}
              </a>
            ))}
          </div>
          <div className="mt-auto border-t border-white/10 pt-8">
            <p className="text-white/40 text-sm mb-4">Follow Abuja's Finest</p>
            <a href="https://instagram.com/justwings_ng" target="_blank" className="text-accent flex items-center gap-2">
              <Instagram size={20} /> @justwings_ng
            </a>
          </div>
        </div>
      </div>

      {/* Hero Section (HR-A) */}
      <section id="home" ref={heroRef} className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-primary via-primary to-accent/20 px-6 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[32rem] h-[32rem] bg-accent/10 rounded-full blur-[120px] pointer-events-none animate-float" />
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-accent/5 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10 max-w-4xl max-h-[60vh] rounded-[4rem] overflow-hidden rotate-3">
          <SafeImage src={IMAGES.hero} alt="Gourmet wings" fill className="object-cover" priority />
        </div>

        <div className={`relative z-10 text-center max-w-5xl transition-all duration-1000 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <h1 className="font-heading text-6xl md:text-9xl font-black text-white leading-[0.85] tracking-tighter">
            Mouth-Watering <br/>
            <span className="text-accent italic">Finger Foods</span>
          </h1>
          <p className="text-white/60 mt-8 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed font-light">
            {brand.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <a href="#products" className="bg-accent text-primary px-12 py-5 font-black text-lg hover:brightness-110 hover:scale-105 transition-all duration-300 rounded-full shadow-2xl">
              Order the Heat
            </a>
            <a href="#about" className="border border-white/20 text-white px-12 py-5 font-bold text-lg hover:bg-white/10 transition-all duration-300 rounded-full backdrop-blur-sm">
              Our Craft
            </a>
          </div>
        </div>
      </section>

      {/* Divider 1 - Quote */}
      <div className="py-24 px-8 text-center bg-accent/8 border-y border-accent/15 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--accent)/5,transparent_70%)]" />
        <p className="relative font-heading text-3xl md:text-6xl font-black text-white max-w-4xl mx-auto leading-tight italic">
          &ldquo;{brand.tagline}&rdquo;
        </p>
        <p className="relative text-accent mt-6 text-sm tracking-[0.5em] uppercase font-bold">{brand.name} — ABUJA</p>
      </div>

      {/* Features Section (F-STICKY) */}
      <section id="features" ref={featRef} className="py-28 bg-primary px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-accent font-bold tracking-[0.3em] uppercase text-xs mb-4">The Standard</p>
          <h2 className="font-heading text-5xl md:text-7xl font-black text-white mb-20 leading-none">Why We Rule <br/>The Streets.</h2>
          <div className="space-y-6">
            {[
              { title: "Flame Grilled", desc: "Authentic smoky flavor achieved through traditional open-fire techniques.", icon: <Flame size={24}/> },
              { title: "Luxe Packaging", desc: "Experience gourmet dining even in the comfort of your home. Elegant, heat-retaining boxed excellence.", icon: <Package size={24}/> },
              { title: "Rapid Delivery", desc: "Fresh, hot, and delicious finger foods delivered across Abuja's soul.", icon: <Truck size={24}/> }
            ].map((f, idx) => (
              <div key={idx} className="sticky group" style={{ top: `${100 + idx * 30}px` }}>
                <div className={`bg-secondary p-10 rounded-[2rem] border border-black/5 shadow-2xl flex flex-col md:flex-row items-start gap-8 transition-all duration-700 ${featVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`} style={{ transitionDelay: `${idx * 150}ms` }}>
                  <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <span className="text-accent">{f.icon}</span>
                  </div>
                  <div className="flex-1 text-primary">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-heading text-3xl font-black">{f.title}</h3>
                      <span className="text-primary/20 font-black text-4xl">0{idx + 1}</span>
                    </div>
                    <p className="text-primary/70 text-lg leading-relaxed max-w-xl">{f.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" ref={gallRef} className="py-28 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <h2 className="font-heading text-6xl md:text-8xl font-black text-primary mb-4 leading-none uppercase italic">The Feast</h2>
            <div className="w-24 h-1 bg-accent mx-auto" />
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {[...IMAGES.products, IMAGES.hero, IMAGES.products[0], IMAGES.products[1]].map((src, i) => (
              <div key={i} className={`break-inside-avoid group relative rounded-3xl overflow-hidden shadow-xl transition-all duration-700 ${gallVisible ? 'scale-100 opacity-100 blur-0' : 'scale-95 opacity-0 blur-md'}`} style={{ transitionDelay: `${i * 100}ms` }}>
                <SafeImage src={src} alt={`Gallery item ${i}`} className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section (P-ASYMMETRIC) */}
      <section id="products" ref={prodRef} className="py-28 px-6 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <p className="text-accent font-bold tracking-widest uppercase text-xs mb-2">Curated Menu</p>
              <h2 className="font-heading text-6xl md:text-8xl font-black text-white max-w-xl leading-[0.85]">The Wings <br/> & More.</h2>
            </div>
            <p className="text-white/40 max-w-xs text-lg font-light leading-relaxed">
              Carefully curated flavors that define Abuja's street-luxe dining scene.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Featured Product */}
            <div className={`md:col-span-7 group relative rounded-3xl overflow-hidden min-h-[500px] transition-all duration-1000 ${prodVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
              <SafeImage src={IMAGES.products[0]} alt="Signature Wings" fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
              <div className="absolute bottom-0 p-10 w-full">
                <span className="bg-accent text-primary px-4 py-1 rounded-full text-xs font-black uppercase mb-4 inline-block">Best Seller</span>
                <h3 className="font-heading text-5xl font-black text-white mb-2 italic">Signature Flame Wings</h3>
                <p className="text-white/70 text-lg max-w-sm mb-6">Dozen jumbo wings tossed in our secret spiced honey glaze. Flame-kissed to perfection.</p>
                <div className="flex items-center justify-between">
                  <span className="text-white font-black text-4xl">₦8,500</span>
                  <a href="#contact" className="bg-white text-primary px-8 py-4 rounded-full font-black hover:bg-accent transition-colors">Select Box</a>
                </div>
              </div>
            </div>

            {/* Product List Side */}
            <div className="md:col-span-5 grid grid-rows-2 gap-6">
              {[
                { name: "Abuja Street Burger", price: "₦12,000", img: IMAGES.products[1], desc: "Double wagyu-style beef patty." },
                { name: "Street-Luxe Small Chops", price: "₦5,500", img: IMAGES.products[2], desc: "An elevated Nigerian classic." }
              ].map((p, i) => (
                <div key={i} className={`group relative rounded-3xl overflow-hidden transition-all duration-1000 delay-300 ${prodVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
                  <SafeImage src={p.img} alt={p.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-all duration-500" />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <h3 className="font-heading text-3xl font-black text-white leading-tight">{p.name}</h3>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-accent font-black text-2xl">{p.price}</span>
                      <a href="#contact" className="text-white/60 hover:text-white transition-colors text-sm font-bold flex items-center gap-2">
                        Order <ArrowRight size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" ref={aboutRef} className="py-28 px-6 bg-secondary overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className={`aspect-square relative rounded-[4rem] overflow-hidden shadow-2xl transition-all duration-1000 ${aboutVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
              <SafeImage src={IMAGES.products[3]} alt="Wings Box" fill className="object-cover" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent rounded-full -z-10 mix-blend-multiply opacity-20 blur-3xl" />
          </div>
          <div className={`transition-all duration-1000 delay-300 ${aboutVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <p className="text-accent font-bold tracking-[0.4em] uppercase text-xs mb-4">The Story</p>
            <h2 className="font-heading text-6xl md:text-7xl font-black text-primary leading-none mb-8 italic">Crafting <br/>The Crunch.</h2>
            <p className="text-primary/70 text-xl leading-relaxed mb-12">
              Founded in 2017, Justwings_ng began with a simple mission: to elevate Abuja&apos;s street food scene. We don&apos;t just cook; we curate a sensory experience of smoke, spice, and soul. Every wing is a masterpiece of flame and flavor.
            </p>
            
            <div className="grid grid-cols-3 gap-8">
              {[
                { n: "2017", l: "Est. Year", i: <Calendar size={20}/> },
                { n: "8k+", l: "Social Fans", i: <Instagram size={20}/> },
                { n: "50k+", l: "Wings Served", i: <Utensils size={20}/> }
              ].map((s, i) => (
                <div key={i} className={`transition-all duration-1000 ${aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: `${800 + i * 200}ms` }}>
                  <div className="text-accent mb-2">{s.i}</div>
                  <p className="font-heading text-3xl font-black text-primary">{s.n}</p>
                  <p className="text-primary/40 text-xs uppercase tracking-widest font-bold mt-1">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials (T-SLIDER) */}
      <section id="testimonials" ref={testRef} className="py-28 bg-primary overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-16">
          <h2 className="font-heading text-5xl md:text-8xl font-black text-white leading-none uppercase">The <br/><span className="text-accent italic">Vibe Check</span></h2>
        </div>
        <div className="w-full overflow-hidden">
          <div className="flex w-[200%] gap-8 animate-slide-left hover:[animation-play-state:paused]">
            {[
              { name: "Chidi Okoro", text: "The wings are literally the best I've had in Nigeria. The glaze is addictive. Every single bite is purely gourmet.", role: "Food Blogger" },
              { name: "Amina Bello", text: "The packaging alone tells you this is luxury. Tastes even better than it looks. Abuja finest, definitely.", role: "Regular Customer" },
              { name: "Tunde Adeyemi", text: "That burger is a game changer. Abuja's finest finger foods, no contest. The heat is just right.", role: "Wuse II Resident" },
              { name: "Sarah J.", text: "Flame-grilled to perfection. You can taste the authenticity. 10/10 would recommend to anyone visiting Abuja.", role: "Visitor" }
            ].concat([
              { name: "Chidi Okoro", text: "The wings are literally the best I've had in Nigeria. The glaze is addictive. Every single bite is purely gourmet.", role: "Food Blogger" },
              { name: "Amina Bello", text: "The packaging alone tells you this is luxury. Tastes even better than it looks. Abuja finest, definitely.", role: "Regular Customer" },
              { name: "Tunde Adeyemi", text: "That burger is a game changer. Abuja's finest finger foods, no contest. The heat is just right.", role: "Wuse II Resident" },
              { name: "Sarah J.", text: "Flame-grilled to perfection. You can taste the authenticity. 10/10 would recommend to anyone visiting Abuja.", role: "Visitor" }
            ]).map((t, i) => (
              <div key={i} className="w-80 md:w-[450px] shrink-0 bg-white/5 border border-white/10 rounded-[2.5rem] p-10 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1.5 mb-8">
                    {[1, 2, 3, 4, 5].map(n => <div key={n} className="w-2.5 h-2.5 rounded-full bg-accent" />)}
                  </div>
                  <p className="text-white/80 text-xl leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                </div>
                <div className="flex items-center gap-4 border-t border-white/10 pt-8 mt-10">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-primary font-black text-lg">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-white">{t.name}</p>
                    <p className="text-white/40 text-xs uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section (C3) */}
      <section id="contact" ref={contactRef} className="py-28 px-6 bg-secondary">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-accent font-bold tracking-[0.4em] uppercase text-xs mb-4">Get the Heat</p>
          <h2 className={`font-heading text-6xl md:text-8xl font-black text-primary mb-6 italic transition-all duration-1000 ${contactVisible ? 'opacity-100 skew-y-0 translate-y-0' : 'opacity-0 skew-y-2 translate-y-8'}`}>
            Satisfy Your <br/>Cravings.
          </h2>
          <p className="text-primary/50 mb-16 text-xl font-light">
            Abuja&apos;s most-wanted wings are just a message away. Sharp delivery, nationwide standards.
          </p>
          
          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary pt-24 pb-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="md:col-span-2">
              <a href="#hero" className="flex items-center gap-2 mb-8">
                <div className="w-12 h-12 bg-accent flex items-center justify-center rounded-xl">
                  <span className="text-primary font-black text-2xl font-heading">J</span>
                </div>
                <span className="font-heading text-3xl font-black tracking-tighter text-white">JUSTWINGS</span>
              </a>
              <p className="text-white/40 max-w-sm text-lg leading-relaxed mb-8">
                {brand.description}
              </p>
              <div className="flex gap-4">
                <a href="https://instagram.com/justwings_ng" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-primary transition-all">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-heading text-xl font-bold text-white mb-8">Explore</h4>
              <ul className="space-y-4">
                {['Home', 'Menu', 'Gallery', 'About'].map(l => (
                  <li key={l}><a href={`#${l.toLowerCase()}`} className="text-white/50 hover:text-accent transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-xl font-bold text-white mb-8">Visit Us</h4>
              <ul className="space-y-4">
                <li className="flex gap-3 text-white/50">
                  <MapPin size={18} className="shrink-0 text-accent" />
                  <span>Abuja, Nigeria</span>
                </li>
                <li className="flex gap-3 text-white/50">
                  <Mail size={18} className="shrink-0 text-accent" />
                  <span>justwingsng@food.com</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/20 text-sm font-medium uppercase tracking-[0.2em]">
              © {new Date().getFullYear()} Justwings_ng. Abuja&apos;s finest, sorted.
            </p>
            <div className="flex gap-8">
              <span className="text-white/20 text-xs font-bold uppercase tracking-widest">Privacy Policy</span>
              <span className="text-white/20 text-xs font-bold uppercase tracking-widest">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center animate-scaleIn bg-primary rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-50" />
        <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center mb-6 border border-white/20 relative z-10">
          <CheckCheck size={32} className="text-primary" />
        </div>
        <h3 className="font-heading text-4xl font-black text-white mb-3 relative z-10 italic">Order Logged!</h3>
        <p className="text-white/60 max-w-sm text-lg relative z-10 font-light leading-relaxed">
          The heat is coming. Our team in Abuja will reach out to confirm your selection shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-primary p-8 sm:p-12 rounded-[2.5rem] border border-black/5 shadow-[0_50px_100px_rgba(0,0,0,0.2)] text-left relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 blur-[80px] rounded-full pointer-events-none" />
      <div className="relative z-10">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          {(['name', 'email'] as const).map(field => (
            <input
              key={field}
              type={field === 'email' ? 'email' : 'text'}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]}
              onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
              required
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-white/30 text-sm outline-none transition-all focus:bg-white/10 focus:border-accent"
            />
          ))}
        </div>
        <input
          type="text"
          placeholder="Phone Number (Abuja Line Preferred)"
          value={form.phone}
          onChange={e => setForm(prev => ({ ...prev, phone: e.target.value }))}
          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-white/30 text-sm outline-none mb-4 transition-all focus:bg-white/10 focus:border-accent"
        />
        <textarea
          rows={4}
          placeholder="What are you craving? (Signature Wings, Burger, etc.)"
          value={form.message}
          onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
          required
          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-white/30 text-sm outline-none resize-none mb-6 transition-all focus:bg-white/10 focus:border-accent"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-accent text-primary py-5 rounded-2xl font-black text-lg hover:brightness-110 transition-all flex justify-center items-center gap-3 disabled:opacity-60"
        >
          {loading ? (
            <Loader2 className="animate-spin" size={24} />
          ) : (
            <>Fire It Up <ArrowRight size={20} /></>
          )}
        </button>
      </div>
    </form>
  );
}