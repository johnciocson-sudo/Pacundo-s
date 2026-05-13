import { 
  Utensils, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Menu as MenuIcon, 
  X,
  Star,
  PartyPopper,
  Leaf,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

const MENU_ITEMS = [
  { id: 1, name: "Lechon Kawali", desc: "Crispy deep-fried pork belly, served with liver sauce", price: "₱320", icon: "🍚" },
  { id: 2, name: "Sinigang na Baboy", desc: "Slow-simmered pork in tamarind broth with fresh vegetables", price: "₱280", icon: "🍲" },
  { id: 3, name: "Kare-Kare", desc: "Oxtail stew in rich peanut sauce with bagoong", price: "₱350", icon: "🥜" },
  { id: 4, name: "Crispy Pata", desc: "Whole pork knuckle, fried to a golden crisp", price: "₱480", icon: "🍖" },
  { id: 5, name: "Chicken Inasal", desc: "Grilled marinated chicken, basted in annatto oil", price: "₱250", icon: "🍗" },
  { id: 6, name: "Halo-Halo", desc: "Classic Filipino shaved ice dessert with ube and leche flan", price: "₱150", icon: "🍧" },
];

const TESTIMONIALS = [
  { id: 1, text: "Best lechon I've ever had outside of Cebu. The flavors are unbelievably authentic.", author: "Maria S.", role: "Food Blogger" },
  { id: 2, text: "We held our family reunion here and it was perfect. The catering team was amazing.", author: "Ramon T.", role: "Event Host" },
  { id: 3, text: "The sinigang alone is worth the trip. Pacundo's is our family's go-to every weekend.", author: "Jess & Carlo", role: "Regular Guests" },
];

const GALLERY_ITEMS = [
  { id: 1, icon: "🍚", name: "Lechon Kawali", color: "#3f1e00", span: "" },
  { id: 2, icon: "🍲", name: "Sinigang", color: "#552d00", span: "row-span-2" },
  { id: 3, icon: "🥜", name: "Kare-Kare", color: "#3f1e00", span: "" },
  { id: 4, icon: "🍖", name: "Crispy Pata", color: "#6a3c0a", span: "col-span-2" },
  { id: 5, icon: "🍗", name: "Chicken Inasal", color: "#3f1e00", span: "" },
  { id: 6, icon: "🍧", name: "Halo-Halo", color: "#552d00", span: "row-span-2" },
  { id: 7, icon: "🥘", name: "Adobo", color: "#6a3c0a", span: "col-span-2 row-span-2" },
  { id: 8, icon: "🍜", name: "Pancit", color: "#3f1e00", span: "" },
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [reservationSent, setReservationSent] = useState(false);
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();
    setReservationSent(true);
    setTimeout(() => setReservationSent(false), 5000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="min-h-screen selection:bg-brand-accent selection:text-white">
      {/* Announcement Bar */}
      <AnimatePresence>
        {isAnnouncementVisible && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-brand-accent text-brand-light py-2.5 px-4 text-center text-sm relative z-[1100]"
          >
            <span>🎉 Now accepting bookings for private events & fiestas! Call <a href="tel:+63495550192" className="underline font-bold text-brand-gold hover:text-white">(049) 555-0192</a></span>
            <button onClick={() => setIsAnnouncementVisible(false)} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-black/10 rounded-full transition-colors">
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-300 px-6 lg:px-12 py-4 flex items-center justify-between ${isScrolled ? 'bg-brand-dark/95 backdrop-blur shadow-xl py-3' : 'bg-transparent'}`}>
        <h1 
          className="text-3xl font-display font-bold text-brand-gold cursor-pointer" 
          onClick={() => scrollToSection('home')}
        >
          Pacundo's
        </h1>

        <div className="hidden lg:flex items-center gap-10">
          {['Home', 'Menu', 'About', 'Gallery', 'Reservations', 'Contact'].map((item) => (
            <button 
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-brand-light font-medium hover:text-brand-gold transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
          <button 
            onClick={() => scrollToSection('reservations')}
            className="bg-brand-accent hover:bg-transparent hover:text-brand-accent border-2 border-brand-accent px-6 py-2 rounded font-bold text-white transition-all duration-300 uppercase tracking-wider text-sm"
          >
            Book a Table
          </button>
        </div>

        <button 
          className="lg:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={32} /> : <MenuIcon size={32} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-brand-dark z-[999] flex flex-col items-center justify-center gap-8 lg:hidden"
          >
            {['Home', 'Menu', 'About', 'Gallery', 'Reservations', 'Contact'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-4xl font-display text-white hover:text-brand-gold transition-colors"
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection('reservations')}
              className="bg-brand-accent text-white px-8 py-3 rounded-full text-xl font-bold font-display"
            >
              Book a Table
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section id="home" className="relative h-screen flex flex-col items-center justify-center text-center px-6 bg-hero-pattern overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl z-10"
          >
            <h1 className="text-5xl lg:text-7xl font-display font-bold text-brand-gold mb-6 drop-shadow-2xl">
              Authentic Filipino Flavors, <br className="hidden lg:block" /> Straight from the Heart
            </h1>
            <p className="text-xl lg:text-2xl text-brand-light/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Family recipes, lovingly prepared. Dine in, celebrate your milestones, or take the taste of home with you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={() => scrollToSection('menu')}
                className="w-full sm:w-auto bg-brand-accent hover:bg-transparent hover:text-brand-accent border-2 border-brand-accent px-10 py-4 rounded font-bold text-white transition-all duration-300 uppercase tracking-widest"
              >
                View Our Menu
              </button>
              <button 
                onClick={() => scrollToSection('reservations')}
                className="w-full sm:w-auto bg-transparent border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-dark px-10 py-4 rounded font-bold transition-all duration-300 uppercase tracking-widest"
              >
                Book a Table
              </button>
            </div>
          </motion.div>
          <div className="absolute bottom-0 left-0 w-full h-24 bg-brand-dark" style={{ clipPath: 'ellipse(120% 100% at 50% 100%)' }}></div>
        </section>

        {/* Featured Dishes */}
        <section id="menu" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-brand-gold mb-4 uppercase tracking-tighter">From Our Kitchen</h2>
            <div className="w-24 h-1 bg-brand-accent mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MENU_ITEMS.map((dish, i) => (
              <motion.div 
                key={dish.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-brand-card p-8 rounded-xl shadow-2xl border border-brand-gold/10 relative overflow-hidden group"
              >
                <div className="absolute -top-1 -left-1 -right-1 -bottom-1 bg-gradient-to-br from-brand-gold to-brand-accent opacity-0 group-hover:opacity-20 transition-opacity blur-lg -z-10"></div>
                <div className="text-5xl mb-6">{dish.icon}</div>
                <h3 className="text-2xl font-display font-bold text-brand-gold mb-3">{dish.name}</h3>
                <p className="text-brand-light/70 mb-6 min-h-[60px] leading-relaxed">{dish.desc}</p>
                <span className="text-2xl font-display font-bold text-brand-accent">{dish.price}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="bg-brand-gold hover:bg-transparent border-2 border-brand-gold text-brand-dark hover:text-brand-gold px-12 py-4 rounded font-bold transition-all duration-300 uppercase tracking-widest">
              View Full Menu
            </button>
          </div>
        </section>

        {/* Value Props */}
        <section className="bg-brand-card py-20 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Clock className="text-brand-gold h-10 w-10 mb-4" />, text: "Family Recipes Since 1998" },
              { icon: <Leaf className="text-brand-gold h-10 w-10 mb-4" />, text: "Fresh, Local Ingredients" },
              { icon: <PartyPopper className="text-brand-gold h-10 w-10 mb-4" />, text: "Private Events & Catering" },
              { icon: <Users className="text-brand-gold h-10 w-10 mb-4" />, text: "4.9 Stars Average Guest Rating" },
            ].map((prop, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-brand-dark/50 p-10 rounded-lg flex flex-col items-center text-center border border-brand-gold/10 shadow-inner"
              >
                {prop.icon}
                <h3 className="text-lg font-bold text-brand-light">{prop.text}</h3>
              </motion.div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 lg:px-12 bg-brand-dark overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 space-y-8"
            >
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-brand-gold">Our Story</h2>
              <div className="space-y-6 text-lg text-brand-light/80 leading-relaxed font-light">
                <p>
                  Pacundo's was born from a simple dream — to bring the soul of Filipino home cooking to every table. Founded in 1998 by the Pacundo family, our recipes have been passed down through three generations.
                </p>
                <blockquote className="border-l-4 border-brand-accent pl-8 py-4 my-10 italic text-2xl font-display text-brand-gold leading-snug">
                  "More than a meal, it's a taste of home. Every bite tells a story of family and heritage."
                </blockquote>
                <p>
                  We believe in sharing the warmth of Filipino hospitality and the richness of our culinary heritage. Come, be part of our family, and experience the true taste of the Philippines.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-1 w-full relative group"
            >
              <div className="aspect-square bg-brand-card rounded-2xl relative overflow-hidden shadow-2xl border-2 border-brand-accent/20">
                <div className="absolute inset-4 border border-brand-accent/30 rounded-xl"></div>
                <div className="absolute inset-0 bg-hero-pattern opacity-20 group-hover:rotate-12 transition-transform duration-1000"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 border-4 border-brand-gold rounded-full flex items-center justify-center animate-pulse">
                    <Utensils size={40} className="text-brand-gold" />
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-accent opacity-10 rounded-full blur-3xl -z-10"></div>
            </motion.div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 px-6 bg-brand-card/30">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-center text-brand-gold mb-16">What Our Guests Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t, i) => (
                <motion.div 
                  key={t.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-brand-card p-10 rounded-xl border-t-8 border-brand-accent shadow-xl flex flex-col h-full"
                >
                  <div className="flex gap-1 mb-6">
                    {[1, 2, 3, 4, 5].map(star => <Star key={star} size={18} fill="currentColor" className="text-brand-gold" />)}
                  </div>
                  <p className="text-xl font-display italic text-brand-light mb-8 flex-grow leading-relaxed">"{t.text}"</p>
                  <div>
                    <h4 className="font-bold text-brand-accent">{t.author}</h4>
                    <span className="text-sm text-brand-light/50">{t.role}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Reservations */}
        <section id="reservations" className="py-24 px-6 lg:px-12 bg-brand-dark">
          <div className="max-w-3xl mx-auto bg-brand-card p-8 lg:p-16 rounded-3xl shadow-2xl border-t-8 border-brand-gold relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-center text-brand-gold mb-10">Reserve Your Table</h2>
              <form onSubmit={handleReservation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold uppercase tracking-widest text-brand-light/70 mb-2">Full Name</label>
                    <input type="text" required className="w-full bg-brand-dark border border-brand-gold/20 rounded p-4 focus:outline-none focus:border-brand-gold transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold uppercase tracking-widest text-brand-light/70 mb-2">Email Address</label>
                    <input type="email" required className="w-full bg-brand-dark border border-brand-gold/20 rounded p-4 focus:outline-none focus:border-brand-gold transition-colors" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold uppercase tracking-widest text-brand-light/70 mb-2">Phone</label>
                    <input type="tel" required className="w-full bg-brand-dark border border-brand-gold/20 rounded p-4 focus:outline-none focus:border-brand-gold transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold uppercase tracking-widest text-brand-light/70 mb-2">Guests</label>
                    <input type="number" min="1" max="20" defaultValue="2" required className="w-full bg-brand-dark border border-brand-gold/20 rounded p-4 focus:outline-none focus:border-brand-gold transition-colors" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold uppercase tracking-widest text-brand-light/70 mb-2">Date</label>
                    <input type="date" required className="w-full bg-brand-dark border border-brand-gold/20 rounded p-4 focus:outline-none focus:border-brand-gold transition-colors [color-scheme:dark]" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold uppercase tracking-widest text-brand-light/70 mb-2">Time</label>
                    <select required className="w-full bg-brand-dark border border-brand-gold/20 rounded p-4 focus:outline-none focus:border-brand-gold transition-colors">
                      <option value="">Select Time</option>
                      <option>11:00 AM</option>
                      <option>12:00 PM</option>
                      <option>1:00 PM</option>
                      <option>6:00 PM</option>
                      <option>7:00 PM</option>
                      <option>8:00 PM</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold uppercase tracking-widest text-brand-light/70 mb-2">Special Requests</label>
                  <textarea rows={4} className="w-full bg-brand-dark border border-brand-gold/20 rounded p-4 focus:outline-none focus:border-brand-gold transition-colors resize-none" placeholder="Allergies, seating preferences..."></textarea>
                </div>
                <button type="submit" className="w-full bg-brand-accent py-5 rounded-lg text-xl font-display font-bold hover:scale-[1.02] active:scale-[0.98] transition-transform">
                  Confirm Reservation
                </button>
              </form>
              
              <AnimatePresence>
                {reservationSent && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 text-center text-brand-gold font-bold text-lg"
                  >
                    🚀 Thank you! We'll confirm your booking shortly.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-center text-brand-gold mb-16">A Taste of Experience</h2>
          <div className="masonry-grid">
            {GALLERY_ITEMS.map((item, i) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`${item.span} bg-brand-card rounded-xl shadow-lg relative overflow-hidden cursor-pointer group`}
                style={{ backgroundColor: item.color }}
              >
                <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-40 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500">
                  {item.icon}
                </div>
                <div className="absolute inset-0 bg-brand-dark/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-2xl font-display text-white font-bold">{item.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24 px-6 lg:px-12 bg-brand-card/50">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1 space-y-10">
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-brand-gold">Get In Touch</h2>
              <div className="space-y-6">
                <div className="flex items-center gap-6 group">
                  <div className="p-4 bg-brand-accent/10 rounded-full group-hover:bg-brand-accent transition-colors">
                    <MapPin className="text-brand-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Visit Us</h4>
                    <p className="text-brand-light/60">123 Rizal Street, Brgy. Parian, Calamba, Laguna</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="p-4 bg-brand-accent/10 rounded-full group-hover:bg-brand-accent transition-colors">
                    <Phone className="text-brand-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Call Us</h4>
                    <p className="text-brand-light/60">(049) 555-0192</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="p-4 bg-brand-accent/10 rounded-full group-hover:bg-brand-accent transition-colors">
                    <Mail className="text-brand-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Email Us</h4>
                    <p className="text-brand-light/60">hello@pacundos.com</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <a href="#" className="p-3 bg-brand-dark rounded-full text-brand-gold hover:bg-brand-gold hover:text-brand-dark transition-all duration-300">
                  <Facebook size={24} />
                </a>
                <a href="#" className="p-3 bg-brand-dark rounded-full text-brand-gold hover:bg-brand-gold hover:text-brand-dark transition-all duration-300">
                  <Instagram size={24} />
                </a>
              </div>
            </div>
            
            <div className="flex-1 w-full h-[450px] bg-brand-dark rounded-2xl border-2 border-brand-accent shadow-2xl flex items-center justify-center text-center p-8 bg-hero-pattern">
              <div>
                <MapPin className="mx-auto mb-6 h-16 w-16 text-brand-gold opacity-50" />
                <h3 className="text-3xl font-display text-white mb-2">Pacundo's Calamba</h3>
                <p className="text-brand-light/50">Google Maps Integration Placeholder</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-brand-dark py-12 px-6 border-t border-brand-gold/10 text-center">
        <h3 className="text-4xl font-display font-bold text-brand-gold mb-2">Pacundo's</h3>
        <p className="text-brand-accent uppercase tracking-[0.2em] text-xs font-bold mb-10">Since 1998 • Authentic Filipino Cuisine</p>
        
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-12">
          {['Home', 'Menu', 'About', 'Gallery', 'Reservations', 'Contact'].map(item => (
            <button key={item} onClick={() => scrollToSection(item.toLowerCase())} className="text-brand-light/60 hover:text-brand-gold transition-colors text-sm uppercase font-bold tracking-widest">{item}</button>
          ))}
        </div>
        
        <p className="text-brand-light/30 text-xs">© {new Date().getFullYear()} Pacundo's Authentic Filipino Restaurant. All rights reserved.</p>
      </footer>

      {/* Floating Action Button for Mobile */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => scrollToSection('reservations')}
        className="fixed bottom-8 right-8 z-[900] bg-brand-accent text-white py-4 px-8 rounded-full shadow-2xl font-bold uppercase tracking-widest lg:hidden"
      >
        Book Now
      </motion.button>
    </div>
  );
}
