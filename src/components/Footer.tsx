import { ArrowUpRight, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-slate-50">
      <div className="section-container py-12 md:py-16">
        <div className="grid gap-10 border-b border-border pb-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5" aria-label="Anvion Labs home">
              <img
                src="/logo.png"
                alt="Anvion Labs"
                className="h-9 w-9 rounded-lg object-contain"
              />
              <span className="font-display text-xl font-semibold text-foreground">Anvion <span className="text-emerald-600">Labs</span></span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">AI, SaaS, and custom software engineering for ambitious businesses worldwide.</p>
            <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800">Tell Us About Your Project <ArrowUpRight size={15} /></a>
          </div>
          <div><p className="mb-4 text-sm font-semibold text-foreground">Services</p><nav className="flex flex-col gap-3 text-sm text-muted-foreground"><a href="#services" className="hover:text-emerald-700 transition-colors">AI Agents & Automation</a><a href="#services" className="hover:text-emerald-700 transition-colors">SaaS Development</a><a href="#services" className="hover:text-emerald-700 transition-colors">Custom Software</a><a href="#services" className="hover:text-emerald-700 transition-colors">MVP Engineering</a></nav></div>
          <div>
            <p className="mb-4 text-sm font-semibold text-foreground">Company</p>
            <nav className="flex flex-col gap-3 text-sm text-muted-foreground">
              <a href="#work" className="hover:text-emerald-700 transition-colors">Selected Work</a>
              <a href="#process" className="hover:text-emerald-700 transition-colors">Process</a>
              <a href="#faq" className="hover:text-emerald-700 transition-colors">FAQ</a>
              <a href="#contact" className="hover:text-emerald-700 transition-colors">Contact</a>
            </nav>
            <div className="mt-5 flex gap-3">
              <a
                href="https://www.linkedin.com/company/anvion-labs/"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-white text-muted-foreground hover:text-emerald-700 hover:border-emerald-300 transition-colors"
                aria-label="Anvion Labs LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="mailto:contact@anvionlabs.com"
                className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-white text-muted-foreground hover:text-emerald-700 hover:border-emerald-300 transition-colors"
                aria-label="Email Anvion Labs"
                title="contact@anvionlabs.com"
              >
                <Mail size={16} />
              </a>
            </div>
            <a
              href="mailto:contact@anvionlabs.com"
              className="mt-3 inline-block text-xs font-medium text-muted-foreground hover:text-emerald-700 transition-colors"
            >
              contact@anvionlabs.com
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between"><p>© {year} Anvion Labs. All rights reserved.</p><div className="flex gap-5"><span>Privacy</span><span>Terms</span></div></div>
      </div>
    </footer>
  );
};

export default Footer;