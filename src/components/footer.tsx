import Link from "next/link";
import { BrainCircuit, Mail, MapPin, Linkedin, Twitter, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                <BrainCircuit className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight font-headline">HEVA</span>
            </Link>
            <p className="text-muted-foreground max-w-xs">
              Advancing healthcare through scientific excellence, data intelligence, and innovative evidence solutions.
            </p>
            <div className="flex gap-4">
              <Linkedin className="h-5 w-5 text-muted-foreground hover:text-secondary cursor-pointer" />
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-secondary cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 font-headline">Expertise</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><Link href="/expertise/labs" className="hover:text-secondary">HEVA Labs™</Link></li>
              <li><Link href="/expertise/evidence" className="hover:text-secondary">HEVA Evidence™</Link></li>
              <li><Link href="/expertise/comms" className="hover:text-secondary">HEVA Comms™</Link></li>
              <li><Link href="/expertise/advisory" className="hover:text-secondary">HEVA Advisory™</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 font-headline">Company</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><Link href="/about" className="hover:text-secondary">About HEVA</Link></li>
              <li><Link href="/therapeutic-areas" className="hover:text-secondary">Therapeutic Areas</Link></li>
              <li><Link href="/insights" className="hover:text-secondary">Insights & Publications</Link></li>
              <li><Link href="/careers" className="hover:text-secondary">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 font-headline">Contact</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-secondary" />
                <span>info@hevaglobal.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-secondary mt-1" />
                <span>Global Headquarters<br />Science & Innovation District</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} HEVA Global. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-secondary">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-secondary">Terms of Service</Link>
            <Link href="/compliance" className="hover:text-secondary">Compliance</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
