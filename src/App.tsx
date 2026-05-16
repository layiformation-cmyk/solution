/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Phone, 
  Zap, 
  Clock, 
  ShieldCheck, 
  BadgeCheck, 
  MapPin, 
  Instagram, 
  MessageSquare, 
  Menu, 
  X, 
  ArrowRight, 
  Hammer, 
  Thermometer, 
  Search, 
  Settings, 
  Construction,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

// --- Data ---
const SERVICES: Service[] = [
  {
    id: 1,
    title: "Installation électrique",
    description: "Conception et mise en place complète de votre réseau électrique pour logements neufs.",
    icon: <Zap className="w-10 h-10 text-brand-cyan" />,
  },
  {
    id: 2,
    title: "Modification et rénovation",
    description: "Modernisation de vos installations anciennes pour plus de confort et de sécurité.",
    icon: <Hammer className="w-10 h-10 text-brand-green" />,
  },
  {
    id: 3,
    title: "Chauffage et VMC",
    description: "Installation de systèmes de chauffage performants et ventilation optimisée.",
    icon: <Thermometer className="w-10 h-10 text-brand-cyan" />,
  },
  {
    id: 4,
    title: "Diagnostic électrique",
    description: "Analyse approfondie de l'état de vos circuits pour prévenir tout risque.",
    icon: <Search className="w-10 h-10 text-brand-green" />,
  },
  {
    id: 5,
    title: "Mise aux normes",
    description: "Mise en conformité NFC 15-100 pour garantir votre sécurité et celle de vos biens.",
    icon: <ShieldCheck className="w-10 h-10 text-brand-cyan" />,
  },
  {
    id: 6,
    title: "Location compteur de chantier",
    description: "Solutions temporaires d'énergie pour vos travaux et événements extérieurs.",
    icon: <Construction className="w-10 h-10 text-brand-green" />,
  },
];

