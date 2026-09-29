import { ArrowUpRight, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-900 bg-slate-950">
      <div className="section-container py-12 md:py-16">
        <div className="grid gap-10 border-b border-slate-800/80 pb-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5"
              aria-label="Anvion Labs home"
            >
              <img
                src="/logo.png"
                alt="Anvion Labs"
                className="h-9 w-9 rounded-lg object-contain"
              />
              <span className="font-display text-xl font-semibold text-white">
                Anvion <span className="text-emerald-500">Labs</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
              AI, SaaS, and custom software engineering for ambitious businesses
              worldwide.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-500 hover:text-emerald-400 transition-colors"
            >
              Tell Us About Your Project <ArrowUpRight size={15} />
            </a>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold text-white">Services</p>
            <nav className="flex flex-col gap-3 text-sm text-slate-400">
              <a
                href="#services"
                className="hover:text-emerald-400 transition-colors"
              >
                AI Agents & Automation
              </a>
              <a
                href="#services"
                className="hover:text-emerald-400 transition-colors"
              >
                SaaS Development
              </a>
              <a
                href="#services"
                className="hover:text-emerald-400 transition-colors"
              >
                Custom Software
              </a>
              <a
                href="#services"
                className="hover:text-emerald-400 transition-colors"
              >
                MVP Engineering
              </a>
            </nav>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold text-white">Company</p>
            <nav className="flex flex-col gap-3 text-sm text-slate-400">
              <a
                href="#work"
                className="hover:text-emerald-400 transition-colors"
              >
                Selected Work
              </a>
              <a
                href="#process"
                className="hover:text-emerald-400 transition-colors"
              >
                Process
              </a>
              <a
                href="#faq"
                className="hover:text-emerald-400 transition-colors"
              >
                FAQ
              </a>
              <a
                href="mailto:contact@anvionlabs.com"
                className="hover:text-emerald-400 transition-colors"
              >
                contact@anvionlabs.com
              </a>
            </nav>
            <div className="mt-5 flex gap-3">
              <a
                href="https://www.linkedin.com/company/anvion-labs/"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-9 w-9 place-items-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors"
                aria-label="Anvion Labs LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="mailto:contact@anvionlabs.com"
                className="grid h-9 w-9 place-items-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors"
                aria-label="Email Anvion Labs"
                title="contact@anvionlabs.com"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Anvion Labs. All rights reserved.</p>
          <div className="flex gap-5">
            <span className="hover:text-white cursor-pointer transition-colors">
              Privacy
            </span>
            <span className="hover:text-white cursor-pointer transition-colors">
              Terms
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
