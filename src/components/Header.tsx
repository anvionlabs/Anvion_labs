import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#solutions", label: "Solutions" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out",
        isScrolled || isMenuOpen
          ? "bg-white/90 backdrop-blur-md border-b border-border shadow-soft"
          : "bg-transparent",
      )}
    >
      <div className="section-container">
        <div className="relative flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#home"
            className="group flex items-center gap-2.5 z-10"
            aria-label="Anvion Labs home"
          >
            <img
              src="/logo.png"
              alt="Anvion Labs"
              className="h-8 w-8 rounded-lg object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display text-lg font-semibold text-foreground">
              Anvion <span className="text-emerald-600">Labs</span>
            </span>
          </a>

          {/* Centered Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 md:absolute md:left-1/2 md:-translate-x-1/2">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-md",
                  "text-muted-foreground hover:text-foreground hover:bg-slate-100/70",
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions (CTA & Mobile Menu Button) */}
          <div className="flex items-center gap-2 z-10">
            <a
              href="https://calendly.com/anvion-lab/new-meeting"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md",
                "bg-gradient-to-r from-emerald-400 to-green-400 text-slate-950 border border-emerald-300/60",
                "shadow-md shadow-emerald-500/25",
                "transition-all duration-300 ease-out",
                "hover:shadow-lg hover:shadow-emerald-500/35 hover:scale-105 hover:from-emerald-500 hover:to-green-500",
                "active:scale-95",
              )}
            >
              Book a Free Strategy Call <ArrowUpRight size={15} />
            </a>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "md:hidden relative overflow-hidden rounded-full",
                "transition-all duration-300",
                "hover:bg-primary/10",
              )}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            >
              <span
                className={cn(
                  "absolute inset-0 flex items-center justify-center transition-all duration-300",
                  isMenuOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100",
                )}
              >
                <Menu size={20} />
              </span>
              <span
                className={cn(
                  "absolute inset-0 flex items-center justify-center transition-all duration-300",
                  isMenuOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0",
                )}
              >
                <X size={20} />
              </span>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-500 ease-out",
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
          )}
        >
          <nav className="py-4 border-t border-border/70 bg-white/95 rounded-b-lg">
            <div className="flex flex-col gap-1">
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "px-4 py-3 text-base font-medium rounded-md transition-all duration-300",
                    "transform",
                    "text-muted-foreground hover:text-foreground hover:bg-emerald-50/70 hover:translate-x-2",
                  )}
                  style={{
                    animationDelay: `${index * 50}ms`,
                    transitionDelay: isMenuOpen ? `${index * 50}ms` : "0ms",
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://calendly.com/anvion-lab/new-meeting"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "mt-2 mx-4 px-5 py-3 text-base font-semibold rounded-md text-center",
                  "bg-gradient-to-r from-emerald-400 to-green-400 text-slate-950 border border-emerald-300/60",
                  "shadow-md shadow-emerald-500/25",
                  "transition-all duration-300 hover:from-emerald-500 hover:to-green-500",
                )}
              >
                Book a Free Strategy Call
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