const GALLERY_IMAGES = [
  "https://image.noelshack.com/fichiers/2026/20/6/1778937259-chatgpt-image-16-mai-2026-15-13-55.jpg",
  "https://image.noelshack.com/fichiers/2026/20/6/1778937261-chatgpt-image-16-mai-2026-15-12-55.jpg",
  "https://image.noelshack.com/fichiers/2026/20/6/1778937258-chatgpt-image-16-mai-2026-15-12-45.jpg",
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsApp = (formData?: any) => {
    const phone = "+33604427361";
    let message = "Bonjour Solution-Électricité, je souhaiterais un devis.";
    
    if (formData) {
      message = `Bonjour Solution-Électricité,\n\nDemande de devis de : ${formData.name}\nVille : ${formData.city}\nTéléphone : ${formData.phone}\nType de demande : ${formData.type}\nMessage : ${formData.message}`;
    }
    
    const url = `https://wa.me/${phone.replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-brand-bg text-slate-900 relative">
      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-6 cursor-zoom-out"
          >
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImage} 
              alt="Aperçu réalisation" 
              className="max-w-full max-h-full rounded-2xl shadow-2xl transition-transform"
            />
            <button 
              className="absolute top-8 right-8 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-green/5 rounded-full blur-[120px]"></div>
      </div>
      {/* --- HEADER --- */}
      <header 
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/70 backdrop-blur-xl border-b border-slate-200 shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#" className="flex items-center">
            <img 
              src="https://image.noelshack.com/fichiers/2026/20/6/1778937486-chatgpt-image-16-mai-2026-14-02-23.png" 
              alt="Solution-Électricité Logo" 
              className={`transition-all duration-300 ${scrolled ? 'h-12' : 'h-16'}`}
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 uppercase tracking-[0.2em] text-[10px] font-black">
            <a href="#services" className="text-slate-500 hover:text-slate-900 transition-colors">Services</a>
            <a href="#about" className="text-slate-500 hover:text-slate-900 transition-colors">Pourquoi nous ?</a>
            <a href="#gallery" className="text-slate-500 hover:text-slate-900 transition-colors">Réalisations</a>
            <a href="#contact" className="text-slate-500 hover:text-slate-900 transition-colors">Contact</a>
            <button 
              onClick={() => handleWhatsApp()}
              className="bg-gradient-to-r from-brand-cyan to-cyan-500 text-white px-6 py-2.5 rounded-full font-black shadow-[0_0_20px_rgba(0,206,209,0.3)] hover:scale-105 active:scale-95 transition-all"
            >
              DEVIS GRATUIT
            </button>
          </nav>

          {/* Mobile Toggle */}
          <button className="md:hidden text-slate-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-3xl shadow-2xl md:hidden border-t border-slate-100 py-8 px-6 flex flex-col gap-6"
            >
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-lg font-black uppercase tracking-widest border-b border-slate-50 pb-4">Services</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-lg font-black uppercase tracking-widest border-b border-slate-50 pb-4">Pourquoi nous ?</a>
              <a href="#gallery" onClick={() => setIsMenuOpen(false)} className="text-lg font-black uppercase tracking-widest border-b border-slate-50 pb-4">Réalisations</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-black uppercase tracking-widest border-b border-slate-50 pb-4">Contact</a>
              <button 
                onClick={() => { handleWhatsApp(); setIsMenuOpen(false); }}
                className="w-full bg-gradient-to-r from-brand-cyan to-brand-green text-white py-4 rounded-2xl font-black tracking-widest shadow-lg"
              >
                DEMANDER UN DEVIS
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-brand-cyan/10 rounded-full blur-[150px]"></div>
          <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-brand-green/10 rounded-full blur-[150px]"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-12 xl:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-[10px] font-black tracking-widest mb-6 uppercase">
              <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></div>
              Dépannage 24h/24 - 7j/7
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] mb-6 text-slate-900 tracking-tight">
              L’électricité, <br/>c’est notre <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-green">métier !</span>
            </h1>
            
            <p className="text-xl text-slate-500 mb-10 max-w-xl leading-relaxed">
              Solutions professionnelles en neuf et rénovation à <span className="text-slate-900 font-bold tracking-tight">Saint-Dié + 50 km</span>. Sécurité, rigueur et réactivité inégalée.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 mb-16">
              <button 
                onClick={() => handleWhatsApp()}
                className="group bg-gradient-to-r from-brand-green to-emerald-600 font-black tracking-[0.2em] text-white px-10 py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-brand-green/20 hover:shadow-brand-green/40 hover:-translate-y-1 active:scale-95"
              >
                <MessageSquare className="w-6 h-6" />
                WHATSAPP
              </button>
              
              <div className="flex flex-col justify-center">
                <span className="text-[10px] text-slate-400 uppercase font-black tracking-[0.2em]">Contact Direct</span>
                <span className="text-3xl font-black text-brand-cyan tracking-tighter">06 04 42 73 61</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { label: "DEVIS RAPIDE", val: "GRATUIT" },
                 { label: "SUPPORT", val: "PRO 24/7" },
                 { label: "SÉCURITÉ", val: "NORMES" },
                 { label: "RÉGION", val: "EST" },
               ].map((stat, i) => (
                 <div key={i} className="bg-slate-50 border border-slate-100 backdrop-blur-xl p-5 rounded-2xl">
                    <div className="text-brand-cyan font-black text-2xl tracking-tighter">{stat.val}</div>
                    <div className="text-[9px] text-slate-400 uppercase font-black tracking-widest">{stat.label}</div>
                 </div>
               ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- SERVICES --- */}
      <section id="services" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-brand-green font-black uppercase tracking-[0.3em] text-[10px] mb-4">Nos expertises</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Un service complet pour <span className="text-brand-cyan">tous vos besoins</span></h3>
            <p className="text-slate-500 text-lg">Nous intervenons sur tous types de chantiers avec rigueur et professionnalisme.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-slate-50/50 backdrop-blur-xl p-10 rounded-[2.5rem] border border-slate-100 hover:border-brand-cyan/40 transition-all duration-300 relative overflow-hidden"
              >
                <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center shadow-sm mb-8 group-hover:bg-brand-cyan transition-all duration-300">
                  {React.cloneElement(service.icon as React.ReactElement, { className: 'w-10 h-10 group-hover:text-white transition-colors' })}
                </div>
                <h4 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-brand-cyan transition-colors">{service.title}</h4>
                <p className="text-slate-500 leading-relaxed">{service.description}</p>
                <div className="mt-8 opacity-40 group-hover:opacity-100 group-hover:translate-x-2 transition-all">
                   <ArrowRight className="text-brand-cyan" />
                </div>
                {/* Accent glow on hover */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-brand-cyan/5 blur-3xl rounded-full group-hover:bg-brand-cyan/20 transition-all"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- WHY US --- */}
      <section id="about" className="py-32 overflow-hidden relative">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
             <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="relative z-10"
             >
               <img 
                src="https://images.unsplash.com/photo-1558227758-95b0da9032be?q=80&w=1500&auto=format&fit=crop" 
                alt="Worker" 
                className="rounded-[3rem] shadow-2xl brightness-100 border border-slate-100"
               />
               <div className="absolute -bottom-10 -right-10 bg-brand-cyan p-8 rounded-3xl shadow-2xl text-white hidden md:block">
                  <div className="text-4xl font-black mb-1">15+</div>
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-80">Ans d’Expérience</div>
               </div>
             </motion.div>
             <div className="absolute -top-20 -left-20 w-80 h-80 bg-brand-cyan/5 blur-[100px] rounded-full"></div>
          </div>

          <div>
             <img 
               src="https://image.noelshack.com/fichiers/2026/20/6/1778937679-chatgpt-image-16-mai-2026-15-21-08.jpg" 
               alt="Expertise" 
               className="rounded-[2rem] shadow-xl mb-8 w-full aspect-video object-cover border border-slate-100"
             />
             <h2 className="text-brand-green font-black uppercase tracking-[0.3em] text-[10px] mb-4">Pourquoi nous ?</h2>
             <h3 className="text-4xl md:text-5xl font-black mb-10 leading-tight text-slate-900">Expertise, Sérénité et <span className="text-brand-green">Haute Qualité</span></h3>
             
             <div className="grid gap-6">
                {[
                  { title: "Devis Gratuit", desc: "Estimation claire et précise.", icon: <CheckCircle2 className="text-brand-green" /> },
                  { title: "Intervention Rapide", desc: "Déplacement express 24/7.", icon: <CheckCircle2 className="text-brand-cyan" /> },
                  { title: "Service Fiable", desc: "Matériel certifié et installations aux normes.", icon: <CheckCircle2 className="text-brand-green" /> },
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-5 p-6 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm"
                  >
                    <div className="shrink-0 mt-1">{item.icon}</div>
                    <div>
                      <h5 className="text-xl font-bold mb-1 tracking-tight text-slate-900">{item.title}</h5>
                      <p className="text-slate-500 text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* --- GALLERY (Auto-scroll) --- */}
      <section id="gallery" className="py-24 overflow-hidden relative bg-slate-50/50">
        <div className="container mx-auto px-6 mb-16 text-center">
           <h2 className="text-brand-green font-black uppercase tracking-[0.3em] text-[10px] mb-4">Portefeuille</h2>
           <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Nos dernières <span className="text-brand-cyan">réalisations</span></h3>
           <p className="text-slate-500">Immersion au coeur de nos chantiers d'exception.</p>
        </div>

        <div className="relative">
          <div className="flex mask-fade">
             <motion.div 
              initial={{ x: 0 }}
              animate={{ x: "-50%" }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="flex gap-6 pr-6 py-4"
             >
                {/* Clone the array to ensure seamless looping */}
                {[...GALLERY_IMAGES, ...GALLERY_IMAGES].map((img, i) => (
                  <div 
                    key={i} 
                    onClick={() => setSelectedImage(img)}
                    className="shrink-0 w-80 md:w-[450px] aspect-[16/10] rounded-[2.5rem] overflow-hidden group shadow-xl border border-slate-100 cursor-zoom-in"
                  >
                    <img 
                      src={img} 
                      alt="Electrical work" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-100" 
                    />
                  </div>
                ))}
             </motion.div>
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="bg-white rounded-[3rem] border border-slate-100 overflow-hidden grid lg:grid-cols-5 shadow-2xl">
            
            <div className="lg:col-span-2 bg-slate-50 p-12 lg:p-16 border-r border-slate-100 relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-3xl font-black mb-8 uppercase tracking-widest text-slate-900">Contact</h3>
                <p className="text-slate-500 mb-12 text-lg">Votre projet mérite l'excellence.</p>
                
                <div className="grid gap-8">
                  <div className="flex items-center gap-6 group cursor-pointer">
                    <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-sm group-hover:bg-brand-cyan group-hover:text-white transition-all">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Appel Direct</div>
                      <div className="text-xl font-black tracking-tight text-slate-900">06 04 42 73 61</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 group cursor-pointer">
                    <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-sm group-hover:bg-brand-green group-hover:text-white transition-all">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Rayon Action</div>
                      <div className="text-xl font-black tracking-tight text-slate-900">Saint-Dié + 50 km</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 p-12 lg:p-16">
              <h3 className="text-3xl font-black mb-10 text-slate-900 uppercase tracking-wider flex items-center gap-3">
                 <MessageSquare className="text-brand-cyan" />
                 Message Express
              </h3>
              <ContactForm onWhatsApp={handleWhatsApp} isGlass={false} />
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-50 text-slate-900 py-16 border-t border-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center mb-8">
                <img 
                  src="https://image.noelshack.com/fichiers/2026/20/6/1778937486-chatgpt-image-16-mai-2026-14-02-23.png" 
                  alt="Solution-Électricité Logo" 
                  className="h-20"
                />
              </div>
              <p className="text-slate-500 max-w-sm mb-8 leading-relaxed">
                Solution-Électricité est votre partenaire de confiance pour tous vos besoins électriques résidentiels et tertiaires à Saint-Dié.
              </p>
              <div className="flex gap-4">
                 <a href="https://instagram.com/solutionelectricite" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-xl bg-white border border-slate-100 flex items-center justify-center hover:bg-brand-cyan hover:text-white transition-all shadow-sm"><Instagram /></a>
                 <a href={`https://wa.me/33604427361`} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-xl bg-white border border-slate-100 flex items-center justify-center hover:bg-brand-cyan hover:text-white transition-all shadow-sm"><MessageSquare /></a>
                 <a href="https://snapchat.com/add/solution-elec" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-xl bg-white border border-slate-100 flex items-center justify-center hover:bg-brand-cyan hover:text-white transition-all shadow-sm font-bold">SC</a>
              </div>
            </div>
            
            <div>
              <h5 className="text-lg font-bold mb-6">Liens rapides</h5>
              <ul className="grid gap-4 text-slate-500">
                <li><a href="#services" className="hover:text-slate-900 transition-colors">Nos Services</a></li>
                <li><a href="#about" className="hover:text-slate-900 transition-colors">Pourquoi nous ?</a></li>
                <li><a href="#gallery" className="hover:text-slate-900 transition-colors">Nos Réalisations</a></li>
                <li><a href="#contact" className="hover:text-slate-900 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h5 className="text-lg font-bold mb-6">Informations</h5>
              <ul className="grid gap-4 text-slate-500">
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                  <span>Dépannage 24/7 disponible</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                  <span>Saint-Dié-des-Vosges & 50km alentours</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-10 border-t border-slate-200 text-center text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Solution-Électricité. Tous droits réservés. site fait par MELLI CREATION
          </div>
        </div>
      </footer>

      {/* Floating Action Button (Mobile) */}
      <motion.a
        href="tel:0604427361"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-6 right-6 md:hidden z-40 bg-brand-cyan text-white p-4 rounded-2xl shadow-2xl active:scale-90 transition-transform"
      >
        <Phone size={32} />
      </motion.a>
    </div>
  );
}

