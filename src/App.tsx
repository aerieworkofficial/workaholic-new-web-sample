/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring, useTransform, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  Star, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Menu as MenuIcon, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Instagram, 
  Facebook, 
  Twitter 
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

// --- Constants ---

const WHATSAPP_URL = "https://wa.me/923000000000";

const MENU_ITEMS = [
  {
    id: 1,
    category: "Fries",
    name: "Chilli Chicken Fries",
    price: "890",
    description: "Crispy fries tossed in bold chilli chicken sauce — our most ordered item",
    tag: "🔥 Spicy",
    emoji: "🍟",
    isSpicy: true,
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    category: "Fries",
    name: "Mongolian Beef Fries",
    price: "1,190",
    description: "Tender beef in sweet Mongolian sauce over golden crispy fries",
    tag: "⭐ Signature",
    emoji: "🍖",
    image: "https://images.unsplash.com/photo-1512485600893-b08ec1d59f1c?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    category: "Fries",
    name: "Dynamite Fries",
    price: "990",
    description: "Loaded fries with our secret dynamite sauce that hits different",
    tag: "💥 Fan Fave",
    emoji: "🧨",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 4,
    category: "Fries",
    name: "Kung Pao Fries",
    price: "890",
    description: "Classic Kung Pao flavours on crispy wok-tossed fries",
    tag: "🌶 Bold",
    emoji: "🔥",
    image: "https://images.unsplash.com/photo-1525755596908-412f86290875?q=80&w=2071&auto=format&fit=crop"
  },
  {
    id: 5,
    category: "Noodles",
    name: "Beef Chilli Noodles",
    price: "1,190",
    description: "Hand-tossed noodles in fiery beef chilli sauce",
    tag: "🔥 Spicy",
    emoji: "🍜",
    isSpicy: true,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1984&auto=format&fit=crop"
  },
  {
    id: 6,
    category: "Noodles",
    name: "Chicken Lo Mein",
    price: "950",
    description: "Silky noodles with tender chicken in savoury sauce",
    tag: "Popular",
    emoji: "🥡",
    image: "https://images.unsplash.com/photo-1617093256157-96a1f9a26317?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 7,
    category: "Wings",
    name: "Dynamite Wings",
    price: "990",
    description: "Crispy wings coated in our signature dynamite sauce",
    tag: "💥 Must Try",
    emoji: "🍗",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 8,
    category: "Wings",
    name: "Honey Sesame Wings",
    price: "1,050",
    description: "Sweet honey glaze with toasted sesame — perfectly balanced",
    tag: "🍯 Sweet Heat",
    emoji: "🐝",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 9,
    category: "Dumplings",
    name: "Honey Sesame Dumplings",
    price: "890",
    description: "Pan-fried dumplings with honey sesame dipping sauce",
    tag: "⭐ Signature",
    emoji: "🥟",
    image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 10,
    category: "Dumplings",
    name: "Chilli Oil Dumplings",
    price: "850",
    description: "Steamed dumplings drizzled in bold chilli oil",
    tag: "🔥 Spicy",
    emoji: "🌶",
    isSpicy: true,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=2070&auto=format&fit=crop"
  }
];

const REVIEWS = [
  {
    name: "Ahmed K.",
    text: "Islamabad mein aisa kuch nahi tha pehle. The chilli chicken fries are INSANE. 10/10 must visit.",
    stars: 5,
    platform: "Google Review"
  },
  {
    name: "Sara M.",
    text: "Concept is so unique. 14 flavours and every single one hits different. Mongolian beef fries are my favourite.",
    stars: 5,
    platform: "Google Review"
  },
  {
    name: "Bilal R.",
    text: "Brought my whole family. Everyone loved it. The dynamite wings are absolutely crazy good. Will be back.",
    stars: 5,
    platform: "Google Review"
  }
];

