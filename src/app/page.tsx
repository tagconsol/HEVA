"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { 
  BrainCircuit, 
  Dna, 
  MessageSquare, 
  Target, 
  ArrowRight, 
  Globe, 
  ShieldCheck, 
  FileText, 
  Zap, 
  LineChart, 
  Layers,
  Sparkles,
  X
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const TickerItems = () => (
  <div className="flex items-center gap-12 py-3 px-6 whitespace-nowrap">
    <span className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase">HEVA Evidence™ · RWE & HEOR</span>
    <span className="text-secondary opacity-30 text-xs">•</span>
    <span className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase">HEVA Comms™ · Scientific Strategy</span>
    <span className="text-secondary opacity-30 text-xs">•</span>
    <span className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase">HEVA Advisory™ · Medical Affairs</span>
    <span className="text-secondary opacity-30 text-xs">•</span>
    <span className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase">Network Meta-Analysis · Cost-Effectiveness</span>
    <span className="text-secondary opacity-30 text-xs">•</span>
    <span className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase">HTA-Ready Submissions · Value Dossiers</span>
    <span className="text-secondary opacity-30 text-xs">•</span>
  </div>
);

function MetricItem({ value, label }: { value: string; label: string }) {
  const [count, setCount] = React.useState(0);
  const numericValue = parseInt(value.replace(/\D/g, '')) || 0;
  const suffix = value.replace(/[0-9]/g, '');

  React.useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 2000;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * numericValue));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [numericValue]);

  return (
    <div className="flex flex-col items-center">
      <span className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold text-secondary">
        {count}{suffix}
      </span>
      <span className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase mt-4 text-center">
        {label}
      </span>
    </div>
  );
}

