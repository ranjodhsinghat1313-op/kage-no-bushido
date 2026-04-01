/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Shield, 
  Sword, 
  Scroll, 
  Users, 
  ChevronRight, 
  Menu, 
  X, 
  Flame, 
  Droplets, 
  Wind, 
  Mountain,
  Award,
  BookOpen,
  Compass
} from 'lucide-react';
import { RANKS, CLANS, CULTURAL_MODULES, Rank, Clan } from './types';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 20;
      if (scrolled !== isScrolled) {
        setIsScrolled(scrolled);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolled]);

  const navLinks = [
    { name: 'The Dojo', href: '#dojo' },
    { name: 'Dragon Path', href: '#dragon' },
    { name: 'Clans', href: '#clans' },
    { name: 'Academy', href: '#academy' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.nav 
      initial={false}
      animate={{
        backgroundColor: isScrolled ? 'rgba(10, 10, 10, 0.9)' : 'rgba(10, 10, 10, 0)',
        backdropFilter: isScrolled ? 'blur(12px)' : 'blur(0px)',
        paddingTop: isScrolled ? '1rem' : '1.5rem',
        paddingBottom: isScrolled ? '1rem' : '1.5rem',
        borderBottomColor: isScrolled ? 'rgba(212, 175, 55, 0.2)' : 'rgba(212, 175, 55, 0)',
        boxShadow: isScrolled ? '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' : 'none'
      }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="fixed top-0 w-full z-50 border-b"
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button 
          onClick={(e) => scrollToSection(e as any, '#hero')}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="w-10 h-10 bg-bushido-crimson rounded-sm flex items-center justify-center rotate-45 border border-bushido-gold/30 group-hover:bg-bushido-gold group-hover:border-bushido-crimson transition-all duration-500">
            <Sword className="text-white -rotate-45 w-5 h-5 group-hover:text-bushido-black transition-colors" />
          </div>
          <span className="font-display text-xl tracking-widest uppercase text-bushido-gold group-hover:text-white transition-colors">Kage no Bushido</span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-sm uppercase tracking-widest text-bushido-parchment/70 hover:text-bushido-gold transition-all duration-300 relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-bushido-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <button 
            onClick={(e) => scrollToSection(e as any, '#cta')}
            className="px-6 py-2 border border-bushido-gold text-bushido-gold text-xs uppercase tracking-widest hover:bg-bushido-gold hover:text-bushido-black transition-all duration-500 font-bold"
          >
            Join the Order
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-bushido-gold" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-bushido-black border-b border-bushido-gold/20 p-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-lg uppercase tracking-widest text-bushido-parchment/70 hover:text-bushido-gold transition-colors"
                  onClick={(e) => scrollToSection(e, link.href)}
                >
                  {link.name}
                </a>
              ))}
              <button 
                onClick={(e) => scrollToSection(e as any, '#cta')}
                className="w-full py-3 bg-bushido-crimson text-white uppercase tracking-widest text-sm hover:bg-bushido-gold hover:text-bushido-black transition-all duration-300"
              >
                Join the Order
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Layers */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bushido-black/50 to-bushido-black z-10" />
        <img 
          src="https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&q=80&w=2000" 
          alt="Misty Japanese Landscape"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Fog Effect */}
      <div className="absolute inset-0 z-5 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[200%] h-1/2 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-fog blur-3xl opacity-20" />
      </div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-20 text-center px-6 max-w-4xl"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="text-bushido-gold uppercase tracking-[0.5em] text-sm mb-6 block font-brush italic">
            Walk the Path of the Blade
          </span>
          <h1 className="text-6xl md:text-8xl font-display text-bushido-parchment mb-8 leading-tight">
            Honor Is <span className="text-bushido-crimson italic">Earned.</span><br />
            Discipline Is <span className="text-bushido-gold">Forged.</span>
          </h1>
          <p className="text-bushido-parchment/60 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            A modern samurai order inspired by feudal Japan and the code of Bushidō. 
            Cultivate discipline, strategic thinking, and inner mastery.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <button 
              onClick={() => scrollToSection('cta')}
              className="group relative px-10 py-4 bg-bushido-crimson text-white uppercase tracking-widest text-sm overflow-hidden transition-all duration-500"
            >
              <span className="relative z-10">Begin Your Journey</span>
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
            </button>
            <button 
              onClick={() => scrollToSection('academy')}
              className="px-10 py-4 border border-bushido-gold/30 text-bushido-gold uppercase tracking-widest text-sm hover:border-bushido-gold hover:bg-bushido-gold/5 transition-all duration-500"
            >
              Explore the Archive
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-bushido-gold/50">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-bushido-gold/50 to-transparent" />
      </motion.div>
    </section>
  );
};