const GALLERY_ITEMS = [
  { emoji: "🍟", name: "Chilli Chicken Fries", bg: "from-red-900/40 to-black" },
  { emoji: "🥡", name: "Mongolian Beef", bg: "from-amber-900/40 to-black" },
  { emoji: "🍜", name: "Spicy Noodles", bg: "from-orange-900/40 to-black" },
  { emoji: "🥢", name: "Halal Asian Fusion", bg: "from-purple-900/40 to-black" },
  { emoji: "🔥", name: "Wok Tossed Fresh", bg: "from-red-900/40 to-black" },
  { emoji: "🐼", name: "Wokaholic Vibe", bg: "from-yellow-900/40 to-black" },
];

// --- Components ---

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [follower, setFollower] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  useEffect(() => {
    const followCursor = () => {
      setFollower(prev => ({
        x: prev.x + (position.x - prev.x) * 0.1,
        y: prev.y + (position.y - prev.y) * 0.1,
      }));
      requestAnimationFrame(followCursor);
    };
    const id = requestAnimationFrame(followCursor);
    return () => cancelAnimationFrame(id);
  }, [position]);

  return (
    <>
      <div 
        className="custom-cursor hidden md:block" 
        style={{ left: `${position.x}px`, top: `${position.y}px`, transform: 'translate(-50%, -50%)' }} 
      />
      <div 
        className="custom-cursor-follower hidden md:block" 
        style={{ left: `${follower.x}px`, top: `${follower.y}px`, transform: 'translate(-50%, -50%)' }} 
      />
    </>
  );
};

const TiltCard = ({ children, isSpicy = false }: { children: React.ReactNode, isSpicy?: boolean }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 10;
    const rotateY = ((centerX - x) / centerX) * 10;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => setRotate({ x: 0, y: 0 });

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: rotate.x, rotateY: rotate.y }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`perspective-1000 h-full group ${isSpicy ? 'hover:shadow-[0_0_30px_rgba(230,57,70,0.3)]' : 'hover:shadow-[0_0_30px_rgba(244,166,29,0.2)]'} transition-shadow duration-500`}
    >
      {children}
    </motion.div>
  );
};

