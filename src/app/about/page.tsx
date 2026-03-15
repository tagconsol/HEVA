
"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { 
  CheckCircle2, 
  Lightbulb, 
  Users, 
  Shield, 
  Compass, 
  GraduationCap, 
  Heart, 
  BarChart3,
  ArrowRight
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AboutPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'about-hero');
  const visionImage = PlaceHolderImages.find(img => img.id === 'vision');
  const missionImage = PlaceHolderImages.find(img => img.id === 'mission');

  return (
    <div className="pt-20 bg-background overflow-hidden">
      {/* Hero Section - Who We Are */}
      <section className="relative min-h-[70vh] flex items-center py-24">
        <div className="absolute inset-0 z-0">
          {heroImage && (
            <Image 
              src={heroImage.imageUrl} 
              alt="HEVA Global" 
              fill 
              className="object-cover brightness-[0.4]"
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
        </div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-3xl space-y-8">
            <div className="inline-block border border-secondary/20 bg-secondary/10 px-4 py-1.5 rounded-sm">
              <span className="text-[10px] font-bold tracking-[0.25em] text-secondary uppercase">
                Who We Are
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-headline text-slate-900 leading-tight">
              Scientific Intelligence. <br />
              <span className="text-secondary italic">Strategic Advisory.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-700 font-light leading-relaxed max-w-2xl">
              HEVA is a scientific intelligence and health economics consultancy integrating AI-enabled analytics with strategic medical advisory to drive healthcare value globally.
            </p>
            <div className="w-24 h-1 bg-secondary opacity-50"></div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-block border border-accent/20 bg-accent/5 px-4 py-1.5 rounded-sm">
                <span className="text-[10px] font-bold tracking-[0.25em] text-accent uppercase">
                  Our Vision
                </span>
              </div>
              <h2 className="text-4xl md:text-6xl font-headline font-bold text-slate-900 tracking-tight leading-none">
                The Future of <br />
                <span className="text-accent italic">Evidence.</span>
              </h2>
              <p className="text-2xl md:text-3xl text-slate-600 font-light leading-tight italic border-l-4 border-accent pl-8 py-2">
                "To become the most trusted AI-integrated evidence partner in global healthcare."
              </p>
              <p className="text-slate-500 font-light leading-relaxed max-w-lg">
                We envision a world where every healthcare decision is powered by the seamless integration of human intelligence and advanced data synthesis.
              </p>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl group">
              {visionImage && (
                <Image 
                  src={visionImage.imageUrl} 
                  alt="Vision" 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  data-ai-hint={visionImage.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-accent/10 group-hover:bg-accent/0 transition-colors duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl group">
              {missionImage && (
                <Image 
                  src={missionImage.imageUrl} 
                  alt="Mission" 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  data-ai-hint={missionImage.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-secondary/10 group-hover:bg-secondary/0 transition-colors duration-500" />
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <div className="inline-block border border-secondary/20 bg-secondary/5 px-4 py-1.5 rounded-sm">
                <span className="text-[10px] font-bold tracking-[0.25em] text-secondary uppercase">
                  Our Mission
                </span>
              </div>
              <h2 className="text-4xl md:text-6xl font-headline font-bold text-slate-900 tracking-tight leading-none">
                Unyielding <br />
                <span className="text-secondary italic">Commitment.</span>
              </h2>
              <p className="text-2xl md:text-3xl text-slate-600 font-light leading-tight">
                "To deliver data-driven, scientifically robust, and strategically aligned healthcare solutions."
              </p>
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                  <CheckCircle2 className="text-secondary h-5 w-5" /> Evidence Generation Excellence
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                  <CheckCircle2 className="text-secondary h-5 w-5" /> AI-Enabled Research Efficiency
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                  <CheckCircle2 className="text-secondary h-5 w-5" /> Strategic Stakeholder Alignment
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <div className="max-w-2xl mx-auto mb-20 space-y-6">
             <h2 className="text-[10px] font-bold tracking-[0.3em] text-secondary uppercase">The HEVA DNA</h2>
             <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline tracking-tight text-slate-900">
               Our Core Values
             </h1>
             <div className="w-12 h-1 bg-secondary mx-auto mb-8"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <ValueCard 
              icon={<Shield className="text-secondary" />}
              title="Scientific Integrity"
              description="Highest standards of scientific rigor, accuracy, and ethical responsibility."
            />
            <ValueCard 
              icon={<Heart className="text-accent" />}
              title="Patient-Centric Impact"
              description="Solutions aiming to improve patient access and quality of care."
            />
            <ValueCard 
              icon={<Lightbulb className="text-secondary" />}
              title="Innovation & Intelligence"
              description="Harnessing data and AI to solve complex healthcare challenges."
            />
            <ValueCard 
              icon={<BarChart3 className="text-accent" />}
              title="Evidence-Driven Excellence"
              description="Recommendations grounded in robust real-world insights."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function ValueCard({ icon, title, description }: any) {
  return (
    <Card className="glass-card hover:bg-slate-50 transition-all duration-500 rounded-none border-slate-100 group">
      <CardContent className="p-10 text-center space-y-6">
        <div className="mx-auto w-16 h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-white transition-colors duration-500 shadow-sm">
          {icon}
        </div>
        <h3 className="font-bold text-xl font-headline text-slate-900 group-hover:text-secondary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed font-light">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