export default function Home() {
  const [activeNode, setActiveNode] = React.useState<number | null>(null);
  const [showHint, setShowHint] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setShowHint(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const ecosystemNodes = [
    { title: "AI", icon: <BrainCircuit className="h-6 w-6" />, desc: "Proprietary predictive engines.", angle: 0 },
    { title: "Evidence", icon: <Dna className="h-6 w-6" />, desc: "Gold-standard RWE & HEOR.", angle: 72 },
    { title: "Economics", icon: <LineChart className="h-6 w-6" />, desc: "Value-based modeling.", angle: 144 },
    { title: "Strategy", icon: <Target className="h-6 w-6" />, desc: "Strategic medical advisory.", angle: 216 },
    { title: "Communication", icon: <MessageSquare className="h-6 w-6" />, desc: "Impactful scientific narratives.", angle: 288 },
  ];

  const whyHeva = [
    {
      number: "01",
      title: "AI-Driven Analytics",
      description: "Harnessing proprietary AI engines to transform vast healthcare datasets into predictive, actionable intelligence.",
      icon: <Zap className="h-6 w-6" />
    },
    {
      number: "02",
      title: "Global Evidence Expertise",
      description: "Multidisciplinary teams delivering cross-market RWE and HEOR solutions with local ecosystem relevance.",
      icon: <Globe className="h-6 w-6" />
    },
    {
      number: "03",
      title: "Therapeutic Depth",
      description: "Deep clinical understanding across oncology, rare diseases, immunology, and complex chronic conditions.",
      icon: <ShieldCheck className="h-6 w-6" />
    },
    {
      number: "04",
      title: "Strategic Advisory",
      description: "Science-led consulting that bridges the gap between clinical evidence and commercial success.",
      icon: <Target className="h-6 w-6" />
    },
    {
      number: "05",
      title: "Regulatory-Ready Outputs",
      description: "Gold-standard deliverables designed to meet the rigorous demands of HTA and regulatory bodies.",
      icon: <FileText className="h-6 w-6" />
    }
  ];

  const industries = [
    { name: "Pharmaceutical", id: "pharma" },
    { name: "Biotechnology", id: "biotech" },
    { name: "MedTech", id: "medtech" },
    { name: "Healthcare Policy", id: "policy" },
    { name: "Academic Collaborations", id: "academic" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-slate-900">
      {/* Interactive Hint Popup */}
      {showHint && (
        <div className="hidden lg:block fixed bottom-12 right-12 z-50 animate-fade-in">
          <Card className="bg-slate-900 text-white border-secondary/30 shadow-2xl p-6 max-w-[280px] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-secondary" />
            <button 
              onClick={() => setShowHint(false)}
              className="absolute top-2 right-2 text-slate-500 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-start gap-4">
              <div className="bg-secondary/20 p-2 rounded-full">
                <Sparkles className="h-5 w-5 text-secondary animate-pulse" />
              </div>
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-secondary">Ecosystem Insight</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Explore how our integrated intelligence framework connects every facet of healthcare value.
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-32 pb-24 overflow-hidden hero-grid">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-4xl space-y-10">
            <div className="inline-block border border-secondary/20 bg-secondary/5 px-4 py-1.5 rounded-sm">
              <span className="text-[10px] font-bold tracking-[0.25em] text-secondary uppercase">
                Healthcare Evidence · Value · Advancement
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline leading-[1.1] tracking-tight text-slate-900">
              Advancing Healthcare <br />
              Through <br />
              <span className="text-secondary italic">Evidence, Intelligence</span> <br />
              & Innovation
            </h1>

            <p className="text-lg text-slate-600 max-w-lg leading-relaxed font-light">
              AI-powered health economics, real-world evidence, and strategic medical advisory solutions — built for the world's most complex healthcare decisions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/expertise/labs">
                <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white h-14 px-10 text-xs font-bold tracking-widest uppercase rounded-none">
                  Explore Our Expertise
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="h-14 px-10 text-xs font-bold tracking-widest uppercase rounded-none border-secondary/20 bg-secondary/5 text-slate-700 hover:bg-secondary/10">
                  Partner With HEVA
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scientific Orbital Graphic */}
        <div className="absolute top-1/2 right-[-15%] md:right-[-5%] -translate-y-1/2 w-[700px] h-[700px] lg:w-[850px] lg:h-[850px] pointer-events-none opacity-80">
          <svg viewBox="0 0 600 600" className="w-full h-full animate-spin-slow">
            {/* Extended Orbital Rings (8 Layers) */}
            <circle cx="300" cy="300" r="285" fill="none" stroke="#00A99D" strokeWidth="0.5" strokeDasharray="4 20" opacity="0.1" />
            <circle cx="300" cy="300" r="265" fill="none" stroke="#00A99D" strokeWidth="0.5" strokeDasharray="10 10" opacity="0.15" />
            <circle cx="300" cy="300" r="245" fill="none" stroke="#00A99D" strokeWidth="1" strokeDasharray="8 8" opacity="0.3" />
            <circle cx="300" cy="300" r="225" fill="none" stroke="#00A99D" strokeWidth="0.5" strokeDasharray="2 15" opacity="0.2" />
            <circle cx="300" cy="300" r="205" fill="none" stroke="#00A99D" strokeWidth="1" strokeDasharray="12 4" opacity="0.25" />
            <circle cx="300" cy="300" r="185" fill="none" stroke="#00A99D" strokeWidth="0.5" strokeDasharray="4 12" opacity="0.2" />
            <circle cx="300" cy="300" r="165" fill="none" stroke="#00A99D" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.1" />
            <circle cx="300" cy="300" r="145" fill="none" stroke="#00A99D" strokeWidth="0.4" strokeDasharray="1 10" opacity="0.3" />
            
            {/* Data Molecules / Orbiting Nodes (12+ items) */}
            <circle cx="300" cy="15" r="4" fill="#00A99D" opacity="0.6" />
            <circle cx="300" cy="585" r="4" fill="#00A99D" opacity="0.6" />
            <circle cx="15" cy="300" r="4" fill="#00A99D" opacity="0.6" />
            <circle cx="585" cy="300" r="4" fill="#00A99D" opacity="0.6" />

            <circle cx="180" cy="92" r="6" fill="#00A99D" opacity="0.5" /> 
            <circle cx="420" cy="92" r="6" fill="#00A99D" opacity="0.5" />
            <circle cx="540" cy="300" r="6" fill="#00A99D" opacity="0.7" />
            <circle cx="300" cy="540" r="8" fill="#00A99D" opacity="0.8" /> 
            <circle cx="60" cy="300" r="5" fill="#00A99D" opacity="0.5" />

            <circle cx="120" cy="150" r="3" fill="#00A99D" opacity="0.4" />
            <circle cx="480" cy="450" r="4" fill="#00A99D" opacity="0.5" />
            <circle cx="200" cy="500" r="3" fill="#00A99D" opacity="0.3" />
            <circle cx="400" cy="100" r="5" fill="#00A99D" opacity="0.6" />

            {/* Center Core */}
            <circle cx="300" cy="300" r="8" fill="#00A99D" />
          </svg>
        </div>
      </section>

      {/* Ticker Bar */}
      <section className="bg-slate-100/50 border-y border-secondary/10 overflow-hidden relative">
        <div className="animate-ticker">
          <TickerItems />
          <TickerItems aria-hidden="true" />
        </div>
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent pointer-events-none z-10" />
      </section>

      {/* Ecosystem Wheel Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-10">
              <div className="space-y-6">
                <h2 className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase">The HEVA Ecosystem™</h2>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline tracking-tight text-slate-900">
                  A Unified Engine for <br />
                  <span className="text-secondary italic">Medical Intelligence</span>
                </h1>
                <div className="w-12 h-1 bg-secondary"></div>
                <p className="text-slate-600 text-lg font-light leading-relaxed max-w-lg">
                  We integrate AI analytics with real-world evidence and strategic advisory to create a continuous cycle of value generation.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                 <Link href="/about" className="group inline-flex items-center gap-2 text-[10px] font-bold tracking-widest text-slate-900 uppercase">
                   Our Integrated Approach <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                 </Link>
              </div>
            </div>

            <div className="relative aspect-square max-w-[500px] mx-auto lg:mx-0">
               <div className="absolute inset-0 flex items-center justify-center">
                 {/* Decorative Background Rings */}
                 <div className="absolute inset-0 border border-slate-100 rounded-full animate-spin-slow opacity-50" />
                 <div className="absolute inset-12 border border-slate-100 rounded-full animate-[spin_40s_linear_infinite] opacity-30" style={{ borderStyle: 'dashed' }} />
                 
                 {/* Center Node */}
                 <div className="relative z-20 w-32 h-32 bg-white rounded-full shadow-2xl border border-slate-50 flex items-center justify-center">
                    <div className="text-center">
                       <span className="block text-[10px] font-bold tracking-widest text-secondary uppercase">HEVA</span>
                       <span className="block text-xl font-headline font-bold text-slate-900">CORE</span>
                    </div>
                 </div>

                 {/* Peripheral Nodes */}
                 {ecosystemNodes.map((node, idx) => {
                   const radius = 40; 
                   const x = (50 + radius * Math.cos((node.angle * Math.PI) / 180)).toFixed(4);
                   const y = (50 + radius * Math.sin((node.angle * Math.PI) / 180)).toFixed(4);

                   return (
                     <div 
                       key={node.title}
                       className="absolute z-30 transition-all duration-700"
                       style={{ 
                         left: `${x}%`, 
                         top: `${y}%`,
                         transform: 'translate(-50%, -50%)'
                       }}
                       onMouseEnter={() => setActiveNode(idx)}
                       onMouseLeave={() => setActiveNode(null)}
                     >
                        <div className={cn(
                          "relative flex flex-col items-center group cursor-pointer transition-all duration-500",
                          activeNode !== null && activeNode !== idx ? "opacity-30 scale-90" : "opacity-100 scale-100"
                        )}>
                           <div className="w-16 h-16 rounded-full bg-white border border-slate-100 flex items-center justify-center shadow-md group-hover:bg-secondary group-hover:text-white group-hover:scale-110 transition-all duration-500">
                              <div className="group-hover:rotate-[360deg] transition-transform duration-1000">
                                {node.icon}
                              </div>
                           </div>
                           <div className="absolute top-full mt-3 px-3 py-1 bg-white border border-slate-100 shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-500 whitespace-nowrap translate-y-2 group-hover:translate-y-0">
                              <span className="text-[10px] font-bold tracking-tighter uppercase text-slate-900">{node.title}</span>
                           </div>
                        </div>
                     </div>
                   );
                 })}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics Section */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
            <MetricItem value="50+" label="Evidence Projects" />
            <MetricItem value="20+" label="Global Therapeutic Areas" />
            <MetricItem value="10+" label="Countries Served" />
            <MetricItem value="100+" label="Scientific Outputs" />
          </div>
        </div>
      </section>

      {/* Why HEVA Section */}
      <section className="py-32 bg-background border-t border-slate-100 overflow-hidden relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mb-20 space-y-6">
            <h2 className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase">Why HEVA</h2>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline tracking-tight text-slate-900">
              The HEVA Advantage
            </h1>
            <div className="w-12 h-1 bg-secondary mb-8"></div>
            <p className="text-slate-600 text-lg font-light leading-relaxed max-w-2xl">
              We combine boutique agility with global scientific depth — delivering the intellectual precision that complex healthcare decisions demand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 border-t border-l border-slate-200">
            {whyHeva.map((item) => (
              <div 
                key={item.number} 
                className="p-10 border-r border-b border-slate-200 hover:bg-slate-50 transition-all duration-300 group"
              >
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                    <span className="text-secondary text-[10px] font-bold tracking-widest opacity-80 group-hover:opacity-100">
                      {item.number}
                    </span>
                    <div className="p-3 rounded-full bg-slate-50 border border-slate-100 text-slate-400 group-hover:bg-secondary group-hover:text-white transition-all duration-500">
                      {item.icon}
                    </div>
                  </div>
                  <h4 className="text-slate-900 font-headline font-bold text-xl mb-4 leading-tight tracking-tight group-hover:text-secondary transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-slate-500 text-sm font-light leading-relaxed group-hover:text-slate-600 transition-colors">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served Section */}
      <section className="py-32 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mb-20 space-y-6">
            <h2 className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase">Markets & Sectors</h2>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline tracking-tight text-slate-900">
              Industries <span className="text-secondary italic">Served</span>
            </h1>
            <div className="w-12 h-1 bg-secondary mb-8"></div>
            <p className="text-slate-600 text-lg font-light leading-relaxed max-w-2xl">
              Our expertise extends across the entire healthcare ecosystem, providing tailored solutions for diverse global stakeholders.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {industries.map((industry) => (
              <IndustryCard key={industry.id} name={industry.name} imageId={industry.id} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function IndustryCard({ name, imageId }: { name: string; imageId: string }) {
  const imageData = PlaceHolderImages.find(img => img.id === imageId);
  return (
    <div className="group relative overflow-hidden aspect-[4/5] bg-slate-100 border border-slate-100">
      {imageData && (
        <Image 
          src={imageData.imageUrl} 
          alt={name} 
          fill 
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
          data-ai-hint={imageData.imageHint}
        />
      )}
      {/* Vibrant Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
      <div className="absolute inset-0 bg-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="absolute bottom-0 left-0 p-8 w-full z-10">
        <div className="w-6 h-0.5 bg-secondary mb-4 transform origin-left transition-transform duration-500 group-hover:scale-x-[2.5]" />
        <h4 className="text-white font-headline font-bold text-2xl leading-tight tracking-tight">
          {name}
        </h4>
      </div>
    </div>
  );
}
