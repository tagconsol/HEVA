"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Search, Sparkles, Loader2, Send } from "lucide-react";
import { publicationAssistant, type PublicationAssistantOutput } from "@/ai/flows/publication-assistant";

const PUBLICATIONS = [
  {
    id: "pub1",
    title: "Comparative Effectiveness of Novel Biologics in Psoriatic Arthritis: A Network Meta-Analysis",
    author: "HEVA Evidence Team",
    date: "Dec 2023",
    tag: "HEOR",
    content: "This study provides a comprehensive network meta-analysis of biologics used for psoriatic arthritis. We found that IL-17 inhibitors demonstrated superior ACR50 response rates compared to traditional TNF inhibitors in naive patient populations. The cost-effectiveness analysis further supports earlier intervention with specific biologics to improve long-term outcomes and reduce healthcare resource utilization."
  },
  {
    id: "pub2",
    title: "Real-World Burden of Illness in Rare Metabolic Disorders: An AI-Driven Literature Synthesis",
    author: "HEVA Labs",
    date: "Nov 2023",
    tag: "AI / Labs",
    content: "Utilizing HEVA Labs proprietary AI literature mining tools, we synthesized over 10,000 global records to map the real-world burden of rare metabolic disorders. The findings highlight significant gaps in diagnosis timelines and high indirect costs associated with caregiver burden, suggesting a need for more integrated supportive care models."
  },
  {
    id: "pub3",
    title: "Digital Therapeutics in Cardiometabolic Care: Future Outlook & Market Access Strategy",
    author: "HEVA Advisory",
    date: "Oct 2023",
    tag: "Strategy",
    content: "Digital therapeutics (DTx) are reshaping the cardiometabolic landscape. This white paper outlines the strategic pathways for market access, focusing on evidence requirements for payers. We argue that demonstrating sustained long-term behavioral change is critical for achieving reimbursement and long-term commercial success in highly competitive markets."
  }
];

export default function InsightsPage() {
  const [selectedPub, setSelectedPub] = React.useState(PUBLICATIONS[0]);
  const [question, setQuestion] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [aiResponse, setAiResponse] = React.useState<string | null>(null);

  const handleAskAi = async () => {
    setLoading(true);
    try {
      const result = await publicationAssistant({
        publicationText: selectedPub.content,
        question: question || undefined
      });
      setAiResponse(result.answer);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20">
      <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl space-y-6">
            <h1 className="text-5xl font-bold font-headline">Insights & <span className="text-secondary">Publications</span></h1>
            <p className="text-xl text-muted-foreground font-light">
              Explore our latest scientific outputs and thought leadership across the healthcare landscape.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Publications List */}
            <div className="lg:col-span-1 space-y-6">
              <h2 className="text-2xl font-bold font-headline mb-6">Recent Research</h2>
              {PUBLICATIONS.map((pub) => (
                <div 
                  key={pub.id}
                  onClick={() => {
                    setSelectedPub(pub);
                    setAiResponse(null);
                    setQuestion("");
                  }}
                  className={`p-6 rounded-xl border transition-all cursor-pointer ${
                    selectedPub.id === pub.id 
                    ? "bg-secondary/5 border-secondary" 
                    : "glass-card border-white/5 hover:border-white/20"
                  }`}
                >
                  <Badge variant="secondary" className="mb-4 text-[10px] uppercase tracking-tighter">{pub.tag}</Badge>
                  <h3 className="font-bold text-lg leading-tight mb-2">{pub.title}</h3>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{pub.author}</span>
                    <span>{pub.date}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* AI Assistant & Viewer */}
            <div className="lg:col-span-2 space-y-8">
              <div className="glass-card p-10 rounded-2xl space-y-6 min-h-[400px]">
                <div className="space-y-4">
                   <Badge className="bg-secondary text-white">{selectedPub.tag}</Badge>
                   <h2 className="text-3xl font-bold font-headline leading-tight">{selectedPub.title}</h2>
                   <div className="flex items-center gap-4 text-muted-foreground text-sm">
                      <span className="flex items-center gap-1"><BookOpen className="h-4 w-4" /> Full Article Abstract</span>
                      <span>•</span>
                      <span>{selectedPub.date}</span>
                   </div>
                </div>

                <div className="prose prose-invert max-w-none text-muted-foreground leading-relaxed">
                  {selectedPub.content}
                </div>

                <div className="pt-10 border-t border-white/10 space-y-6">
                  <div className="flex items-center gap-2 text-secondary font-bold">
                    <Sparkles className="h-5 w-5" /> Publication Assistant
                  </div>
                  <p className="text-sm text-muted-foreground italic">
                    Ask a question about this research or request a detailed summary.
                  </p>
                  
                  <div className="flex gap-2">
                    <Input 
                      placeholder="e.g., What was the primary finding?"
                      className="bg-white/5 border-white/10 h-12"
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAskAi()}
                    />
                    <Button 
                      onClick={handleAskAi} 
                      disabled={loading}
                      className="bg-secondary text-white h-12 px-6"
                    >
                      {loading ? <Loader2 className="animate-spin" /> : <Send className="h-5 w-5" />}
                    </Button>
                  </div>

                  {aiResponse && (
                    <div className="p-6 rounded-xl bg-white/5 border border-white/10 animate-fade-in">
                      <div className="text-sm leading-relaxed whitespace-pre-wrap">{aiResponse}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
