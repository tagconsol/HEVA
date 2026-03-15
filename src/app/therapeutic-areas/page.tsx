"use client";

import * as React from "react";
import { 
  Dna, 
  Brain, 
  Heart, 
  Droplets, 
  ShieldAlert, 
  Microscope, 
  Layers,
  Zap,
  ArrowRight,
  Globe,
  Network,
  Sparkles,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

const areas = [
  { 
    title: "Immunology", 
    icon: <ShieldAlert className="h-6 w-6" />, 
    desc: "Rheumatology, Gastroenterology, and Autoimmune specialties.",
    color: "text-secondary",
    bg: "bg-secondary/5",
    angle: 0
  },
  { 
    title: "Oncology", 
    icon: <Dna className="h-6 w-6" />, 
    desc: "Immuno-oncology, Hematological Malignancies, and Precision Medicine.",
    color: "text-accent",
    bg: "bg-accent/5",
    angle: 45
  },
  { 
    title: "Rare Diseases", 
    icon: <Microscope className="h-6 w-6" />, 
    desc: "Orphan drugs, Gene therapies, and Pediatric conditions.",
    color: "text-secondary",
    bg: "bg-secondary/5",
    angle: 90
  },
  { 
    title: "Hematology", 
    icon: <Droplets className="h-6 w-6" />, 
    desc: "Hemophilia, Sickle cell, and complex clotting disorders.",
    color: "text-accent",
    bg: "bg-accent/5",
    angle: 135
  },
  { 
    title: "Dermatology", 
    icon: <Layers className="h-6 w-6" />, 
    desc: "Psoriasis, Atopic Dermatitis, and chronic inflammatory skin conditions.",
    color: "text-secondary",
    bg: "bg-secondary/5",
    angle: 180
  },
  { 
    title: "Neuroscience", 
    icon: <Brain className="h-6 w-6" />, 
    desc: "Alzheimer's, Multiple Sclerosis, and Neurodegenerative disorders.",
    color: "text-accent",
    bg: "bg-accent/5",
    angle: 225
  },
  { 
    title: "Cardiometabolic", 
    icon: <Heart className="h-6 w-6" />, 
    desc: "Diabetes, Heart Failure, NASH, and Cardiovascular outcomes.",
    color: "text-secondary",
    bg: "bg-secondary/5",
    angle: 270
  },
  { 
    title: "Infectious Diseases", 
    icon: <Zap className="h-6 w-6" />, 
    desc: "Vaccinology, Virology, and global Anti-infective initiatives.",
    color: "text-accent",
    bg: "bg-accent/5",
    angle: 315
  },
];

export default function TherapeuticAreasPage() {
  const [activeNode, setActiveNode] = React.useState<number | null>(null);
  const [showHint, setShowHint] = React.useState(false);

  React.useEffect(() => {
    // Show hint after 2 seconds for desktop users
    const timer = setTimeout(() => setShowHint(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="pt-20 bg-background overflow-hidden relative">
      {/* Interactive Desktop Hint Popup */}
      {showHint && (
        <div className="hidden lg:block fixed bottom-12 right-12 z-50 animate-fade-in">
          <Card className="bg-slate-900 text-white border-secondary/30 shadow-2xl p-6 max-w-[280px] relative overflow-hidden group">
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
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-secondary">Interactive Map</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Hover over the ecosystem nodes to discover our deep clinical and economic specialization.
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Hero Section */}
      <section className="py-24 border-b border-slate-100 hero-grid relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="inline-block border border-secondary/20 bg-secondary/5 px-4 py-1.5 rounded-sm animate-fade-in">
              <span className="text-[10px] font-bold tracking-[0.25em] text-secondary uppercase">
                Therapeutic Specialization
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline leading-tight tracking-tight text-slate-900 animate-fade-in [animation-delay:200ms]">
              Clinical Depth. <br />
              <span className="text-secondary italic">Global Perspective.</span>
            </h1>
            <p className="text-xl text-slate-600 font-light leading-relaxed animate-fade-in [animation-delay:400ms]">
              Our multidisciplinary teams provide deep clinical and economic expertise across the most complex therapeutic landscapes.
            </p>
            <div className="w-24 h-1 bg-secondary mx-auto mt-8 opacity-50"></div>
          </div>
        </div>
      </section>

      {/* Dynamic Circular Ecosystem Section */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            
            <div className="space-y-10 order-2 lg:order-1">
              <div className="space-y-6">
                <h2 className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase">The HEVA Ecosystem™</h2>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline tracking-tight text-slate-900">
                  Integrated <br /> <span className="text-secondary italic">Therapeutic Intelligence</span>
                </h1>
                <div className="w-12 h-1 bg-secondary"></div>
                <p className="text-slate-600 text-lg font-light leading-relaxed max-w-lg">
                  We navigate the complexities of modern medicine through a unified intelligence framework, connecting clinical evidence with global market value.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 bg-white border border-slate-200 rounded-none shadow-sm hover:shadow-md transition-shadow group">
                  <div className="h-10 w-10 bg-secondary/10 rounded-full flex items-center justify-center text-secondary mb-4 group-hover:bg-secondary group-hover:text-white transition-all duration-500">
                    <Network className="h-5 w-5" />
                  </div>
                  <h4 className="font-bold font-headline text-lg text-slate-900">Unified Network</h4>
                  <p className="text-xs text-slate-500 mt-2 font-light">Cross-linking real-world data across every specialization.</p>
                </div>
                <div className="p-8 bg-white border border-slate-200 rounded-none shadow-sm hover:shadow-md transition-shadow group">
                  <div className="h-10 w-10 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-4 group-hover:bg-accent group-hover:text-white transition-all duration-500">
                    <Globe className="h-5 w-5" />
                  </div>
                  <h4 className="font-bold font-headline text-lg text-slate-900">Global Strategy</h4>
                  <p className="text-xs text-slate-500 mt-2 font-light">Local regulatory insight applied to global innovation.</p>
                </div>
              </div>
            </div>

            {/* Circular Dynamic Visualizer */}
            <div className="relative aspect-square order-1 lg:order-2">
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Background Rings */}
                <div className="absolute inset-0 border border-slate-200 rounded-full animate-spin-slow opacity-30" />
                <div className="absolute inset-16 border border-slate-200 rounded-full animate-[spin_40s_linear_infinite] opacity-50" style={{ borderStyle: 'dashed' }} />
                <div className="absolute inset-32 border border-slate-200 rounded-full animate-[spin_20s_linear_infinite] opacity-20" />
                
                {/* Central Core */}
                <div className="relative z-20 w-32 h-32 md:w-40 md:h-40 bg-white rounded-full shadow-2xl border border-slate-100 flex items-center justify-center group cursor-default">
                  <div className="text-center">
                    <span className="block text-[10px] font-bold tracking-widest text-secondary uppercase">HEVA</span>
                    <span className="block text-2xl font-headline font-bold text-slate-900">CORE</span>
                  </div>
                  <div className="absolute -inset-4 bg-secondary/5 rounded-full animate-pulse" />
                </div>

                {/* Nodes Grid */}
                {areas.map((area, idx) => {
                  const radius = 42; // Percentage radius
                  // Fixed precision for consistent hydration
                  const x = (50 + radius * Math.cos((area.angle * Math.PI) / 180)).toFixed(4);
                  const y = (50 + radius * Math.sin((area.angle * Math.PI) / 180)).toFixed(4);

                  return (
                    <div 
                      key={area.title}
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
                        "relative flex flex-col items-center group cursor-pointer",
                        activeNode !== null && activeNode !== idx ? "opacity-30 scale-90" : "opacity-100 scale-100"
                      )}>
                        <div className={cn(
                          "w-12 h-12 md:w-16 md:h-16 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-lg transition-all duration-500",
                          area.color === "text-secondary" ? "group-hover:bg-secondary" : "group-hover:bg-accent",
                          "group-hover:text-white group-hover:border-transparent group-hover:scale-110"
                        )}>
                          <div className="transform transition-transform duration-700 group-hover:rotate-[360deg]">
                            {area.icon}
                          </div>
                        </div>
                        
                        <div className={cn(
                          "absolute top-full mt-3 px-3 py-1 bg-white border border-slate-100 shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-500 whitespace-nowrap",
                          "translate-y-2 group-hover:translate-y-0"
                        )}>
                           <span className="text-[10px] font-bold tracking-tighter uppercase text-slate-900">{area.title}</span>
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

      {/* Modular Info Grid - Detail View */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mb-24 space-y-6">
            <h2 className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase">Expertise Grid</h2>
            <h1 className="text-4xl md:text-5xl font-headline tracking-tight text-slate-900">
              Deep Domain Knowledge
            </h1>
            <div className="w-12 h-1 bg-secondary"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-100">
            {areas.map((area) => (
              <div 
                key={area.title} 
                className="p-12 border-r border-b border-slate-100 hover:bg-slate-50/50 transition-all group relative overflow-hidden h-[340px] flex flex-col justify-between"
              >
                <div>
                  <div className={cn(
                    "p-4 w-fit rounded-full bg-slate-50 border border-slate-100 text-slate-400 group-hover:text-white transition-all duration-500 mb-8 relative z-10",
                    area.color === "text-secondary" ? "group-hover:bg-secondary" : "group-hover:bg-accent"
                  )}>
                    {area.icon}
                  </div>
                  
                  <h3 className={cn(
                    "text-2xl font-headline font-bold text-slate-900 mb-4 tracking-tight transition-colors relative z-10",
                    area.color === "text-secondary" ? "group-hover:text-secondary" : "group-hover:text-accent"
                  )}>
                    {area.title}
                  </h3>
                  
                  <p className="text-sm text-slate-500 font-light leading-relaxed relative z-10">
                    {area.desc}
                  </p>
                </div>

                <div className={cn(
                  "opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase relative z-10",
                  area.color === "text-secondary" ? "text-secondary" : "text-accent"
                )}>
                  Strategic Depth <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