const SectionHeader = ({ title, subtitle, japanese }: { title: string, subtitle?: string, japanese?: string }) => (
  <div className="mb-16 text-center">
    {japanese && (
      <span className="text-6xl md:text-8xl font-display text-white/5 absolute left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
        {japanese}
      </span>
    )}
    <h2 className="text-4xl md:text-5xl font-display text-bushido-parchment relative z-10">
      {title}
    </h2>
    <div className="w-24 h-1 bg-bushido-crimson mx-auto mt-6 mb-4" />
    {subtitle && <p className="text-bushido-parchment/50 uppercase tracking-widest text-xs">{subtitle}</p>}
  </div>
);

const DojoSection = () => {
  return (
    <section id="dojo" className="py-24 bg-bushido-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          title="The Dojo of Discipline" 
          subtitle="Structured Ranks of Mastery" 
          japanese="道場"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {RANKS.map((rank, idx) => (
            <motion.div
              key={rank.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, borderColor: 'rgba(212, 175, 55, 0.4)' }}
              className="group relative p-10 bg-bushido-black border border-white/5 transition-all duration-500 rounded-sm overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 text-5xl font-display text-white/5 group-hover:text-bushido-gold/10 transition-colors select-none">
                {rank.japaneseTitle}
              </div>
              <div className="w-14 h-14 mb-8 flex items-center justify-center bg-bushido-crimson/10 text-bushido-crimson group-hover:bg-bushido-crimson group-hover:text-white transition-all duration-500 rounded-sm">
                {idx === 0 ? <Award size={28} /> : idx === 1 ? <Compass size={28} /> : <Shield size={28} />}
              </div>
              <h3 className="text-2xl font-display text-bushido-parchment mb-4 tracking-tight">{rank.title}</h3>
              <p className="text-bushido-parchment/60 text-sm mb-8 leading-relaxed font-light">
                {rank.description}
              </p>
              <ul className="space-y-4">
                {rank.focus.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-bushido-gold/70 font-bold">
                    <div className="w-1.5 h-1.5 bg-bushido-crimson rounded-full shadow-[0_0_8px_rgba(153,27,27,0.5)]" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="mt-12 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-bushido-parchment/40 group-hover:text-bushido-gold transition-all duration-300 font-bold">
                Learn More <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const DragonPathSection = () => {
  return (
    <section id="dragon" className="py-24 bg-bushido-black relative overflow-hidden">
      {/* Background Dragon Illustration Placeholder */}
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1000" 
          alt="Dragon Path Background"
          className="w-full h-full object-contain grayscale"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-bushido-crimson uppercase tracking-widest text-xs mb-4 block">Advanced Track</span>
            <h2 className="text-5xl font-display text-bushido-parchment mb-8 leading-tight">
              The Dragon Path:<br />
              <span className="text-bushido-gold">Inner Mastery</span>
            </h2>
            <p className="text-bushido-parchment/60 text-lg mb-8 leading-relaxed font-light">
              Beyond the blade lies the mind. The Dragon Path is our most advanced track, 
              focusing on the internal architecture of the modern warrior.
            </p>
            
            <div className="space-y-6">
              {[
                { title: 'Stoicism & Zen', desc: 'Ancient frameworks for modern resilience.' },
                { title: 'Strategic Silence', desc: 'Mastering the power of pause and observation.' },
                { title: 'Personal Bushidō', desc: 'Crafting your own code of honor and conduct.' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 p-6 bg-bushido-charcoal border-l-2 border-bushido-gold/30">
                  <div className="text-bushido-gold"><Scroll size={24} /></div>
                  <div>
                    <h4 className="text-bushido-parchment font-display text-xl mb-1">{item.title}</h4>
                    <p className="text-bushido-parchment/50 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-4 border border-bushido-gold/10 z-0 group-hover:border-bushido-gold/30 transition-colors duration-700" />
            <div className="relative z-10 aspect-[4/5] bg-bushido-charcoal overflow-hidden border border-bushido-gold/20">
              <img 
                src="https://images.unsplash.com/photo-1542332213-31f87348057f?auto=format&fit=crop&q=80&w=1000" 
                alt="Inner Mastery Meditation"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-bushido-black/20 group-hover:bg-transparent transition-colors duration-1000" />
            </div>
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-8 -left-8 p-8 bg-bushido-crimson text-white max-w-xs shadow-2xl"
            >
              <p className="text-sm italic font-brush leading-relaxed">
                "The primary thing when you take a sword in your hands is your intention to cut the enemy, whatever the means."
              </p>
              <p className="text-xs uppercase tracking-widest mt-4 text-white/60 font-bold">— Miyamoto Musashi</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ClanSection = () => {
  const [selectedClan, setSelectedClan] = useState<Clan | null>(null);

  return (
    <section id="clans" className="py-24 bg-bushido-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          title="The Great Clans" 
          subtitle="Community Structure & Trials" 
          japanese="氏族"
        />

        <div className="grid md:grid-cols-4 gap-6">
          {CLANS.map((clan) => (
            <motion.div
              key={clan.id}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedClan(clan)}
              className={`relative p-8 bg-gradient-to-br ${clan.color} border border-white/5 overflow-hidden group cursor-pointer`}
            >
              <div className="absolute top-0 right-0 p-4 text-white/5 group-hover:text-white/10 transition-colors">
                {clan.japaneseName}
              </div>
              <div className="mb-6 text-bushido-gold">
                {clan.element === 'Fire' && <Flame size={32} />}
                {clan.element === 'Water' && <Droplets size={32} />}
                {clan.element === 'Wind' && <Wind size={32} />}
                {clan.element === 'Earth' && <Mountain size={32} />}
              </div>
              <h3 className="text-xl font-display text-bushido-parchment mb-2">{clan.name}</h3>
              <p className="text-bushido-gold/70 text-xs uppercase tracking-widest mb-4">{clan.trait}</p>
              <p className="text-bushido-parchment/60 text-sm leading-relaxed">
                {clan.description}
              </p>
              <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
                <span className="text-[10px] uppercase tracking-widest text-bushido-parchment/40">Clan Trials</span>
                <ChevronRight size={14} className="text-bushido-gold" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedClan && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedClan(null)}
              className="absolute inset-0 bg-bushido-black/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={`relative w-full max-w-lg bg-gradient-to-br ${selectedClan.color} p-[1px] border border-bushido-gold/30 overflow-hidden shadow-2xl rounded-sm`}
            >
              <div className="bg-bushido-black p-8 md:p-12 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                
                {/* Decorative Elements */}
                <div className="absolute -top-10 -right-10 p-4 text-[12rem] font-display text-white/5 pointer-events-none select-none">
                  {selectedClan.japaneseName}
                </div>
                
                <button 
                  onClick={() => setSelectedClan(null)}
                  className="absolute top-4 right-4 text-bushido-gold/50 hover:text-bushido-gold transition-colors z-20"
                >
                  <X size={24} />
                </button>

                <div className="relative z-10">
                  <motion.div 
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="text-bushido-gold mb-6"
                  >
                    {selectedClan.element === 'Fire' && <Flame size={56} className="drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" />}
                    {selectedClan.element === 'Water' && <Droplets size={56} className="drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />}
                    {selectedClan.element === 'Wind' && <Wind size={56} className="drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />}
                    {selectedClan.element === 'Earth' && <Mountain size={56} className="drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]" />}
                  </motion.div>
                  
                  <h3 className="text-3xl font-display text-bushido-parchment mb-2 tracking-tight">{selectedClan.trial.title}</h3>
                  <p className="text-bushido-gold text-xs uppercase tracking-[0.4em] mb-8 font-bold">Sacred Clan Trial</p>
                  
                  <div className="space-y-8">
                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h4 className="text-bushido-gold/50 uppercase tracking-widest text-[10px] mb-3 font-bold">The Challenge</h4>
                      <p className="text-bushido-parchment text-lg font-light leading-relaxed italic border-l-2 border-bushido-gold/20 pl-6">
                        "{selectedClan.trial.challenge}"
                      </p>
                    </motion.div>
                    
                    <motion.div 
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="pt-6 border-t border-white/10"
                    >
                      <h4 className="text-bushido-gold/50 uppercase tracking-widest text-[10px] mb-3 font-bold">The Reward</h4>
                      <div className="flex items-center gap-4 group/reward">
                        <div className="w-12 h-12 rounded-sm bg-bushido-gold/10 flex items-center justify-center text-bushido-gold border border-bushido-gold/20 group-hover/reward:bg-bushido-gold group-hover/reward:text-bushido-black transition-all duration-500">
                          <Award size={24} />
                        </div>
                        <span className="text-bushido-parchment font-display text-2xl group-hover/reward:text-bushido-gold transition-colors">{selectedClan.trial.reward}</span>
                      </div>
                    </motion.div>
                  </div>

                  <motion.button 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    onClick={() => setSelectedClan(null)}
                    className="mt-12 w-full py-5 bg-bushido-gold text-bushido-black uppercase tracking-[0.3em] text-xs font-bold hover:bg-white transition-all duration-500 shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                  >
                    Accept the Challenge
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

const AcademySection = () => {
  return (
    <section id="academy" className="py-24 bg-bushido-black">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          title="Cultural Academy" 
          subtitle="Interactive Archive of the Shogunate" 
          japanese="学園"
        />

        <div className="relative">
          {/* Scrollable Container */}
          <div className="md:max-h-[600px] md:overflow-y-auto md:pr-4 scrollbar-thin scrollbar-thumb-bushido-gold/20 scrollbar-track-transparent">
            <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto md:overflow-x-visible snap-x snap-mandatory pb-8 md:pb-0 scrollbar-hide">
              {CULTURAL_MODULES.map((module, idx) => (
                <motion.div
                  key={module.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="min-w-[280px] md:min-w-0 snap-center relative aspect-[4/5] overflow-hidden group cursor-pointer border border-white/5"
                >
                  <img 
                    src={module.image} 
                    alt={module.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bushido-black via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <h4 className="text-xl font-display text-bushido-parchment mb-2">{module.title}</h4>
                    <p className="text-bushido-parchment/60 text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                      {module.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Mobile Scroll Indicator */}
          <div className="md:hidden flex justify-center gap-2 mt-4">
            {CULTURAL_MODULES.map((_, i) => (
              <div key={i} className="w-1 h-1 rounded-full bg-bushido-gold/20" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-20 bg-bushido-black border-t border-bushido-gold/10">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-2">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-bushido-crimson rounded-sm flex items-center justify-center rotate-45 border border-bushido-gold/30">
              <Sword className="text-white -rotate-45 w-5 h-5" />
            </div>
            <span className="font-display text-2xl tracking-widest uppercase text-bushido-gold">Kage no Bushido</span>
          </div>
          <p className="text-bushido-parchment/40 max-w-md leading-relaxed">
            A modern samurai order dedicated to the preservation of feudal Japanese philosophy 
            and the cultivation of personal discipline in the chaotic modern world.
          </p>
        </div>
        
        <div>
          <h5 className="text-bushido-gold uppercase tracking-widest text-xs mb-6">The Path</h5>
          <ul className="space-y-4 text-sm text-bushido-parchment/60">
            <li><a href="#" className="hover:text-bushido-gold transition-colors">Dojo Ranks</a></li>
            <li><a href="#" className="hover:text-bushido-gold transition-colors">Dragon Path</a></li>
            <li><a href="#" className="hover:text-bushido-gold transition-colors">Clan Trials</a></li>
            <li><a href="#" className="hover:text-bushido-gold transition-colors">Daimyō Council</a></li>
          </ul>
        </div>

        <div>
          <h5 className="text-bushido-gold uppercase tracking-widest text-xs mb-6">Archive</h5>
          <ul className="space-y-4 text-sm text-bushido-parchment/60">
            <li><a href="#" className="hover:text-bushido-gold transition-colors">Armor Gallery</a></li>
            <li><a href="#" className="hover:text-bushido-gold transition-colors">Katana Craft</a></li>
            <li><a href="#" className="hover:text-bushido-gold transition-colors">Philosophy Scrolls</a></li>
            <li><a href="#" className="hover:text-bushido-gold transition-colors">Castle History</a></li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] uppercase tracking-widest text-bushido-parchment/30">
          © 2026 Kage no Bushido™. All Rights Reserved.
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-bushido-parchment/30 hover:text-bushido-gold transition-colors uppercase tracking-widest text-[10px]">Privacy Policy</a>
          <a href="#" className="text-bushido-parchment/30 hover:text-bushido-gold transition-colors uppercase tracking-widest text-[10px]">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 1000);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen selection:bg-bushido-crimson selection:text-white bg-bushido-black relative">
      {/* Grain Overlay */}
      <div className="fixed inset-0 z-[9999] pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
      
      <Navbar />
      <main>
        <Hero />
        
        {/* About Section - Minimalist */}
        <section className="py-24 bg-bushido-black">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-display text-bushido-parchment mb-8 leading-relaxed">
                "The samurai were not just warriors. They were strategists, scholars, artists, and masters of self-discipline."
              </h2>
              <p className="text-bushido-parchment/50 text-lg font-light leading-relaxed">
                Kage no Bushido™ is a digital cultural and mastery platform inspired by the warriors of feudal Japan. 
                We blend education, philosophy, and aesthetic immersion to build modern equivalents of the ancient masters.
              </p>
            </motion.div>
          </div>
        </section>

        <DojoSection />
        <DragonPathSection />
        <ClanSection />
        <AcademySection />
        
        {/* CTA Section */}
        <section id="cta" className="py-32 bg-bushido-crimson relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          </div>
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-6xl font-display text-white mb-8">Ready to Forge Your Legacy?</h2>
              <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto font-light">
                Join thousands of modern warriors on the path of discipline and mastery. 
                The first trial awaits.
              </p>
              <button className="px-12 py-5 bg-white text-bushido-crimson uppercase tracking-[0.4em] text-xs font-bold hover:bg-bushido-gold hover:text-white transition-all duration-500 shadow-xl">
                Join the Order
              </button>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-bushido-gold text-bushido-black flex items-center justify-center rounded-sm shadow-2xl hover:bg-white transition-colors"
          >
            <ChevronRight className="-rotate-90" size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
