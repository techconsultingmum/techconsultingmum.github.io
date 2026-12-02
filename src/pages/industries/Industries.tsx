import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SkipToContent from '@/components/SkipToContent';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  Building2,
  CandlestickChart,
  Cpu,
  Factory,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  Landmark,
  Package,
  Plane,
  Radio,
  ShieldCheck,
  ShoppingCart,
  Database,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { industries } from '@/data/industries-data.mjs';

const industryIcons: Record<string, LucideIcon> = {
  Landmark,
  CandlestickChart,
  Package,
  Radio,
  Database,
  GraduationCap,
  Zap,
  HeartPulse,
  Cpu,
  ShieldCheck,
  FlaskConical,
  Factory,
  Building2,
  ShoppingCart,
  Plane,
};

const Industries = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title="Industries We Serve"
      description="We deliver industry-focused technology solutions that help organizations navigate complex challenges, accelerate digital transformation, and grow sustainably."
      canonicalUrl="/industries"
    />
    <SkipToContent />
    <Header />
    <main id="main-content">
      <section className="border-b border-border bg-card/30 pt-32 pb-16 md:pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">Industry expertise</p>
            <h1 className="mb-6 font-display text-4xl font-bold sm:text-5xl">Industries We Serve</h1>
            <p className="mb-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              We deliver innovative technology solutions and industry-focused services that help organizations navigate complex business challenges, accelerate digital transformation, enhance operational efficiency, and achieve sustainable growth.
            </p>
            <p className="max-w-3xl leading-relaxed text-muted-foreground">
              We combine deep industry knowledge, technology expertise, and business insights to deliver solutions tailored to the unique needs of each industry.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20" aria-labelledby="industry-list-heading">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="industry-list-heading" className="font-display text-2xl font-bold sm:text-3xl">Explore our industries</h2>
              <p className="mt-2 text-muted-foreground">Practical AI and technology strategies shaped around your operating context.</p>
            </div>
            <span className="text-sm text-muted-foreground">15 sectors</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {industries.map((industry, index) => {
              const IndustryIcon = industryIcons[industry.icon] ?? Building2;
              return (
                <Link
                  key={industry.slug}
                  to={`/industries/${industry.slug}/`}
                  className="group flex min-h-56 flex-col border border-border bg-card/60 p-6 transition-colors hover:border-primary/50 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center border border-primary/20 bg-primary/10 text-primary" aria-hidden="true">
                      <IndustryIcon className="h-5 w-5" />
                    </span>
                    <span className="text-xs tabular-nums text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mb-2 font-display text-xl font-semibold transition-colors group-hover:text-primary">{industry.name}</h3>
                  <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">{industry.summary}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                    Explore industry <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card/30 py-14 md:py-16">
        <div className="container mx-auto flex flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Building for a specific industry challenge?</h2>
            <p className="mt-3 text-muted-foreground">Let’s identify where governed AI and connected workflows can make a practical difference.</p>
          </div>
          <Button asChild size="lg">
            <Link to="/get-started">Talk to our team <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Industries;