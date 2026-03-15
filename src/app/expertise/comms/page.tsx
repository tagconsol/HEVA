"use client";

import * as React from "react";
import { 
  PenTool, 
  BookOpen, 
  Layout, 
  Users, 
  FileSearch, 
  MessageSquare, 
  ArrowRight, 
  ChevronRight,
  Sparkles,
  Search,
  Target,
  Send
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function CommsPage() {
  const lifecycle = [
    { 
      name: "Insight", 
      icon: <Search className="h-6 w-6" />, 
      desc: "Evidence Assessment",
      color: "text-secondary",
      bg: "bg-secondary/10"
    },
    { 
      name: "Strategy", 
      icon: <Target className="h-6 w-6" />, 
      desc: "Publication Planning",
      color: "text-accent",
      bg: "bg-accent/10"
    },
    { 
      name: "Creation", 
      icon: <PenTool className="h-6 w-6" />, 
      desc: "High-Quality Writing",
      color: "text-secondary",
      bg: "bg-secondary/10"
    },
    { 
      name: "Engagement", 
      icon: <Send className="h-6 w-6" />, 
      desc: "Stakeholder Influence",
      color: "text-accent",
      bg: "bg-accent/10"
    }
  ];

  const services = [
    { 
      title: "Medical Writing", 
      desc: "High-quality manuscripts, abstracts, and posters for peer-reviewed journals and global congresses.", 
      icon: <PenTool className="h-6 w-6" /> 
    },
    { 
      title: "Publication Strategy", 
      desc: "Multi-year strategic roadmaps for evidence dissemination across therapeutic lifecycles.", 
      icon: <BookOpen className="h-6 w-6" /> 
    },
    { 
      title: "Scientific Slide Decks", 
      desc: "Engaging visual narratives for medical affairs, KOL engagement, and internal stakeholder education.", 
      icon: <Layout className="h-6 w-6" /> 
    },
    { 
      title: "Advisory Board Materials", 
      desc: "Data-rich, scientifically rigorous content to facilitate high-level expert consultation and insight.", 
      icon: <Users className="h-6 w-6" /> 
    },
    { 
      title: "Congress Coverage", 
      desc: "Comprehensive reporting and strategic analysis of key updates from global medical meetings.", 
      icon: <FileSearch className="h-6 w-6" /> 
    },
    { 
      title: "Scientific Storytelling", 
      desc: "Translating complex data into clear, value-based narratives that resonate with diverse audiences.", 
      icon: <MessageSquare className="h-6 w-6" /> 
    },
  ];

  return (
    <div className="pt-20 bg-background">
      {/* Hero Section */}
      <section className="py-32 border-b border-slate-100 hero-grid relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="inline-block border border-secondary/20 bg-secondary/5 px-4 py-1.5 rounded-sm animate-fade-in">
              <span className="text-[10px] font-bold tracking-[0.25em] text-secondary uppercase">
                HEVA COMMS™
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline leading-tight tracking-tight text-slate-900 animate-fade-in [animation-delay:200ms]">
              Scientific Narratives <br />
              <span className="text-secondary italic">that Influence.</span>
            </h1>
            <p className="text-xl text-slate-600 font-light leading-relaxed animate-fade-in [animation-delay:400ms]">
              Developing clear, accurate, and impactful scientific narratives that communicate evidence with precision and credibility across the global healthcare landscape.
            </p>
            <div className="w-24 h-1 bg-secondary mx-auto mt-8 opacity-50"></div>
          </div>
        </div>
      </section>

      {/* Visual Flow Infographic */}
      <section className="py-32 bg-slate-50 border-b border-slate-100 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mb-24 space-y-6">
            <h2 className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase">The Narrative Lifecycle</h2>
            <h1 className="text-4xl md:text-5xl font-headline tracking-tight text-slate-900">
              Communication Stream
            </h1>
            <div className="w-12 h-1 bg-secondary"></div>
          </div>
          
          <div className="relative">
            {/* Animated Connection Path for Desktop */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-slate-200 -translate-y-1/2 z-0">
               <div className="absolute inset-0 bg-gradient-to-r from-secondary/0 via-secondary to-secondary/0 animate-[shimmer_3s_infinite]" style={{ backgroundSize: '200% 100%' }} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-4 relative z-10">
              {lifecycle.map((step, idx) => (
                <div key={step.name} className="flex flex-col items-center group">
                  <div className="relative mb-8">
                    {/* Outer Glow Ring */}
                    <div className={cn(
                      "absolute -inset-4 rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-700",
                      idx % 2 === 0 ? "bg-secondary" : "bg-accent"
                    )} />
                    
                    {/* Node Circle */}
                    <div className={cn(
                      "w-24 h-24 rounded-full bg-white border border-slate-200 flex items-center justify-center transition-all duration-500 shadow-sm z-10 relative group-hover:scale-110 group-hover:border-transparent group-hover:shadow-xl",
                      idx % 2 === 0 ? "group-hover:bg-secondary group-hover:text-white" : "group-hover:bg-accent group-hover:text-white"
                    )}>
                      <div className="transform group-hover:rotate-[360deg] transition-transform duration-1000">
                        {step.icon}
                      </div>
                    </div>

                    {/* Step Number Badge */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white z-20">
                      0{idx + 1}
                    </div>
                  </div>

                  <div className="text-center space-y-2">
                    <h4 className="font-bold text-sm text-slate-900 uppercase tracking-[0.2em] group-hover:text-secondary transition-colors duration-300">
                      {step.name}
                    </h4>
                    <p className="text-[10px] text-slate-500 uppercase tracking-tight leading-snug max-w-[140px] mx-auto font-medium">
                      {step.desc}
                    </p>
                  </div>

                  {/* Mobile/Tablet Connector */}
                  {idx < lifecycle.length - 1 && (
                    <div className="lg:hidden mt-8 text-slate-200">
                      <ChevronRight className="h-6 w-6 rotate-90 md:rotate-0" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mb-24 space-y-6">
            <h2 className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase">Expertise</h2>
            <h1 className="text-4xl md:text-5xl font-headline tracking-tight text-slate-900">
              HEVA Comms™ Services
            </h1>
            <div className="w-12 h-1 bg-secondary mb-8"></div>
            <p className="text-slate-600 text-lg font-light leading-relaxed max-w-2xl">
              We combine scientific rigor with strategic storytelling to deliver precision medical communications that resonate with healthcare providers, payers, and patient communities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-100">
            {services.map((service) => (
              <div key={service.title} className="p-12 border-r border-b border-slate-100 hover:bg-slate-50/50 transition-all group relative overflow-hidden">
                {/* Subtle Background Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -mr-16 -mt-16 group-hover:bg-secondary/10 transition-colors duration-500" />
                
                <div className="p-4 w-fit rounded-full bg-slate-50 border border-slate-100 text-slate-400 group-hover:bg-secondary group-hover:text-white transition-all duration-500 mb-8 relative z-10">
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-headline font-bold text-slate-900 mb-4 tracking-tight group-hover:text-secondary transition-colors relative z-10">
                  {service.title}
                </h3>
                
                <p className="text-sm text-slate-500 font-light leading-relaxed relative z-10">
                  {service.desc}
                </p>

                <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center gap-2 text-[10px] font-bold tracking-widest text-secondary uppercase relative z-10">
                  Strategic Overview <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
