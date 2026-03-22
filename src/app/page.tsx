"use client";
import { ArrowRight, MapPin, Mail, Phone, Facebook, Twitter, Linkedin, Instagram, Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <main className="min-h-screen bg-background relative overflow-hidden text-foreground">
      
      {/* Top Header Bar */}
      <div className="hidden lg:flex justify-between items-center py-2 px-8 bg-slate-900 border-b border-slate-800 text-xs text-slate-400">
        <div className="flex gap-6">
          <span className="flex items-center gap-2"><Phone className="w-3 h-3 text-accent" /> +91 98451 36478</span>
          <span className="flex items-center gap-2"><Mail className="w-3 h-3 text-accent" /> manojkumar07.sk@gmail.com</span>
          <span className="flex items-center gap-2"><MapPin className="w-3 h-3 text-accent" /> Viveknagar Post, Bangalore - 560047</span>
        </div>
        <div className="flex gap-4">
          <Facebook className="w-4 h-4 hover:text-accent cursor-pointer transition-colors" />
          <Twitter className="w-4 h-4 hover:text-accent cursor-pointer transition-colors" />
          <Linkedin className="w-4 h-4 hover:text-accent cursor-pointer transition-colors" />
          <Instagram className="w-4 h-4 hover:text-accent cursor-pointer transition-colors" />
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="text-3xl font-extrabold tracking-tighter flex items-center gap-4">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <span className="absolute text-[42px] font-serif text-blue-700 -translate-x-3 left-1">S</span>
              <span className="absolute text-[42px] font-serif text-blue-900 translate-x-3 right-1">K</span>
            </div>
            <span>SKM<span className="text-accent">.</span><span className="text-lg font-medium text-slate-400 ml-2 tracking-normal">Enterprises</span></span>
          </div>
          <div className="hidden md:flex gap-8 font-semibold text-sm">
            <a href="#" className="text-white hover:text-accent transition-colors">Home</a>
            <a href="#about" className="text-slate-300 hover:text-accent transition-colors">About Us</a>
            <a href="#services" className="text-slate-300 hover:text-accent transition-colors">Services</a>
            <a href="#projects" className="text-slate-300 hover:text-accent transition-colors">Projects</a>
            <a href="#team" className="text-slate-300 hover:text-accent transition-colors">Team</a>
          </div>
          <button className="hidden md:block bg-accent hover:bg-amber-600 text-white px-6 py-2.5 rounded text-sm font-bold transition-colors">
            Contact Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/hero_background_1774161613425.png" 
            alt="Modern Skyscraper underneath construction" 
            fill
            className="object-cover object-center opacity-40 mix-blend-overlay"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl animate-fade-in-up">
            <div className="inline-block px-4 py-2 mb-6 border border-accent/30 bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest rounded-full tracking-widest shadow-[0_0_15px_rgba(245,158,11,0.2)]">
              CIVIL WORK CONTRACTOR • IRON SCAFFOLDING FITTING & RENT
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-[1.1]">
              Engineering Your <br />
              <span className="text-accent">Dream Project</span>
            </h1>
            <p className="text-lg text-slate-300 mb-10 leading-relaxed border-l-4 border-accent pl-4">
              With 25 years of proven excellence, SKM Enterprises delivers unparalleled construction quality, from luxury custom villas to expansive commercial buildings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-primary hover:bg-slate-200 px-8 py-4 rounded font-bold transition-all duration-300 flex items-center justify-center gap-2 group">
                Our Services
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="glass-dark hover:bg-white/5 text-white px-8 py-4 rounded font-bold transition-all duration-300 flex items-center justify-center gap-2">
                <Play className="w-4 h-4 fill-current" /> Watch Video
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-20 px-6 -mt-10 max-w-7xl mx-auto">
        <div className="glass-dark rounded border border-slate-800 shadow-2xl p-8 md:p-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-x divide-slate-800/50">
            {[
               { val: "34+", label: "Machinery Tools" },
               { val: "76+", label: "Expert Workers" },
               { val: "25+", label: "Years Experience" },
               { val: "150+", label: "Projects Completed" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center justify-center">
                <span className="text-4xl md:text-5xl font-black text-white mb-2">{stat.val}</span>
                <span className="text-accent text-sm md:text-base uppercase tracking-widest font-semibold">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 relative group">
            <div className="relative h-[600px] w-full rounded-lg overflow-hidden border border-slate-800">
              <Image 
                src="/images/about_construction_1774161629937.png" 
                alt="Engineers planning" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 border-[10px] border-background/20 z-10" />
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-accent font-semibold tracking-widest uppercase mb-4 flex items-center gap-4">
              <span className="w-12 h-[2px] bg-accent inline-block" />
              Who We Are
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-8 leading-tight">
              Building The Future, <br/>Restoring The Past.
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              With over 25 years of steadfast experience in the construction industry, SKM Enterprises has established itself as a premier civil work contractor. We specialize in bringing architectural visions to life, constructing everything from highly intricate custom villas to expansive 1-to-6 story residential and commercial buildings.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed mb-10">
              Our mastery extends far beyond raw construction. We are renowned for executing spectacular home renovations, crafting breathtaking bespoke interiors, delivering flawless painting finishes, and providing robust iron scaffolding solutions. Every brick laid represents our commitment to absolute structural integrity and aesthetic perfection.
            </p>
            <button className="border-2 border-accent text-accent hover:bg-accent hover:text-primary px-8 py-4 rounded font-bold transition-all uppercase tracking-wider">
              Read Our History
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-900/50 border-y border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-accent font-semibold tracking-widest uppercase mb-4 flex items-center justify-center gap-4">
              <span className="w-12 h-[2px] bg-accent inline-block" /> Our Services <span className="w-12 h-[2px] bg-accent inline-block" />
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white">What We Build</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { img: "/images/service_villa_1774164032497.png", title: "Villas & Buildings", desc: "Expert construction of 1-to-6 story residential homes and ultra-luxury custom villas with modern architectural integrity." },
              { img: "/images/service_renovation_1774164049682.png", title: "Complete Renovations", desc: "Transforming and restoring existing structures with modern upgrades while maintaining their original historical value." },
              { img: "/images/service_interior_1774164070371.png", title: "Bespoke Interiors", desc: "Crafting beautiful, high-end interior spaces with premium woodwork, sophisticated layouts, and elegant luxury finishing." },
              { img: "/images/service_scaffolding_1774163117835.png", title: "Iron Scaffolding Work", desc: "Premium grade iron scaffolding installation ensuring maximum safety and structural support for all high-rise projects." },
              { img: "/images/service_fitting_1774163168295.png", title: "Fitting & Rent", desc: "Comprehensive rental services for top-tier heavy machinery, construction equipment, and precise site fittings." },
              { img: "/images/service_painting_1774163139061.png", title: "Painting Work", desc: "Professional interior and exterior painting services delivering flawless finishes and extreme weather durability." }
            ].map((srv, i) => (
              <div key={i} className="group bg-background border border-slate-800 rounded-lg hover:border-accent/50 transition-all duration-500 hover:-translate-y-2 overflow-hidden flex flex-col">
                <div className="relative h-64 w-full overflow-hidden">
                  <Image src={srv.img} alt={srv.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <h4 className="text-2xl font-bold text-white mb-4">{srv.title}</h4>
                  <p className="text-slate-400 leading-relaxed mb-8 flex-grow">{srv.desc}</p>
                  <div className="flex items-center text-white font-semibold text-sm group-hover:text-accent transition-all cursor-pointer">
                    READ MORE <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Area */}
      <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-accent font-semibold tracking-widest uppercase mb-4 flex items-center gap-4">
              <span className="w-12 h-[2px] bg-accent inline-block" /> Our Projects
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white">Featured Gallery</h3>
          </div>
          <div className="flex gap-4 mt-8 md:mt-0 overflow-x-auto pb-2 border-b border-slate-800">
            {["all", "interior", "recent", "big building"].map((tab) => (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap px-4 py-2 font-bold uppercase tracking-wider text-sm transition-colors ${activeTab === tab ? "text-accent border-b-2 border-accent" : "text-slate-500 hover:text-white"}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Project 1 */}
          <div className="group relative h-[400px] rounded-lg overflow-hidden cursor-pointer">
            <Image src="/images/project_luxury_1774161651296.png" alt="Luxury Home" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
            <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h4 className="text-accent font-bold tracking-widest uppercase mb-2">Residential</h4>
              <h3 className="text-3xl font-bold text-white">Modern Luxury Living</h3>
            </div>
            <div className="absolute top-8 right-8 w-12 h-12 bg-accent rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <ArrowRight className="w-6 h-6 text-primary" />
            </div>
          </div>

          {/* Project 2 */}
          <div className="group relative h-[400px] rounded-lg overflow-hidden cursor-pointer">
            <Image src="/images/project_commercial_1774161678906.png" alt="Commercial Building" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
            <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h4 className="text-accent font-bold tracking-widest uppercase mb-2">Commercial</h4>
              <h3 className="text-3xl font-bold text-white">Corporate Tower</h3>
            </div>
            <div className="absolute top-8 right-8 w-12 h-12 bg-accent rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <ArrowRight className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 bg-slate-900/50 border-y border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6">
           <div className="text-center mb-16">
            <h2 className="text-accent font-semibold tracking-widest uppercase mb-4 flex items-center justify-center gap-4">
              <span className="w-12 h-[2px] bg-accent inline-block" /> Our Team <span className="w-12 h-[2px] bg-accent inline-block" />
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white">Expert Engineers</h3>
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-12">
            {/* Founder */}
            <div className="bg-background rounded-lg border border-slate-800 p-12 text-center group hover:border-accent/50 transition-colors w-full md:w-1/3">
              <div className="w-24 h-24 mx-auto rounded-full bg-slate-900 border-2 border-slate-800 mb-6 flex items-center justify-center group-hover:border-accent transition-colors">
                 <span className="text-2xl font-bold text-slate-500 group-hover:text-white transition-colors">SK</span>
              </div>
              <span className="text-accent font-semibold text-sm uppercase tracking-widest block mb-3">Founder</span>
              <h3 className="text-3xl font-bold text-white mb-2">Shiva Kumar</h3>
              <p className="text-slate-500 text-sm">Visionary and Lead Executor</p>
            </div>

            {/* Co-Founder */}
            <div className="bg-background rounded-lg border border-slate-800 p-12 text-center group hover:border-accent/50 transition-colors w-full md:w-1/3">
              <div className="w-24 h-24 mx-auto rounded-full bg-slate-900 border-2 border-slate-800 mb-6 flex items-center justify-center group-hover:border-accent transition-colors">
                 <span className="text-2xl font-bold text-slate-500 group-hover:text-white transition-colors">MK</span>
              </div>
              <span className="text-accent font-semibold text-sm uppercase tracking-widest block mb-3">Co-Founder</span>
              <h3 className="text-3xl font-bold text-white mb-2">Manoj Kumar S</h3>
              <p className="text-slate-500 text-sm">Operations and Management</p>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-4xl font-extrabold text-white mb-6">SKM<span className="text-accent">.</span></h2>
            <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
              With over 25 years of legacy, SKM Enterprises is Bangalore&apos;s trusted civil work contractor, specializing in luxury villas, residential buildings, comprehensive renovations, premium interiors, and robust scaffolding solutions.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <div key={i} className="w-12 h-12 rounded bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-accent hover:border-accent transition-colors cursor-pointer text-white">
                  <Icon className="w-5 h-5" />
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-white text-xl mb-8">Navigation</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li className="hover:text-accent transition-colors cursor-pointer flex items-center gap-2"><ArrowRight className="w-4 h-4 text-accent" /> Home</li>
              <li className="hover:text-accent transition-colors cursor-pointer flex items-center gap-2"><ArrowRight className="w-4 h-4 text-accent" /> About Us</li>
              <li className="hover:text-accent transition-colors cursor-pointer flex items-center gap-2"><ArrowRight className="w-4 h-4 text-accent" /> Projects</li>
              <li className="hover:text-accent transition-colors cursor-pointer flex items-center gap-2"><ArrowRight className="w-4 h-4 text-accent" /> Services</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white text-xl mb-8">Contact Info</h4>
            <ul className="space-y-6 text-slate-400">
              <li className="flex gap-4 items-start">
                <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" />
                <span>No. 19, Sampangi Garden,<br/>Opp. to Infant Jesus Church,<br/>Viveknagar Post, Bangalore - 560047</span>
              </li>
              <li className="flex gap-4 items-start">
                <Phone className="w-6 h-6 text-accent shrink-0 mt-1" />
                <div className="flex flex-col">
                  <span className="text-slate-300 font-semibold mb-1">S. Manoj Kumar</span>
                  <span>+91 98451 36478</span>
                  <span className="mb-3">+91 94480 65483</span>
                  <span className="text-slate-300 font-semibold mb-1">Office</span>
                  <span>+91 70220 30005</span>
                </div>
              </li>
              <li className="flex gap-4 items-center">
                <Mail className="w-6 h-6 text-accent shrink-0" />
                <span>manojkumar07.sk@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 font-medium">
          <p>© 2026 SKM Enterprises. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
