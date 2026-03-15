"use client";

import * as React from "react";
import { 
  BrainCircuit, 
  Database, 
  LineChart, 
  ArrowRight, 
  Zap, 
  Network, 
  Microscope, 
  Activity, 
  Wrench,
  Target,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function HevaLabsPage() {
  const lifecycle = [
    { 
      name: "Data", 
      icon: <Database className="h-6 w-6" />, 
      desc: "Unified EHR & Claims",
      color: "text-secondary",
      bg: "bg-secondary/10"
    },
    { 
      name: "Model", 
      icon: <BrainCircuit className="h-6 w-6" />, 
      desc: "Proprietary AI Engine",
      color: "text-accent",
      bg: "bg-accent/10"
    },
    { 
      name: "Insight", 
      icon: <LineChart className="h-6 w-6" />, 
      desc: "Predictive Analytics",
      color: "text-secondary",
      bg: "bg-secondary/10"
    },
    { 
      name: "Decision", 
      icon: <Target className="h-6 w-6" />, 
      desc: "Strategic Alignment",
      color: "text-accent",
      bg: "bg-accent/10"
    },
    { 
      name: "Impact", 
      icon: <Activity className="h-6 w-6" />, 
      desc: "Improved Outcomes",
      color: "text-secondary",
      bg: "bg-secondary/10"
    },
  ];

  const services = [
    { title: "Predictive Modeling", desc: "Forecasting patient trajectories and disease progression using ML.", icon: <LineChart className="h-6 w-6" /> },
    { title: "AI-Driven Literature Mining", desc: "Automated evidence synthesis and gap analysis from global records.", icon: <Microscope className="h-6 w-6" /> },
    { title: "Economic Simulation Engines", desc: "Dynamic cost-effectiveness and budget impact forecasting.", icon: <Zap className="h-6 w-6" /> },
    { title: "Clinical Data Analytics", desc: "Deep analysis of EHR, claims, and clinical trial data.", icon: <Database className="h-6 w-6" /> },
    { title: "Evidence Automation Tools", desc: "Streamlining systematic reviews and HTA-ready dossiers.", icon: <Wrench className="h-6 w-6" /> },
    { title: "ML for Outcomes Research", desc: "Applying advanced algorithms to identify real-world value.", icon: <Network className="h-6 w-6" /> },
  ];

  return (
    <div className="pt-20 bg-background">
      {/* Hero Section */}
      <section className="py-32 border-b border-slate-100 hero-grid relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="inline-block border border-secondary/20 bg-secondary/5 px-4 py-1.5 rounded-sm animate-fade-in">
              <span className="text-[10px] font-bold tracking-[0.25em] text-secondary uppercase">
                HEVA LABS™
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline leading-tight tracking-tight text-slate-900 animate-fade-in [animation-delay:200ms]">
              AI. Analytics. <br />
              <span className="text-secondary italic">Actionable Intelligence.</span>
            </h1>
            <p className="text-xl text-slate-600 font-light leading-relaxed animate-fade-in [animation-delay:400ms]">
              Applying proprietary AI engines and advanced machine learning to accelerate research efficiency, evidence synthesis, and healthcare intelligence.
            </p>
            <div className="w-24 h-1 bg-secondary mx-auto mt-8 opacity-50"></div>
          </div>
        </div>
      </section>

      {/* Creative Intelligence Lifecycle Infographic */}
      <section className="py-32 bg-slate-50 border-b border-slate-100 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mb-24 space-y-6">
            <h2 className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase">The HEVA Labs™ Framework</h2>
            <h1 className="text-4xl md:text-5xl font-headline tracking-tight text-slate-900">
              Intelligence Lifecycle
            </h1>
            <div className="w-12 h-1 bg-secondary"></div>
          </div>
          
          <div className="relative">
            {/* Animated Connection Path for Desktop */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-slate-200 -translate-y-1/2 z-0">
               <div className="absolute inset-0 bg-gradient-to-r from-secondary/0 via-secondary to-secondary/0 animate-[shimmer_3s_infinite]" style={{ backgroundSize: '200% 100%' }} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-4 relative z-10">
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

                  {/* Mobile/Tablet Arrow */}
                  {idx < lifecycle.length - 1 && (
                    <div className="lg:hidden mt-8 text-slate-200 animate-pulse">
                      <ChevronRight className="h-6 w-6 rotate-90 md:rotate-0" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mb-24 space-y-6">
            <h2 className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase">Capabilities</h2>
            <h1 className="text-4xl md:text-5xl font-headline tracking-tight text-slate-900">
              HEVA Labs™ Services
            </h1>
            <div className="w-12 h-1 bg-secondary mb-8"></div>
            <p className="text-slate-600 text-lg font-light leading-relaxed max-w-2xl">
              From automated literature synthesis to complex real-world evidence analytics, our proprietary engines are designed to bridge the gap between clinical data and strategic decisions.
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
                  Technical Overview <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
