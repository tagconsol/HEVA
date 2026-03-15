import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-20">
      <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h1 className="text-5xl font-bold font-headline">Partner with <span className="text-secondary">HEVA</span></h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to advance your healthcare strategy? Reach out to our team of experts today.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold font-headline">Get in Touch</h2>
                <p className="text-muted-foreground">
                  Whether you're looking for AI-driven analytics, HEOR support, or strategic medical advisory, we're here to help.
                </p>
              </div>

              <div className="space-y-8">
                <ContactInfoItem 
                  icon={<Mail className="h-6 w-6 text-secondary" />}
                  title="Email Us"
                  detail="info@hevaglobal.com"
                  subDetail="Response within 24 hours"
                />
                <ContactInfoItem 
                  icon={<MapPin className="h-6 w-6 text-accent" />}
                  title="Visit Our Headquarters"
                  detail="Science & Innovation District, Suite 500"
                  subDetail="London, United Kingdom"
                />
                <ContactInfoItem 
                  icon={<Phone className="h-6 w-6 text-secondary" />}
                  title="Call Us"
                  detail="+44 (0) 20 7946 0123"
                  subDetail="Mon-Fri, 9am - 6pm GMT"
                />
              </div>
            </div>

            <Card className="glass-card border-secondary/20 p-8">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="text-2xl font-bold flex items-center gap-2">
                  <MessageCircle className="h-6 w-6 text-secondary" /> Partnership Inquiry
                </CardTitle>
                <CardDescription>
                  Tell us about your project or inquiry and we'll connect you with the right specialist.
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0 pb-0 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">First Name</label>
                    <Input placeholder="John" className="bg-white/5 border-white/10" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Last Name</label>
                    <Input placeholder="Doe" className="bg-white/5 border-white/10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Work Email</label>
                  <Input type="email" placeholder="john@company.com" className="bg-white/5 border-white/10" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Company / Organization</label>
                  <Input placeholder="Organization Name" className="bg-white/5 border-white/10" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Area of Interest</label>
                  <select className="w-full h-10 px-3 py-2 bg-white/5 border border-white/10 rounded-md text-sm outline-none focus:ring-2 focus:ring-secondary">
                    <option value="">Select an option...</option>
                    <option value="labs">HEVA Labs™ (AI & Analytics)</option>
                    <option value="evidence">HEVA Evidence™ (HEOR & RWE)</option>
                    <option value="comms">HEVA Comms™ (Medical Comms)</option>
                    <option value="advisory">HEVA Advisory™ (Consulting)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Your Message</label>
                  <Textarea placeholder="How can we help you?" className="bg-white/5 border-white/10 min-h-[120px]" />
                </div>
                <Button className="w-full bg-secondary text-white font-bold h-12">Send Message</Button>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>
    </div>
  );
}

function ContactInfoItem({ icon, title, detail, subDetail }: any) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-lg">{title}</h4>
        <p className="text-white font-medium">{detail}</p>
        <p className="text-muted-foreground text-sm">{subDetail}</p>
      </div>
    </div>
  );
}
