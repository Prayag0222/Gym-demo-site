'use client';
import React, { useState, useEffect } from 'react';
// import Image from 'next/image'; // UNCOMMENT THIS IN YOUR NEXT.JS APP
import { 
  Dumbbell, 
  Activity, 
  Clock, 
  MapPin, 
  Menu, 
  X, 
  ArrowRight, 
  Check, 
  Flame, 
  Trophy,
  Play
} from 'lucide-react';

const Home = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-white overflow-x-hidden selection:bg-lime-500 selection:text-zinc-900">
      {/* Custom Styles for Animations */}
      <style>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(132, 204, 22, 0.2); }
          50% { box-shadow: 0 0 40px rgba(132, 204, 22, 0.5); }
        }
        @keyframes slide-right {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-fade-in { animation: fade-in-up 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .glass-nav {
          background: rgba(9, 9, 11, 0.8);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .text-outline {
          -webkit-text-stroke: 1px rgba(255,255,255,0.2);
          color: transparent;
        }
        .clip-slant {
          clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%);
        }
        .shimmer-effect {
          position: absolute;
          top: 0;
          left: 0;
          width: 50%;
          height: 100%;
          background: linear-gradient(to right, transparent, rgba(255,255,255,0.1), transparent);
          transform: skewX(-20deg) translateX(-150%);
          transition: transform 0.5s;
        }
        .group:hover .shimmer-effect {
          transform: skewX(-20deg) translateX(250%);
          transition: transform 0.7s;
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-1 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Flame className="text-lime-400 w-8 h-8 fill-current" />
            <span className="text-2xl font-black tracking-tighter uppercase italic">
              Iron<span className="text-lime-400">Forge</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['Classes', 'Trainers', 'Pricing', 'Locations'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm font-bold uppercase tracking-wider text-zinc-400 hover:text-white transition-colors"
              >
                {item}
              </button>
            ))}
            <button className="px-6 py-2 bg-lime-400 text-zinc-950 font-black uppercase tracking-wide skew-x-[-10deg] hover:bg-white transition-colors">
              <span className="skew-x-[10deg] inline-block">Join Now</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white p-2">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-zinc-900 border-t border-zinc-800 p-6 flex flex-col gap-4 animate-fade-in">
             {['Classes', 'Trainers', 'Pricing', 'Locations'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-left text-xl font-bold text-zinc-400 hover:text-lime-400 uppercase"
              >
                {item}
              </button>
            ))}
            <button className="w-full py-4 bg-lime-400 text-zinc-950 font-bold uppercase">
              Start Free Trial
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-zinc-950/30 z-10"></div>
          
          {/* FOR NEXT.JS: Uncomment the Image component below and delete the <img> tag */}
          {/* <Image 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="Gym Background" 
            fill
            className="object-cover scale-105"
            priority
          /> 
          */}
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="Gym Background" 
            className="absolute inset-0 w-full h-full object-cover scale-105"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full pt-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-lime-400/30 bg-lime-400/10 rounded-full mb-6 backdrop-blur-sm animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse"></span>
              <span className="text-lime-400 text-sm font-bold tracking-wider uppercase">Open 24/7 in Downtown</span>
            </div>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase italic leading-[0.9] text-white mb-8 tracking-tighter">
              Defy <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-500">Your Limits</span>
            </h1>

            <p className="text-xl md:text-2xl text-zinc-300 max-w-xl mb-10 font-light leading-relaxed">
              Not just a gym. A sanctuary for the driven. Elite equipment, world-class coaching, and an atmosphere that demands progress.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <button className="group relative px-8 py-4 bg-lime-400 text-zinc-950 font-black uppercase tracking-wider text-lg overflow-hidden transition-transform hover:-translate-y-1">
                <div className="shimmer-effect"></div>
                <span className="relative z-10 flex items-center gap-2">
                  Start Free Trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              
              <button className="px-8 py-4 border border-zinc-700 text-white font-bold uppercase tracking-wider text-lg hover:bg-zinc-900 transition-colors flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play size={12} fill="currentColor" />
                </div>
                View Facility
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce text-zinc-500">
           <div className="w-6 h-10 border-2 border-zinc-500 rounded-full flex justify-center p-1">
             <div className="w-1 h-2 bg-lime-400 rounded-full"></div>
           </div>
        </div>
      </section>

      {/* Stats/Ticker */}
      <div className="bg-lime-400 text-zinc-950 py-4 overflow-hidden whitespace-nowrap border-y-4 border-zinc-950">
        <div className="inline-block animate-[slide-right_20s_linear_infinite]">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-2xl font-black italic uppercase mx-8">
              • No Pain No Gain • Train Hard • Live Strong
            </span>
          ))}
        </div>
      </div>

      {/* Classes Section */}
      <section id="classes" className="py-24 bg-zinc-950 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-lime-400 font-bold tracking-widest uppercase mb-2">Our Programs</h2>
              <h3 className="text-4xl md:text-5xl font-black uppercase italic text-white">Built for <span className="text-outline">Results</span></h3>
            </div>
            <p className="text-zinc-400 max-w-sm text-right md:text-left">
              From high-intensity interval training to meditative yoga, we have a class for every goal.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Power Lifting', img: 'https://images.unsplash.com/photo-1521804906057-1df8fdb718b7?auto=format&fit=crop&q=80&w=800', time: '50 Min' },
              { name: 'HIIT Cardio', img: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?auto=format&fit=crop&q=80&w=800', time: '30 Min' },
              { name: 'Boxing', img: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&q=80&w=800', time: '45 Min' },
            ].map((cls, idx) => (
              <div key={idx} className="group relative h-[400px] overflow-hidden bg-zinc-900 border border-zinc-800 cursor-pointer">
                {/* FOR NEXT.JS: Uncomment Image below and remove img */}
                {/* <Image 
                  src={cls.img} 
                  alt={cls.name} 
                  fill
                  className="object-cover opacity-60 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700"
                /> 
                */}
                <img 
                  src={cls.img} 
                  alt={cls.name} 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="flex items-center gap-2 text-lime-400 mb-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                        <Clock size={16} /> <span className="text-sm font-bold uppercase">{cls.time}</span>
                      </div>
                      <h4 className="text-3xl font-black uppercase italic text-white group-hover:text-lime-400 transition-colors">{cls.name}</h4>
                    </div>
                    <div className="w-12 h-12 bg-lime-400 flex items-center justify-center text-zinc-950 -rotate-45 group-hover:rotate-0 transition-transform duration-300">
                      <ArrowRight size={24} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-zinc-900 clip-slant">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 translate-y-12">
                   <div className="bg-zinc-800 p-6 h-64 flex flex-col justify-between border-t-4 border-lime-400 hover:bg-zinc-700 transition-colors">
                      <Dumbbell className="text-white w-10 h-10" />
                      <span className="text-xl font-bold uppercase">Pro-Grade Equipment</span>
                   </div>
                   <div className="bg-zinc-800 p-6 h-64 flex flex-col justify-between border-t-4 border-zinc-600 hover:bg-zinc-700 transition-colors">
                      <Activity className="text-white w-10 h-10" />
                      <span className="text-xl font-bold uppercase">Track Performance</span>
                   </div>
                </div>
                <div className="space-y-4">
                   <div className="bg-zinc-800 p-6 h-64 flex flex-col justify-between border-t-4 border-zinc-600 hover:bg-zinc-700 transition-colors">
                      <Trophy className="text-white w-10 h-10" />
                      <span className="text-xl font-bold uppercase">Certified Trainers</span>
                   </div>
                   <div className="bg-zinc-800 p-6 h-64 flex flex-col justify-between border-t-4 border-lime-400 hover:bg-zinc-700 transition-colors">
                      <Clock className="text-white w-10 h-10" />
                      <span className="text-xl font-bold uppercase">Open 24/7 Access</span>
                   </div>
                </div>
             </div>

             <div>
                <h2 className="text-5xl font-black uppercase italic leading-tight mb-6">
                  Why <span className="text-lime-400">IronForge</span> <br/>
                  Is Different
                </h2>
                <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                  We don&apos;t believe in mediocrity. Our facility is designed for those who refuse to settle. With biomechanically precise equipment and an environment that fuels intensity, you&apos;ll find everything you need to break barriers.
                </p>
                <ul className="space-y-4 mb-10">
                  {['Free 1-on-1 Induction Session', 'Nutritional Guidance Included', 'Premium Locker Rooms & Saunas'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-white font-medium">
                      <div className="w-6 h-6 rounded-full bg-lime-400/20 text-lime-400 flex items-center justify-center">
                        <Check size={14} strokeWidth={3} />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="text-lime-400 font-bold uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2">
                  Learn More About Us <ArrowRight size={18} />
                </button>
             </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase italic text-white mb-4">Membership <span className="text-lime-400">Plans</span></h2>
            <p className="text-zinc-500">No hidden fees. Cancel anytime.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
            {/* Basic */}
            <div className="bg-zinc-900 p-8 border border-zinc-800 text-zinc-400">
              <h3 className="text-xl font-bold text-white uppercase mb-2">Day Pass</h3>
              <div className="text-3xl font-black text-white mb-6">$15<span className="text-sm font-normal text-zinc-500">/day</span></div>
              <ul className="space-y-3 text-sm mb-8">
                <li className="flex gap-2"><Check size={16} /> Gym Access</li>
                <li className="flex gap-2"><Check size={16} /> Locker Access</li>
              </ul>
              <button className="w-full py-3 border border-zinc-700 text-white font-bold uppercase hover:bg-zinc-800 transition-colors">Select</button>
            </div>

            {/* Pro - Highlighted */}
            <div className="bg-zinc-900 p-8 border-2 border-lime-400 relative transform md:scale-110 shadow-[0_0_30px_rgba(132,204,22,0.15)] z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-lime-400 text-zinc-950 text-xs font-black uppercase py-1 px-3 tracking-widest">
                Most Popular
              </div>
              <h3 className="text-xl font-bold text-white uppercase mb-2">Monthly Pro</h3>
              <div className="text-4xl font-black text-white mb-6">$49<span className="text-sm font-normal text-zinc-500">/mo</span></div>
              <ul className="space-y-3 text-sm mb-8 text-white">
                <li className="flex gap-2 text-lime-400"><Check size={16} /> 24/7 Access</li>
                <li className="flex gap-2 text-lime-400"><Check size={16} /> All Classes Included</li>
                <li className="flex gap-2 text-lime-400"><Check size={16} /> Guest Pass (1/mo)</li>
                <li className="flex gap-2 text-lime-400"><Check size={16} /> Free Saunas</li>
              </ul>
              <button className="w-full py-3 bg-lime-400 text-zinc-950 font-black uppercase hover:bg-white transition-colors">Join Now</button>
            </div>

            {/* Elite */}
            <div className="bg-zinc-900 p-8 border border-zinc-800 text-zinc-400">
              <h3 className="text-xl font-bold text-white uppercase mb-2">Annual Elite</h3>
              <div className="text-3xl font-black text-white mb-6">$499<span className="text-sm font-normal text-zinc-500">/yr</span></div>
              <ul className="space-y-3 text-sm mb-8">
                <li className="flex gap-2"><Check size={16} /> All Pro Benefits</li>
                <li className="flex gap-2"><Check size={16} /> Personal Training (2x)</li>
                <li className="flex gap-2"><Check size={16} /> Merchandise Pack</li>
              </ul>
              <button className="w-full py-3 border border-zinc-700 text-white font-bold uppercase hover:bg-zinc-800 transition-colors">Select</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-lime-400 relative overflow-hidden">
         <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
               <h2 className="text-4xl md:text-6xl font-black uppercase italic text-zinc-950 mb-2">Don&apos;t Think. Start.</h2>
               <p className="text-zinc-800 font-medium text-lg">Your first session is on the house. No strings attached.</p>
            </div>
            <button className="bg-zinc-950 text-white px-10 py-5 font-black uppercase text-xl hover:scale-105 transition-transform shadow-2xl">
               Claim Free Pass
            </button>
         </div>
         {/* Decorative huge text bg */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-black opacity-5 whitespace-nowrap pointer-events-none uppercase italic">
            IronForge
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-1 mb-6">
                 <Flame className="text-lime-400 w-6 h-6 fill-current" />
                 <span className="text-xl font-black uppercase italic text-white">IronForge</span>
              </div>
              <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                Forging elite physiques and unshakeable mindsets since 2014. Join the movement.
              </p>
              <div className="flex gap-4">
                 {[1,2,3].map(i => (
                    <div key={i} className="w-10 h-10 bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-lime-400 hover:text-zinc-950 transition-colors cursor-pointer">
                       <span className="text-xs">IG</span>
                    </div>
                 ))}
              </div>
            </div>
            
            <div>
               <h4 className="text-white font-bold uppercase tracking-widest mb-6">Gym</h4>
               <ul className="space-y-3 text-zinc-500 text-sm">
                  <li className="hover:text-lime-400 cursor-pointer">About Us</li>
                  <li className="hover:text-lime-400 cursor-pointer">Careers</li>
                  <li className="hover:text-lime-400 cursor-pointer">Press</li>
                  <li className="hover:text-lime-400 cursor-pointer">Contact</li>
               </ul>
            </div>
            
            <div>
               <h4 className="text-white font-bold uppercase tracking-widest mb-6">Classes</h4>
               <ul className="space-y-3 text-zinc-500 text-sm">
                  <li className="hover:text-lime-400 cursor-pointer">Schedule</li>
                  <li className="hover:text-lime-400 cursor-pointer">Trainers</li>
                  <li className="hover:text-lime-400 cursor-pointer">Pricing Plans</li>
                  <li className="hover:text-lime-400 cursor-pointer">Private Coaching</li>
               </ul>
            </div>

            <div>
               <h4 className="text-white font-bold uppercase tracking-widest mb-6">Visit Us</h4>
               <div className="space-y-4 text-zinc-500 text-sm">
                  <div className="flex gap-3">
                     <MapPin size={18} className="text-lime-400 shrink-0" />
                     <p>124 Iron Street, Metro District<br/>New York, NY 10012</p>
                  </div>
                  <div className="flex gap-3">
                     <Clock size={18} className="text-lime-400 shrink-0" />
                     <p>Mon - Sun: 24 Hours</p>
                  </div>
               </div>
            </div>
          </div>
          
          <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center text-zinc-600 text-xs uppercase tracking-wide">
             <p>© 2024 IronForge Fitness. All rights reserved.</p>
             <div className="flex gap-6 mt-4 md:mt-0">
                <span className="hover:text-white cursor-pointer">Privacy Policy</span>
                <span className="hover:text-white cursor-pointer">Terms of Service</span>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;