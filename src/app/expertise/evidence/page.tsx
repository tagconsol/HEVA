"use client";

import * as React from "react";
import { 
  Search, 
  LineChart, 
  FileText, 
  Globe, 
  ArrowRight, 
  Database,
  ShieldCheck,
  TrendingUp,
  FileSearch,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Zap,
  Layers
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function EvidencePage() {
  const lifecycle = [
    { 
      name: "Clinical Evidence", 
      icon: <Database className="h-6 w-6" />, 
      desc: "Robust Data Foundations",
      color: "text-accent",
      bg: "bg-accent/10"
    },
    { 
      name: "Comparative Effectiveness", 
      icon: <Layers className="h-6 w-6" />, 
      desc: "Evidence Synthesis & NMA",
      color: "text-secondary",
      bg: "bg-secondary/10"
    },
    { 
      name: "Economic Evaluation", 
      icon: <LineChart className="h-6 w-6" />, 
      desc: "CEA & BIM Modeling",
      color: "text-accent",
      bg: "bg-accent/10"
    },
    { 
      name: "Value Communication", 
      icon: <FileText className="h-6 w-6" />, 
      desc: "HTA & Global Dossiers",
      color: "text-secondary",
      bg: "bg-secondary/10"
    }
  ];

  const capabilities = [
    { title: "Systematic Literature Reviews (SLR)", desc: "Gold-standard synthesis to map the clinical and economic landscape.", icon: <Search className="h-6 w-6" /> },
    { title: "Living SLRs", desc: "Real-time evidence updates to maintain strategy in fast-moving therapeutic areas.", icon: <Zap className="h-6 w-6" /> },
    { title: "Network Meta-Analysis (NMA)", desc: "Frequentist and Bayesian frameworks for comparative effectiveness.", icon: <Layers className="h-6 w-6" /> },
    { title: "Bayesian Models", desc: "Advanced statistical modeling to incorporate prior knowledge into evidence.", icon: <TrendingUp className="h-6 w-6" /> },
    { title: "Cost-Effectiveness Analysis (CEA)", desc: "Rigorous economic evaluations demonstrating long-term product value.", icon: <LineChart className="h-6 w-6" /> },
    { title: "Budget Impact Models (BIM)", desc: "Transparent, payer-ready models for global and local engagement.", icon: <ShieldCheck className="h-6 w-6" /> },
    { title: "Real-World Evidence Studies", desc: "Analysis of EHR, claims, and registries to reflect actual clinical practice.", icon: <Globe className="h-6 w-6" /> },
    { title: "Value Dossiers", desc: "Developing Global Value Dossiers (GVD) that translate science into story.", icon: <FileSearch className="h-6 w-6" /> },
    { title: "HTA Submissions", desc: "End-to-end strategic and technical support for global HTA bodies.", icon: <ClipboardCheck className="h-6 w-6" /> },
  ];

  return (
    <div className="pt-20 bg-background">
      {/* Hero Section */}
      <section className="py-32 border-b border-slate-100 hero-grid relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="inline-block border border-accent/20 bg-accent/5 px-4 py-1.5 rounded-sm animate-fade-in">
              <span className="text-[10px] font-bold tracking-[0.25em] text-accent uppercase">
                HEVA EVIDENCE™
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline leading-tight tracking-tight text-slate-900 animate-fade-in [animation-delay:200ms]">
              Transforming Data <br />
              <span className="text-accent italic">into Value.</span>
            </h1>
            <p className="text-xl text-slate-600 font-light leading-relaxed animate-fade-in [animation-delay:400ms]">
              Generating robust health economics, outcomes research (HEOR), and real-world evidence to support value-based healthcare decisions globally.
            </p>
            <div className="w-24 h-1 bg-accent mx-auto mt-8 opacity-50"></div>
          </div>
        </div>
      </section>

      {/* Visual Flow Infographic */}
      <section className="py-32 bg-slate-50 border-b border-slate-100 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mb-24 space-y-6">
            <h2 className="text-[10px] font-bold tracking-[0.3em] text-accent uppercase">The Value Stream</h2>
            <h1 className="text-4xl md:text-5xl font-headline tracking-tight text-slate-900">
              Evidence Lifecycle
            </h1>
            <div className="w-12 h-1 bg-accent"></div>
          </div>
          
          <div className="relative">
            {/* Animated Connection Path */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-slate-200 -translate-y-1/2 z-0">
               <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent to-accent/0 animate-[shimmer_3s_infinite]" style={{ backgroundSize: '200% 100%' }} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-4 relative z-10">
              {lifecycle.map((step, idx) => (
                <div key={step.name} className="flex flex-col items-center group">
                  <div className="relative mb-8">
                    {/* Outer Glow Ring */}
                    <div className={cn(
                      "absolute -inset-4 rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-700",
                      idx % 2 === 0 ? "bg-accent" : "bg-secondary"
                    )} />
                    
                    {/* Node Circle */}
                    <div className={cn(
                      "w-24 h-24 rounded-full bg-white border border-slate-200 flex items-center justify-center transition-all duration-500 shadow-sm z-10 relative group-hover:scale-110 group-hover:border-transparent group-hover:shadow-xl",
                      idx % 2 === 0 ? "group-hover:bg-accent group-hover:text-white" : "group-hover:bg-secondary group-hover:text-white"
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
                    <h4 className="font-bold text-sm text-slate-900 uppercase tracking-[0.2em] group-hover:text-accent transition-colors duration-300">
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

      {/* Core Capabilities Grid */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mb-24 space-y-6">
            <h2 className="text-[10px] font-bold tracking-[0.3em] text-accent uppercase">Expertise</h2>
            <h1 className="text-4xl md:text-5xl font-headline tracking-tight text-slate-900">
              Core Capabilities
            </h1>
            <div className="w-12 h-1 bg-accent mb-8"></div>
            <p className="text-slate-600 text-lg font-light leading-relaxed max-w-2xl">
              From gold-standard literature synthesis to complex HTA submissions, our evidence solutions are designed to demonstrate the full clinical and economic value of innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-100">
            {capabilities.map((item) => (
              <div key={item.title} className="p-12 border-r border-b border-slate-100 hover:bg-slate-50/50 transition-all group relative overflow-hidden">
                {/* Subtle Background Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16 group-hover:bg-accent/10 transition-colors duration-500" />
                
                <div className="p-4 w-fit rounded-full bg-slate-50 border border-slate-100 text-slate-400 group-hover:bg-accent group-hover:text-white transition-all duration-500 mb-8 relative z-10">
                  {item.icon}
                </div>
                
                <h3 className="text-2xl font-headline font-bold text-slate-900 mb-4 tracking-tight group-hover:text-accent transition-colors relative z-10">
                  {item.title}
                </h3>
                
                <p className="text-sm text-slate-500 font-light leading-relaxed relative z-10">
                  {item.desc}
                </p>

                <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center gap-2 text-[10px] font-bold tracking-widest text-accent uppercase relative z-10">
                  Methodological Overview <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