function ContactForm({ onWhatsApp, isGlass }: { onWhatsApp: (data: any) => void, isGlass?: boolean }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    type: 'Installation électrique',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onWhatsApp(formData);
  };

  const inputClasses = `w-full ${isGlass ? 'bg-black/5 border-slate-100 focus:border-brand-cyan' : 'bg-slate-50 border-slate-100 focus:border-brand-cyan'} border p-4 rounded-2xl outline-none transition-all focus:ring-4 focus:ring-brand-cyan/10 placeholder:text-slate-300 text-slate-900`;

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Nom complet</label>
          <input 
            type="text" 
            required
            placeholder="Jean Dupont"
            className={inputClasses}
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Téléphone</label>
          <input 
            type="tel" 
            required
            placeholder="06 00 00 00 00"
            className={inputClasses}
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Ville</label>
          <input 
            type="text" 
            required
            placeholder="Saint-Dié"
            className={inputClasses}
            value={formData.city}
            onChange={(e) => setFormData({...formData, city: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Type de demande</label>
          <select 
            className={inputClasses}
            value={formData.type}
            onChange={(e) => setFormData({...formData, type: e.target.value})}
          >
            <option className="bg-white">Installation complète</option>
            <option className="bg-white">Rénovation / Mise aux normes</option>
            <option className="bg-white">Dépannage urgent</option>
            <option className="bg-white">Chauffage / VMC</option>
            <option className="bg-white">Autre</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Votre message</label>
        <textarea 
          rows={4}
          required
          placeholder="Décrivez votre projet ici..."
          className={inputClasses}
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
        ></textarea>
      </div>

      <button 
        type="submit"
        className="max-w-xs bg-gradient-to-r from-brand-cyan to-brand-green text-white py-3.5 rounded-2xl font-black text-base flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-brand-cyan/20 active:scale-[0.98] uppercase tracking-[0.2em]"
      >
        <MessageSquare className="w-5 h-5" />
        ENVOYER LA DEMANDE
      </button>
    </form>
  );
}
