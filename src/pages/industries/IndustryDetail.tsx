import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SkipToContent from '@/components/SkipToContent';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  Building2,
  CandlestickChart,
  CheckCircle2,
  ChevronRight,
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
import { Link, Navigate, useParams } from 'react-router-dom';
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

const resourceLinks = [
  { title: 'AI agent development', description: 'Design assistants and autonomous workflows around real operating needs.', href: '/services/agent-development' },
  { title: 'Enterprise AI integration', description: 'Connect AI capabilities with existing platforms, data, and processes.', href: '/services/ai-integration' },
  { title: 'Case studies', description: 'Browse published examples and implementation stories.', href: '/case-studies' },
  { title: 'Insights and articles', description: 'Read practical perspectives on AI, automation, and governance.', href: '/blog' },
];

const IndustryDetail = () => {
  const { slug } = useParams();
  const industry = industries.find((item) => item.slug === slug);

  if (!industry) return <Navigate to="/industries/" replace />;

  const IndustryIcon = industryIcons[industry.icon] ?? Building2;
  const industryIndex = industries.findIndex((item) => item.slug === industry.slug);
  const relatedIndustries = Array.from({ length: 3 }, (_, offset) => industries[(industryIndex + offset + 1) % industries.length]);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead title={industry.seoTitle} description={industry.seoDescription} canonicalUrl={`/industries/${industry.slug}`} />
      <SkipToContent />
      <Header />
      <main id="main-content">
        <section className="border-b border-border bg-card/30 pt-32 pb-14 md:pb-16">
          <div className="container mx-auto px-4">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <li><Link className="hover:text-foreground" to="/industries/">Industries</Link></li>
                <li aria-hidden="true"><ChevronRight className="h-4 w-4" /></li>
                <li aria-current="page" className="text-foreground">{industry.name}</li>
              </ol>
            </nav>
            <div className="flex max-w-4xl flex-col items-start gap-5 sm:flex-row sm:items-center">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center border border-primary/20 bg-primary/10 text-primary" aria-hidden="true">
                <IndustryIcon className="h-7 w-7" />
              </span>
              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">Industry solutions</p>
                <h1 className="font-display text-4xl font-bold sm:text-5xl">{industry.name}</h1>
              </div>
            </div>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">{industry.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link to="/get-started">Discuss your goals <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link></Button>
              <Button asChild variant="outline" size="lg"><Link to="/industries/">All industries</Link></Button>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-16" aria-labelledby="overview-heading">
          <div className="container mx-auto grid gap-8 px-4 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">01 / Context</p>
              <h2 id="overview-heading" className="font-display text-3xl font-bold">Industry overview</h2>
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground">{industry.overview}</p>
          </div>
        </section>

        <section className="border-y border-border bg-card/30 py-14 md:py-16" aria-labelledby="challenges-heading">
          <div className="container mx-auto px-4">
            <div className="mb-8 max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">02 / Opportunity</p>
              <h2 id="challenges-heading" className="font-display text-3xl font-bold">Challenges and opportunities</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {industry.challenges.map((challenge, index) => (
                <article key={challenge.title} className="border border-border bg-background p-6">
                  <p className="mb-5 text-xs tabular-nums text-primary">0{index + 1}</p>
                  <h3 className="mb-3 font-display text-lg font-semibold">{challenge.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{challenge.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 md:py-16" aria-labelledby="solutions-heading">
          <div className="container mx-auto grid gap-10 px-4 md:grid-cols-2 md:gap-16">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">03 / Solutions</p>
              <h2 id="solutions-heading" className="mb-6 font-display text-3xl font-bold">Our industry-specific solutions</h2>
              <ul className="space-y-4">
                {industry.solutions.map((solution) => (
                  <li key={solution} className="flex items-start gap-3 leading-relaxed text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{solution}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-l border-border pl-0 md:pl-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">04 / Technology</p>
              <h2 className="mb-6 font-display text-3xl font-bold">Digital transformation capabilities</h2>
              <ul className="space-y-4">
                {industry.capabilities.map((capability) => (
                  <li key={capability} className="flex items-start gap-3 leading-relaxed text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card/30 py-14 md:py-16" aria-labelledby="outcomes-heading">
          <div className="container mx-auto grid gap-8 px-4 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">05 / Outcomes</p>
              <h2 id="outcomes-heading" className="font-display text-3xl font-bold">Business benefits and outcomes</h2>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {industry.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-3 border border-border bg-background p-5 leading-relaxed text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-14 md:py-18" aria-labelledby="resources-heading">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">06 / Learn more</p>
              <h2 id="resources-heading" className="font-display text-3xl font-bold">Related insights and resources</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {resourceLinks.map((resource) => (
                <Link key={resource.href} to={resource.href} className="group border border-border p-5 transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <h3 className="mb-2 font-display text-lg font-semibold group-hover:text-primary">{resource.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{resource.description}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-card/30 py-14" aria-labelledby="more-industries-heading">
          <div className="container mx-auto px-4">
            <div className="mb-6 flex items-end justify-between gap-4">
              <h2 id="more-industries-heading" className="font-display text-2xl font-bold">Explore more industries</h2>
              <Link to="/industries/" className="hidden items-center gap-2 text-sm font-medium text-primary hover:underline sm:inline-flex">View all <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {relatedIndustries.map((related) => (
                <Link key={related.slug} to={`/industries/${related.slug}/`} className="flex items-center justify-between gap-4 border border-border bg-background p-4 font-medium hover:border-primary/50">
                  <span>{related.name}</span><ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border py-14 md:py-16">
          <div className="container mx-auto flex flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">Let’s talk about {industry.name.toLowerCase()}.</h2>
              <p className="mt-3 text-muted-foreground">Share your priorities and we’ll help shape a practical next step.</p>
            </div>
            <Button asChild size="lg"><Link to="/contact">Contact us <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link></Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default IndustryDetail;