import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, ChevronDown } from 'lucide-react';
import logoImg from '@/assets/logo.png';
import ThemeToggle from './ThemeToggle';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { industries } from '@/data/industries-data.mjs';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const services = [
    { label: 'All Services', href: '/services' },
    { label: 'Agent Development', href: '/services/agent-development' },
    { label: 'Multi-Agent Systems', href: '/services/multi-agent-systems' },
    { label: 'AI Integration', href: '/services/ai-integration' },
    { label: 'Strategy Consulting', href: '/services/strategy-consulting' },
  ];

  const industryLinks = industries.map((industry) => ({
    label: industry.name,
    href: `/industries/${industry.slug}/`,
  }));

  const navLinks = [
    { label: 'Case Studies', href: '/case-studies', isRoute: true },
    { label: 'Blog / Article', href: '/blog', isRoute: true },
    { label: 'About Us', href: '/about', isRoute: true },
    { label: 'Contact Us', href: '/contact', isRoute: true },
  ];

  const handleNavClick = (link: { href: string; isRoute: boolean }) => {
    if (link.isRoute) {
      navigate(link.href);
    } else {
      if (window.location.pathname !== '/') {
        navigate('/' + link.href);
      } else {
        const element = document.querySelector(link.href);
        element?.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-glass border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img src={logoImg} alt="AgenticAI Lab" className="object-contain" style={{ width: '2.5rem', height: '2.5rem' }} />
            <span className="text-xl font-bold text-foreground tracking-tight">AgenticAI Lab</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
            {/* Services Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium bg-transparent border-none cursor-pointer">
                Services
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {services.map((service) => (
                  <DropdownMenuItem key={service.label} asChild>
                    <Link to={service.href} className="cursor-pointer">
                      {service.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium bg-transparent border-none cursor-pointer">
                Industries
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-[42rem] max-w-[calc(100vw-2rem)] p-3">
                <DropdownMenuItem asChild className="mb-2 border-b border-border font-semibold">
                  <Link to="/industries/" className="cursor-pointer">All Industries</Link>
                </DropdownMenuItem>
                <div className="grid grid-cols-3 gap-x-1 gap-y-1">
                  {industryLinks.map((industry) => (
                    <DropdownMenuItem key={industry.href} asChild className="min-h-10 whitespace-normal text-sm leading-tight">
                      <Link to={industry.href} className="cursor-pointer">{industry.label}</Link>
                    </DropdownMenuItem>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link)}
                className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium bg-transparent border-none cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />
            <Link to="/get-started">
              <Button variant="default" size="lg">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
            <button
              className="p-2 text-foreground rounded-lg hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {isMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav
          id="mobile-menu"
          className="md:hidden bg-card border-t border-border"
          aria-label="Mobile navigation"
        >
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {/* Mobile Services Section */}
            <div className="space-y-2">
              <span className="text-sm font-semibold text-foreground">Services</span>
              {services.map((service) => (
                <Link
                  key={service.label}
                  to={service.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-muted-foreground hover:text-foreground transition-colors py-1 pl-4 text-sm"
                >
                  {service.label}
                </Link>
              ))}
            </div>

            <div className="space-y-2 border-t border-border pt-4">
              <Link to="/industries/" onClick={() => setIsMenuOpen(false)} className="block text-sm font-semibold text-foreground">
                Industries
              </Link>
              <div className="grid grid-cols-2 gap-x-4">
                {industryLinks.map((industry) => (
                  <Link
                    key={industry.href}
                    to={industry.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-1 text-sm text-muted-foreground hover:text-foreground"
                  >
                    {industry.label}
                  </Link>
                ))}
              </div>
            </div>
            
            <div className="border-t border-border pt-4">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link)}
                  className="block w-full text-left text-muted-foreground hover:text-foreground transition-colors py-2 bg-transparent border-none cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
            
            <Link to="/get-started" onClick={() => setIsMenuOpen(false)}>
              <Button variant="default" className="mt-2 w-full">
                Get Started
              </Button>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
