import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Youtube, Mail, Phone } from 'lucide-react';
import logoImg from '@/assets/logo.png';
import { industries } from '@/data/industries-data.mjs';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = {
    services: [
      { label: 'All Services', href: '/services' },
      { label: 'Agent Development', href: '/services/agent-development' },
      { label: 'Multi-Agent Systems', href: '/services/multi-agent-systems' },
      { label: 'AI Integration', href: '/services/ai-integration' },
      { label: 'Strategy Consulting', href: '/services/strategy-consulting' },
    ],
    company: [
      { label: 'About Us', href: '/about' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
    resources: [
      { label: 'Blog', href: '/blog' },
      { label: 'Documentation', href: '/docs' },
      { label: 'API Reference', href: '/api-reference' },
      { label: 'Get Started', href: '/get-started' },
    ],
    industries: industries.map((industry) => ({
      label: industry.name,
      href: `/industries/${industry.slug}/`,
    })),
  };

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6 lg:gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img src={logoImg} alt="AgenticAI Lab" className="object-contain" style={{ width: '2.5rem', height: '2.5rem' }} />
              <span className="text-xl font-bold text-foreground tracking-tight">AgenticAI Lab</span>
            </Link>
            <p className="text-muted-foreground text-sm mb-4">
              Building the future of autonomous AI systems for enterprise transformation.
            </p>
            <div className="space-y-2 mb-6">
              <a 
                href="mailto:info@agenticailab.in" 
                className="flex items-center gap-2 text-muted-foreground hover:text-primary text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                info@agenticailab.in
              </a>
              <a 
                href="tel:+918652074439" 
                className="flex items-center gap-2 text-muted-foreground hover:text-primary text-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                +91 8652074439
              </a>
            </div>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/company/agenticai-lab/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://x.com/AgenticAILab" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Twitter / X">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.youtube.com/@AgenticAI-Lab" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-3">
              {links.services.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div className="col-span-2">
            <h4 className="font-semibold text-foreground mb-4">Industries</h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {links.industries.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {links.company.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-3">
              {links.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-center">
            <p className="text-muted-foreground text-sm">
              © {currentYear} AgenticAI Lab. All rights reserved.
            </p>
            <p className="text-muted-foreground text-xs">
              UDYAM: UDYAM-MH-33-0834718 · GSTIN: 27CBNPS4276G1Z2
            </p>
          </div>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