const LoadingPage = () => {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div 
          id="loader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.span 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-6xl mb-4"
          >
            🐼
          </motion.span>
          <h1 className="text-4xl text-brand-gold tracking-widest">WOKAHOLIC</h1>
          <div className="loading-bar">
            <div className="loading-progress" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

const SectionReveal = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [isScrolled, setIsScrolled] = useState(false);
  
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Parallax for Hero
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const rotatePanda = useTransform(scrollY, [0, 1000], [0, 45]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredMenu = activeFilter === "All" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeFilter);

  return (
    <div className="relative selection:bg-brand-gold selection:text-black">
      <LoadingPage />
      <CustomCursor />
      
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-brand-gold z-[101] origin-left" 
        style={{ scaleX }}
      />

      {/* 1. NAVIGATION */}
      <nav 
        className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
          isScrolled ? 'bg-brand-bg/90 backdrop-blur-md py-4 border-b border-glass shadow-2xl shadow-black/50' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <a href="#" className="flex items-center gap-2 group">
            <span className="text-3xl group-hover:scale-110 transition-transform">🐼</span>
            <span className="text-3xl font-display text-brand-gold tracking-widest text-glow-gold">WOKAHOLIC</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {['Menu', 'Story', 'Gallery', 'Find Us'].map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                className="text-xs font-bold tracking-[0.2em] uppercase text-text-muted hover:text-brand-gold transition-colors"
              >
                {link}
              </a>
            ))}
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-red px-7 py-2.5 rounded-full font-display text-lg tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg shadow-brand-red/30"
            >
              ORDER NOW
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-brand-gold" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed inset-0 bg-brand-bg z-[99] flex flex-col items-center justify-center gap-8"
            >
              {['Menu', 'Story', 'Gallery', 'Find Us'].map((link) => (
                <a 
                  key={link} 
                  href={`#${link.toLowerCase().replace(' ', '-')}`}
                  className="text-4xl font-display text-brand-gold"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.toUpperCase()}
                </a>
              ))}
              <a 
                href={WHATSAPP_URL}
                className="bg-brand-red px-10 py-4 rounded-full text-lg font-bold tracking-widest"
              >
                ORDER ON WHATSAPP
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 2. HERO SECTION */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-brand-bg">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/30 via-transparent to-transparent opacity-60" />
          <motion.div style={{ y: y1 }} className="grain" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-8 z-10 relative">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: y2 }}
            className="md:col-span-7 flex flex-col justify-center bg-gradient-to-br from-brand-primary/20 to-transparent p-10 lg:p-16 rounded-[2.5rem] border-glass relative overflow-hidden"
          >
            <div className="absolute -right-10 top-0 text-[180px] opacity-10 pointer-events-none select-none">🐼</div>
            <h2 className="text-brand-gold text-xs lg:text-sm font-bold tracking-[0.5em] mb-6 uppercase">
              Islamabad's First Chinese Fries Experience
            </h2>
            <h1 className="text-6xl md:text-8xl lg:text-9xl mb-6 leading-[0.9]">
              ISLAMABAD'S MOST <br />
              <span className="italic text-brand-gold text-glow-gold">ADDICTIVE</span> <br />
              CHINESE FRIES
            </h1>
            <p className="text-xl text-text-muted max-w-lg mb-4 font-light leading-relaxed">
              14 explosive flavours. Wok-tossed fresh. I-8 Markaz, Islamabad.
            </p>
            <p className="text-xl font-display text-brand-gold/80 mb-10 tracking-widest">
              Ek baar khaoge, baar baar aoge 🔥
            </p>
            
            <div className="flex flex-wrap gap-5">
              <a 
                href="#menu" 
                className="bg-brand-gold text-black px-12 py-4 rounded-xl font-display text-2xl tracking-wide hover:scale-105 transition-transform"
              >
                EXPLORE MENU
              </a>
              <a 
                href={WHATSAPP_URL}
                className="border border-brand-gold text-brand-gold px-12 py-4 rounded-xl font-display text-2xl tracking-wide hover:bg-brand-gold/10 transition-all"
              >
                WHATSAPP ORDER →
              </a>
            </div>
          </motion.div>

          <div className="md:col-span-5 flex flex-col gap-6">
            {/* Stats Bento Grid */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'Flavours', val: '14+' },
                { label: 'Reviews', val: '557+' },
                { label: 'Rating', val: '4.7★' },
                { label: 'Markaz', val: 'I-8' }
              ].map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  className="bg-card-bg/80 backdrop-blur-sm p-6 rounded-2xl border-glass text-center group hover:border-brand-gold/40 transition-colors"
                >
                  <div className="text-brand-gold text-3xl font-display mb-1">{stat.val}</div>
                  <div className="text-[9px] text-text-muted uppercase tracking-[0.2em] font-bold">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="flex-1 bg-card-bg/80 backdrop-blur-sm rounded-3xl border-glass p-8 flex items-center justify-center relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-brand-primary/5 group-hover:bg-brand-primary/10 transition-colors" />
              <motion.div
                style={{ rotate: rotatePanda }}
                animate={{ 
                  y: [0, -15, 0],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="text-[200px] select-none filter drop-shadow-[0_0_30px_rgba(244,166,29,0.2)] z-10"
              >
                🐼
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[4px] text-text-muted uppercase font-bold">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold/50 to-transparent" />
        </motion.div>
      </section>

      {/* 3. MARQUEE TICKER */}
      <div className="py-6 bg-card-bg border-y border-glass overflow-hidden relative">
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {[1, 2].map((i) => (
            <div key={i} className="flex items-center gap-16 px-8">
              {[
                "✦ Chilli Chicken Fries",
                "✦ Mongolian Beef",
                "✦ Dynamite Wings",
                "✦ Honey Sesame Dumplings",
                "✦ Beef Chilli Noodles",
                "✦ 14 Explosive Flavours",
                "✦ Fresh Daily",
                "✦ WhatsApp Orders"
              ].map((text) => (
                <span key={text} className="marquee-text">
                  {text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 4. OUR STORY SECTION */}
      <section id="story" className="py-32 relative overflow-hidden">
        <div className="grain" />
        <SectionReveal className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 md:order-1 relative"
          >
            <div className="absolute inset-0 bg-brand-gold/10 rounded-full blur-[100px]" />
            <div className="relative border-glass bg-card-bg p-8 rounded-2xl aspect-square flex items-center justify-center overflow-hidden">
              <div className="grain" />
              <span className="text-[180px] filter drop-shadow-2xl z-10">🐼</span>
              <div className="absolute inset-0 border-2 border-brand-gold/20 rounded-full animate-[spin_20s_linear_infinite]" 
                   style={{ borderStyle: 'dashed' }} 
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <h2 className="text-brand-gold text-sm font-bold tracking-[8px] uppercase mb-6">Our DNA</h2>
            <h3 className="text-5xl md:text-7xl mb-8 leading-tight">MORE THAN <br /> JUST FRIES</h3>
            <p className="text-lg text-text-muted mb-8 leading-relaxed">
              We took Islamabad's love for Chinese food and flipped it — literally. 
              Wok-tossed fries with explosive Asian sauces, 14 flavours you won't find anywhere else in Pakistan. 
              Born in I-8 Markaz. Made for the bold.
            </p>
            <div className="bg-brand-primary/10 border-l-4 border-brand-red p-6 mb-10">
              <p className="text-2xl font-display text-brand-gold italic text-glow-gold">
                "Pakistan ne pehle aisi cheez nahi khayi 🔥"
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {["Fresh Daily", "14 Flavours", "Wok-Tossed", "Halal Certified"].map(tag => (
                <span key={tag} className="px-4 py-2 border-glass bg-white/5 rounded text-xs font-bold text-text-muted uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </SectionReveal>
      </section>

      {/* 5. MENU SECTION */}
      <section id="menu" className="py-32 bg-[#080005] relative overflow-hidden">
        <div className="grain" />
        <SectionReveal className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-brand-gold text-sm font-bold tracking-[8px] uppercase mb-4">Wok's Hot</h2>
              <h3 className="text-7xl md:text-9xl text-glow-gold">THE MENU</h3>
            </motion.div>
            
            <div className="flex flex-wrap gap-4">
              {["All", "Fries", "Noodles", "Wings", "Dumplings"].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-8 py-3 rounded-lg text-xs font-bold tracking-widest transition-all ${
                    activeFilter === cat 
                    ? 'bg-brand-gold text-black shadow-[0_0_20px_rgba(244,166,29,0.3)]' 
                    : 'bg-card-bg border border-white/10 text-text-muted hover:border-brand-gold'
                  }`}
                >
                  {cat.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredMenu.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <TiltCard isSpicy={item.isSpicy}>
                    <div className="bg-card-bg rounded-3xl overflow-hidden h-full flex flex-col group border-glass border-t-2 border-t-brand-gold transition-colors hover:bg-brand-bg">
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                        <span className={`absolute top-4 left-4 ${item.isSpicy ? 'bg-brand-red' : 'bg-brand-primary'} px-3 py-1 rounded text-[10px] font-bold text-white tracking-widest`}>
                          {item.tag.toUpperCase()}
                        </span>
                        <span className="absolute bottom-4 right-4 text-4xl transform group-hover:rotate-12 transition-transform drop-shadow-lg">
                          {item.emoji}
                        </span>
                      </div>

                      <div className="p-8 flex flex-col flex-grow">
                        <div className="flex justify-between items-start mb-4 gap-4">
                          <h4 className="text-2xl font-display group-hover:text-brand-gold transition-colors tracking-widest">{item.name}</h4>
                          <span className="text-2xl font-display text-brand-gold whitespace-nowrap">PKR {item.price}</span>
                        </div>
                        <p className="text-text-muted text-sm font-light mb-8 line-clamp-2">
                          {item.description}
                        </p>
                        <div className="mt-auto">
                          <a 
                            href={WHATSAPP_URL}
                            className="w-full flex justify-center items-center gap-2 py-4 rounded-xl border border-brand-gold/20 font-bold text-xs tracking-widest hover:bg-brand-gold hover:text-black transition-all group/btn shadow-lg"
                          >
                            ORDER NOW
                            <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </SectionReveal>
      </section>

      {/* 6. FLAVOUR COUNTER SECTION */}
      <section className="relative h-64 flex items-center bg-brand-gold overflow-hidden">
        <div className="absolute inset-0 bg-black/10 grain opacity-30" />
        <SectionReveal className="max-w-7xl mx-auto px-6 w-full flex flex-wrap justify-between items-center gap-8 text-black z-10">
          {[
            { n: "14", label: "EXPLOSIVE FLAVOURS" },
            { n: "557+", label: "GOOGLE REVIEWS" },
            { n: "4.7★", label: "AVERAGE RATING" },
            { n: "100%", label: "HALAL CERTIFIED" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
              className="text-center"
            >
              <div className="text-6xl font-display">{stat.n}</div>
              <div className="text-[10px] font-bold tracking-widest opacity-70 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </SectionReveal>
      </section>

      {/* 7. GALLERY SECTION */}
      <section id="gallery" className="py-32 overflow-hidden bg-brand-bg relative">
        <div className="grain" />
        <SectionReveal className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-16 flex flex-col md:flex-row justify-between items-center gap-8">
            <h3 className="text-5xl md:text-7xl">STRAIGHT FROM THE WOK</h3>
            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-brand-gold text-brand-gold transition-all cursor-pointer">
                <ChevronLeft />
              </button>
              <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-brand-gold text-brand-gold transition-all cursor-pointer">
                <ChevronRight />
              </button>
            </div>
          </div>
          
          <motion.div 
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="flex gap-8 overflow-x-auto pb-12 no-scrollbar scroll-smooth"
          >
            {GALLERY_ITEMS.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className={`flex-shrink-0 w-80 aspect-[4/5] bg-gradient-to-br ${item.bg} rounded-3xl p-8 flex flex-col justify-between border-glass group cursor-pointer relative overflow-hidden`}
              >
                <div className="grain" />
                <span className="text-8xl filter drop-shadow-2xl z-10">{item.emoji}</span>
                <div className="z-10 group-hover:translate-y-[-10px] transition-transform duration-500">
                  <span className="text-xs font-bold tracking-[4px] text-brand-gold uppercase block mb-2 opacity-60 font-body">Gallery</span>
                  <h4 className="text-3xl font-display leading-none">{item.name.toUpperCase()}</h4>
                </div>
                <div className="absolute inset-0 bg-brand-gold flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                  <span className="text-black font-bold tracking-widest text-xs">VIEW SHOT</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </SectionReveal>
      </section>

      {/* 8. REVIEWS SECTION */}
      <section id="reviews" className="py-32 bg-brand-bg relative">
        <div className="grain" />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />
        <SectionReveal className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-brand-gold text-sm font-bold tracking-[8px] uppercase mb-4">Fans Say</h2>
            <h3 className="text-6xl md:text-8xl">WHAT ISLAMABAD IS SAYING</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {REVIEWS.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10, rotate: 2 }}
                className="bg-card-bg p-10 rounded-3xl border border-white/5 relative group cursor-default"
              >
                <div className="grain" />
                <div className="absolute top-6 right-8 text-8xl text-brand-gold/5 font-serif select-none group-hover:text-brand-gold/10 transition-colors">“</div>
                <div className="flex gap-1 mb-6 relative z-10">
                  {[...Array(review.stars)].map((_, j) => (
                    <Star key={j} size={14} fill="#f4a61d" className="text-brand-gold" />
                  ))}
                </div>
                <p className="text-lg text-text-muted mb-8 leading-relaxed font-light italic relative z-10">
                  "{review.text}"
                </p>
                <div className="pt-6 border-t border-white/5 relative z-10">
                  <div className="font-display text-xl text-brand-gold">{review.name}</div>
                  <div className="text-[10px] tracking-widest text-text-muted mt-1 uppercase font-bold">{review.platform}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* 9. ORDER / CTA SECTION */}
      <section id="find-us" className="py-32 px-6 relative overflow-hidden">
        <div className="grain" />
        <SectionReveal className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-brand-primary/40 to-brand-bg border border-brand-gold/10 p-12 md:p-24 rounded-[4rem] text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 blur-[100px]" />
            <h3 className="text-7xl md:text-9xl mb-8 leading-none">READY TO GET ADDICTED?</h3>
            <p className="text-xl text-text-muted mb-16 max-w-2xl mx-auto font-light leading-relaxed">
              One WhatsApp message. Fresh from the wok. Experience the 14 explosive flavours in the heart of Islamabad.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <a 
                href={WHATSAPP_URL}
                className="bg-brand-red p-8 rounded-3xl hover:scale-105 active:scale-95 transition-all text-left group shadow-2xl shadow-brand-red/20"
              >
                <div className="flex justify-between items-start mb-4">
                  <MessageCircle size={40} />
                  <ChevronRight className="group-hover:translate-x-2 transition-transform" />
                </div>
                <h4 className="text-3xl font-display mb-2">WhatsApp Order</h4>
                <p className="text-[10px] text-white/70 uppercase tracking-[0.2em] font-bold">Message us your order</p>
              </a>
              <div className="bg-card-bg/50 backdrop-blur-sm border border-brand-gold/10 p-8 rounded-3xl text-left group hover:border-brand-gold/40 transition-colors">
                <MapPin size={40} className="mb-4 text-brand-gold" />
                <h4 className="text-3xl font-display mb-2">Visit Us</h4>
                <p className="text-[10px] text-text-muted uppercase tracking-[0.2em] font-bold leading-relaxed">
                  3B Business Hub, Shop #1, Lower Ground, I-8 Markaz, Islamabad
                </p>
              </div>
              <div className="bg-card-bg/50 backdrop-blur-sm border border-brand-gold/10 p-8 rounded-3xl text-left group hover:border-brand-gold/40 transition-colors">
                <Clock size={40} className="mb-4 text-brand-gold" />
                <h4 className="text-3xl font-display mb-2">Open Daily</h4>
                <p className="text-[10px] text-text-muted uppercase tracking-[0.2em] font-bold">12:00 PM - 12:00 AM</p>
              </div>
            </div>
          </motion.div>
        </SectionReveal>
      </section>

      {/* 10. FOOTER */}
      <footer className="py-20 border-t border-white/5 bg-[#080005]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-3 mb-6">
              <span className="text-3xl">🐼</span>
              <span className="text-2xl font-display text-brand-gold tracking-wider">WOKAHOLIC</span>
            </a>
            <p className="text-text-muted max-w-sm mb-6 leading-relaxed">
              Islamabad's First Chinese Fries Experience. Bringing global Asian street flavours to the streets of Pakistan.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-black transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-black transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-brand-gold font-bold tracking-widest text-xs mb-8 uppercase">Explore</h5>
            <ul className="flex flex-col gap-4 text-text-muted">
              <li><a href="#menu" className="hover:text-white transition-colors">Menu</a></li>
              <li><a href="#story" className="hover:text-white transition-colors">Story</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-brand-gold font-bold tracking-widest text-xs mb-8 uppercase">Direct</h5>
            <ul className="flex flex-col gap-4 text-text-muted">
              <li><a href={WHATSAPP_URL} className="hover:text-white transition-colors">Order Now</a></li>
              <li><a href="#find-us" className="hover:text-white transition-colors">Location</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-text-muted tracking-widest uppercase opacity-60">
            © 2026 Wokaholic · I-8 Markaz, Islamabad
          </p>
          <p className="text-xs text-text-muted tracking-widest uppercase opacity-60">
            Website by Aerie Work · <a href="https://aeriework.netlify.app" className="border-b border-brand-gold/30 hover:border-brand-gold transition-colors">aeriework.netlify.app</a>
          </p>
        </div>
      </footer>

      {/* Background Lighting Elements */}
      <div className="fixed top-[-10%] right-[-10%] w-[50%] aspect-square bg-brand-primary/5 blur-[150px] pointer-events-none rounded-full" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[50%] aspect-square bg-brand-primary/5 blur-[150px] pointer-events-none rounded-full" />
    </div>
  );
}
