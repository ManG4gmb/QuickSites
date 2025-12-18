import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Check,
  Star,
  Rocket,
  Zap,
  Phone,
  Globe,
  Shield,
  Timer,
  ArrowRight,
  Sparkles,
  Layout,
  Search,
  Cpu,
  Smartphone,
  LineChart,
  MessageSquare,
} from "lucide-react";

/***********************************
 * QuickSites Landing (Production)
 * Fix for React error #130:
 *  - Ensure no objects are rendered as children.
 *  - CHECKOUT_URLS used only for redirects; never interpolated into JSX.
 ***********************************/

// Contact + Checkout config
const CONTACT = {
  phoneDisplay: "(910) 620-9167",
  phoneTel: "+19106209167",
  email: "bellgriffin41@gmail.com",
};

// Paste your real hosted checkout links here when ready
export const CHECKOUT_URLS = {
  starter: { stripe: "", paypal: "" },
  pro: { stripe: "", paypal: "" },
  elite: { stripe: "", paypal: "" },
};

// Helper to read #after-payment and scroll
function useScrollToAfterPayment() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash === "#after-payment") {
      const el = document.getElementById("after-payment");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);
}

function goToCheckout(tierKey) {
  const tier = String(tierKey).toLowerCase();
  const links = CHECKOUT_URLS[tier] || { stripe: "", paypal: "" };
  // DO NOT render objects; only use string URL redirect
  const url = typeof links.stripe === "string" && links.stripe
    ? links.stripe
    : typeof links.paypal === "string" && links.paypal
    ? links.paypal
    : "";
  if (url) {
    window.location.href = url; // Hosted checkout handles actual charge
  } else {
    const el = document.getElementById("payment-info");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    alert("Checkout links not configured yet. Scroll to 'Choose a Payment Method' and add your Stripe or PayPal link.");
  }
}

// ------- Helper UI -------
const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>{children}</section>
);

const Feature = ({ icon: Icon, title, desc }) => (
  <Card className="h-full shadow-sm hover:shadow-md transition-shadow">
    <CardHeader>
      <div className="w-12 h-12 rounded-2xl grid place-items-center bg-muted mb-2">
        <Icon className="w-6 h-6" />
      </div>
      <CardTitle className="text-lg">{title}</CardTitle>
      <CardDescription>{desc}</CardDescription>
    </CardHeader>
  </Card>
);

const Stat = ({ value, label }) => (
  <div className="text-center">
    <div className="text-3xl sm:text-4xl font-extrabold tracking-tight">{value}</div>
    <div className="text-muted-foreground">{label}</div>
  </div>
);

export default function QuickSitesLanding() {
  useScrollToAfterPayment();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur border-b">
        <Section className="py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-muted grid place-items-center">
              <Rocket className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <div className="font-extrabold text-xl">RealtyEdge</div>
              <div className="text-xs text-muted-foreground">Actionable real estate investment sites</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#work" className="hover:opacity-80" data-testid="nav-work">Work</a>
            <a href="#features" className="hover:opacity-80">Features</a>
            <a href="#pricing" className="hover:opacity-80">Pricing</a>
            <a href="#process" className="hover:opacity-80">Process</a>
            <a href="#faq" className="hover:opacity-80">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href={`tel:${CONTACT.phoneTel}`} aria-label={`Call RealtyEdge at ${CONTACT.phoneDisplay}`} className="flex items-center gap-2 text-sm font-medium" data-testid="header-phone">
              <Phone className="w-4 h-4" /> {CONTACT.phoneDisplay}
            </a>
            <Button asChild variant="outline"><a href="#contact">Contact</a></Button>
            <Button asChild className="hidden sm:inline-flex"><a href="#pricing">Get Started</a></Button>
          </div>
        </Section>
      </header>

      {/* Hero */}
      <Section className="py-12 sm:py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="rounded-full px-3 py-1 text-xs"><Sparkles className="w-3 h-3 mr-1"/>New: brokerage-grade research pages</Badge>
            <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.15]" data-testid="hero-title">
              Real estate investment sites that look <span className="underline decoration-dashed decoration-2 underline-offset-4">institutional</span> and convert like <span className="underline decoration-dashed decoration-2 underline-offset-4">Fidelity</span> and <span className="underline decoration-dashed decoration-2 underline-offset-4">Charles Schwab</span>.
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl">
              RealtyEdge builds premium, data-rich experiences for REIT sponsors, fractional ownership platforms, and investor relations teams — with the polish of leading brokerages and the clarity retail investors expect.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button size="lg" asChild data-testid="cta-start">
                <a href="#pricing" className="inline-flex items-center">Book a launch <ArrowRight className="w-4 h-4 ml-2"/></a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#work">See investor sites</a>
              </Button>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6">
              <Stat value="14" label="brokerage-inspired layouts"/>
              <Stat value="2.1M+" label="market datapoints indexed"/>
              <Stat value="38%" label="avg. lift in investor signups"/>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <Card className="rounded-3xl shadow-xl border-muted/60">
              <CardHeader>
                <CardTitle className="text-xl">What you get</CardTitle>
                <CardDescription>A premium stack and meticulous execution.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                {[
                  { icon: Layout, title: "Investor-grade UI" },
                  { icon: Smartphone, title: "Mobile‑first PPMs" },
                  { icon: Search, title: "Data-backed SEO" },
                  { icon: Zap, title: "Blazing performance" },
                  { icon: Shield, title: "Compliance-minded" },
                  { icon: LineChart, title: "Brokerage analytics" },
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-muted grid place-items-center">{React.createElement(f.icon, { className: "w-4 h-4" })}</div>
                    <div className="text-sm font-medium">{f.title}</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </Section>

      {/* Work */}
      <Section id="work" className="py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Flagship investor experiences</h2>
          <p className="mt-2 text-muted-foreground">Data-forward landing pages, portfolio hubs, and capital raise funnels.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map((i) => (
            <Card key={i} className="group overflow-hidden rounded-2xl shadow-sm hover:shadow-md transition-shadow" data-testid={`project-${i}`}>
              <div className="aspect-[16/10] bg-gradient-to-br from-muted to-muted/60 grid place-items-center">
                <Globe className="w-10 h-10 opacity-70" />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">Institutional site {i}</CardTitle>
                <CardDescription>Brokerage-style dashboards with real-time market signals</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">Launched in 10 business days</div>
                <Button size="sm" variant="outline">View</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Features */}
      <Section id="features" className="py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Everything a modern investor portal needs</h2>
          <p className="mt-2 text-muted-foreground">Designed with cues from Fidelity, Vanguard, Schwab, and real estate capital markets desks.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Feature icon={Layout} title="Conversion‑first design" desc="Fidelity-quality layouts with crisp fund cards and allocation charts."/>
          <Feature icon={Search} title="Technical SEO" desc="Search-friendly asset pages with market schema, sitemaps, and metadata."/>
          <Feature icon={Zap} title="Speed obsessed" desc="Core Web Vitals green zone, CDN, caching, and image optimization built-in."/>
          <Feature icon={Cpu} title="Modern stack" desc="React + headless CMS with brokerage-like watchlists and filters."/>
          <Feature icon={Shield} title="Secure by design" desc="Compliance cues, SSL, bot protection, and privacy-forward consent flows."/>
          <Feature icon={MessageSquare} title="Investor comms" desc="Announcements, quarterly decks, and automated updates that feel premium."/>
        </div>
      </Section>

      {/* Pricing */}
      <Section id="pricing" className="py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Structured like a capital raise</h2>
          <p className="mt-2 text-muted-foreground">Flat-fee builds tuned for real estate fundraising, investor relations, and analyst-ready reporting.</p>
        </div>

        <Tabs defaultValue="pro" className="w-full">
          <TabsList className="grid grid-cols-3 max-w-xl mx-auto">
            <TabsTrigger value="starter">Analyst</TabsTrigger>
            <TabsTrigger value="pro">Institutional</TabsTrigger>
            <TabsTrigger value="elite">Platform</TabsTrigger>
          </TabsList>
          <TabsContent value="starter">
            <PricingCard
              tier="Analyst"
              price="$1,250"
              tagline="For quick deal pages and one-pagers"
              features={["Up to 4 pages", "Performance-grade fund overview", "Data-backed SEO setup", "Lead capture + CRM handoff", "2 rounds of revisions"]}
              cta="Start Analyst"
              onCtaClick={() => goToCheckout("starter")}
              primaryTestId="start-starter"
            />
          </TabsContent>
          <TabsContent value="pro">
            <PricingCard
              highlight
              tier="Institutional"
              price="$3,500"
              tagline="Investor experiences that feel like Fidelity"
              features={["Up to 12 pages", "Asset library + CMS", "Market data embeds + charts", "Analytics tuned for funnels", "Integration guidance for Fidelity/Schwab links", "1 month of support"]}
              cta="Start Institutional"
              onCtaClick={() => goToCheckout("pro")}
              primaryTestId="start-pro"
            />
          </TabsContent>
          <TabsContent value="elite">
            <PricingCard
              tier="Platform"
              price="$7,500+"
              tagline="Full-stack investor portal build"
              features={["Unlimited pages", "Custom dashboards + API data", "Brokerage-style onboarding", "Investor updates + docs", "Dedicated capital raise funnels", "Priority support + QA"]}
              cta="Start Platform"
              onCtaClick={() => goToCheckout("elite")}
              primaryTestId="start-elite"
            />
          </TabsContent>
        </Tabs>
      </Section>

      {/* Process */}
      <Section id="process" className="py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">A capital-markets grade workflow</h2>
          <p className="mt-2 text-muted-foreground">From positioning to investor-ready launch in as little as 10 days.</p>
        </div>
        <div className="grid md:grid-cols-5 gap-4">
          {[
            { icon: Phone, title: "Discover", desc: "Target investors, channels, and target raise articulated." },
            { icon: Layout, title: "Design", desc: "Wireframes modeled after top brokerages and REIT IR hubs." },
            { icon: Cpu, title: "Build", desc: "High-speed React build with CMS and data integrations." },
            { icon: Search, title: "Optimize", desc: "SEO, analytics, and CRM routed to your raise team." },
            { icon: Rocket, title: "Launch", desc: "Compliance review, handoff, and A/B-ready rollout." },
          ].map((s, i) => (
            <Card key={i} className="relative overflow-hidden">
              <CardHeader>
                <div className="w-10 h-10 rounded-xl bg-muted grid place-items-center">{React.createElement(s.icon, { className: "w-5 h-5" })}</div>
                <CardTitle className="text-base mt-2">{i+1}. {s.title}</CardTitle>
                <CardDescription>{s.desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" className="py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Frequently asked</h2>
          <p className="mt-2 text-muted-foreground">Built for investment teams, marketing, and compliance partners.</p>
        </div>
        <Accordion type="single" collapsible className="max-w-3xl mx-auto">
          <AccordionItem value="q1">
            <AccordionTrigger>How fast can you launch?</AccordionTrigger>
            <AccordionContent>Focused deal pages ship in 7–10 days. Full investor portals with CMS and data integrations typically run 3–4 weeks.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="q2">
            <AccordionTrigger>Can you mirror the feel of Fidelity, Vanguard, or Schwab?</AccordionTrigger>
            <AccordionContent>Yes. We borrow proven patterns from top brokerages — navigation, fund cards, research panels, and onboarding flows — while keeping your brand front and center.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="q3">
            <AccordionTrigger>What platforms and data sources can you plug in?</AccordionTrigger>
            <AccordionContent>We build on modern React frameworks with a headless CMS. We can embed market data (REIT indices, interest rates), connect to your CRM, and link out to Fidelity, Schwab, or Pershing account actions.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="q4">
            <AccordionTrigger>How do you handle compliance?</AccordionTrigger>
            <AccordionContent>We design with disclaimers, risk language, and gated data blocks in mind, and can collaborate with your counsel or broker-dealer reviewers for final approval.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </Section>

      {/* Contact */}
      <Section id="contact" className="py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Tell us about your raise or investor portal</h2>
          <p className="mt-2 text-muted-foreground">We’ll respond within one business day with timelines and next steps.</p>
        </div>
        <Card className="max-w-3xl mx-auto">
          <CardContent className="pt-6 grid md:grid-cols-2 gap-4">
            <Input placeholder="Your name" />
            <Input placeholder="Email" type="email" />
            <Input placeholder="Fund / platform" />
            <Input placeholder="Target launch date" />
            <Textarea className="md:col-span-2" rows={5} placeholder="Share your goals, target investors, and data sources."/>
            <div className="md:col-span-2 flex items-center justify-between">
              <div className="text-xs text-muted-foreground flex items-center gap-2"><Shield className="w-3 h-3"/>No spam. Ever.</div>
              <Button size="lg">Request proposal</Button>
            </div>
          </CardContent>
        </Card>
      </Section>

      {/* Payment Methods */}
      <Section id="payment-info" className="py-16">
        <div className="max-w-3xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold">Choose a Payment Method</h2>
            <p className="mt-2 text-muted-foreground">Use the live hosted checkout links once pasted below. Until then, these buttons will prompt you to add links.</p>
          </div>
          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Pay with Card / Apple Pay / Google Pay</CardTitle>
                <CardDescription>Powered by Stripe Payment Links</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <Button onClick={() => {
                  const url = CHECKOUT_URLS.starter.stripe;
                  if (typeof url === "string" && url) window.location.href = url; else alert("Add your Starter Stripe Payment Link URL in CHECKOUT_URLS.starter.stripe.");
                }}>Pay via Stripe</Button>
                <div className="text-xs text-muted-foreground">Fast checkout • PCI compliant</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Pay with PayPal / Venmo</CardTitle>
                <CardDescription>PayPal-hosted checkout (no code)</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <Button variant="outline" onClick={() => {
                  const url = CHECKOUT_URLS.starter.paypal;
                  if (typeof url === "string" && url) window.location.href = url; else alert("Add your Starter PayPal Checkout URL in CHECKOUT_URLS.starter.paypal.");
                }}>Pay via PayPal</Button>
                <div className="text-xs text-muted-foreground">Supports Venmo in the PayPal flow</div>
              </CardContent>
            </Card>
          </div>
            <div className="mt-10 p-4 rounded-xl border bg-muted/40">
            <div className="font-medium mb-2">After payment, contact us to personalize your investor experience:</div>
            <div className="grid sm:grid-cols-3 gap-2 text-sm">
              <a href={`sms:${CONTACT.phoneTel}`} className="inline-flex items-center gap-2 border rounded-lg px-3 py-2"><Phone className="w-4 h-4"/> Text us</a>
              <a href={`mailto:${CONTACT.email}?subject=RealtyEdge%20Order`} className="inline-flex items-center gap-2 border rounded-lg px-3 py-2"><MessageSquare className="w-4 h-4"/> Email us</a>
              <a href={`tel:${CONTACT.phoneTel}`} className="inline-flex items-center gap-2 border rounded-lg px-3 py-2"><Phone className="w-4 h-4"/> Call us</a>
            </div>
          </div>
        </div>
      </Section>

      {/* After Payment */}
      <Section id="after-payment" className="py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold">Thanks — we got your order!</h2>
          <p className="mt-2 text-muted-foreground">Now tell us exactly which investor story, metrics, and compliance notes to highlight:</p>
          <div className="mt-6 grid sm:grid-cols-3 gap-4 text-sm">
            <a href={`sms:${CONTACT.phoneTel}`} className="inline-flex items-center gap-2 border rounded-lg px-3 py-2"><Phone className="w-4 h-4"/> Text us</a>
            <a href={`mailto:${CONTACT.email}?subject=RealtyEdge%20Project%20Details`} className="inline-flex items-center gap-2 border rounded-lg px-3 py-2"><MessageSquare className="w-4 h-4"/> Email us</a>
            <a href={`tel:${CONTACT.phoneTel}`} className="inline-flex items-center gap-2 border rounded-lg px-3 py-2"><Phone className="w-4 h-4"/> Call us</a>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t mt-16">
        <Section className="py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="font-extrabold text-xl">RealtyEdge</div>
            <p className="text-sm text-muted-foreground mt-2">Premium investor experiences for real estate capital markets.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge variant="secondary" className="rounded-full">Web Design</Badge>
              <Badge variant="secondary" className="rounded-full">Investor Relations</Badge>
              <Badge variant="secondary" className="rounded-full">Market Data</Badge>
            </div>
          </div>
          <div>
            <div className="font-semibold mb-2">Company</div>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li><a href="#work">Work</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Legal</div>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Get in touch</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2" data-testid="footer-phone"><Phone className="w-4 h-4"/> <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a></li>
              <li className="flex items-center gap-2"><Globe className="w-4 h-4"/> quicksites.example</li>
              <li className="flex items-center gap-2"><Timer className="w-4 h-4"/> Mon–Fri, 9–6</li>
            </ul>
          </div>
        </Section>
        <div className="text-center text-xs text-muted-foreground pb-8">© {new Date().getFullYear()} RealtyEdge. All rights reserved.</div>
      </footer>
    </div>
  );
}

function PricingCard({ tier, price, tagline, features, cta, highlight, onCtaClick, primaryTestId }) {
  return (
    <Card className={`max-w-3xl mx-auto mt-6 ${highlight ? 'ring-2 ring-primary' : ''} rounded-3xl`}>
      <CardHeader className="pb-0">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl">{tier}</CardTitle>
            <CardDescription>{tagline}</CardDescription>
          </div>
          {highlight && <Badge className="rounded-full">Most Popular</Badge>}
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="flex items-end gap-2">
          <div className="text-4xl font-extrabold">{price}</div>
          <div className="text-muted-foreground">one‑time</div>
        </div>
        <ul className="grid sm:grid-cols-2 gap-2 mt-4">
          {features.map((f, i) => (
            <li key={i} className="flex items-start gap-2 text-sm"><Check className="w-4 h-4 mt-0.5"/> {f}</li>
          ))}
        </ul>
        <div className="mt-6 flex items-center gap-3">
          <Button onClick={onCtaClick} data-testid={primaryTestId}>{cta}</Button>
          <Button variant="outline">Book a 15‑min call</Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Optional demo-only checkout modal (not used by default but kept for future)
export function CheckoutDialog({ open, onOpenChange, tier, price, phone, email }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg" data-testid="checkout-modal">
        <DialogHeader>
          <DialogTitle>Checkout — {tier}</DialogTitle>
          <DialogDescription>
            This demo modal keeps card fields on-page. For production, prefer hosted checkout (Stripe/PayPal) above.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3">
          <div className="grid gap-2">
            <Label htmlFor="card-name">Name on card</Label>
            <Input id="card-name" placeholder="Jane Doe" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="card-number">Card number</Label>
            <Input id="card-number" inputMode="numeric" placeholder="4242 4242 4242 4242" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="grid gap-2">
              <Label htmlFor="exp">Exp</Label>
              <Input id="exp" placeholder="MM/YY" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="cvc">CVC</Label>
              <Input id="cvc" placeholder="CVC" />
            </div>
          </div>
        </div>
        <DialogFooter className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button data-testid="pay-now">Pay {price}</Button>
          <div className="text-xs text-muted-foreground flex items-center gap-2"><Shield className="w-3 h-3"/>SSL secured • Demo only</div>
        </DialogFooter>
        <div className="mt-4 p-4 rounded-xl border bg-muted/40" data-testid="checkout-contact">
          <div className="font-medium mb-2">After payment, contact us to personalize your site:</div>
          <div className="grid sm:grid-cols-3 gap-2 text-sm">
            <a href={`sms:${phone}`} className="inline-flex items-center gap-2 border rounded-lg px-3 py-2" data-testid="contact-sms"><Phone className="w-4 h-4"/> Text us</a>
            <a href={`mailto:${email}?subject=RealtyEdge%20${tier}%20Order`} className="inline-flex items-center gap-2 border rounded-lg px-3 py-2" data-testid="contact-email"><MessageSquare className="w-4 h-4"/> Email us</a>
            <a href={`tel:${phone}`} className="inline-flex items-center gap-2 border rounded-lg px-3 py-2" data-testid="contact-call"><Phone className="w-4 h-4"/> Call us</a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/*******************************************************
 * Smoke tests (run in console):
 *   import { runSmokeTests } from './QuickSitesLanding'
 *   runSmokeTests().then(console.table)
 *******************************************************/
export async function runSmokeTests() {
  try {
    const { renderToString } = await import("react-dom/server");
    const html = renderToString(<QuickSitesLanding />);
    const tests = [
      { name: "Header phone visible", pass: html.includes("(910) 620-9167") && html.includes("tel:+19106209167") },
      { name: "Nav has Work link", pass: html.includes('href="#work"') },
      { name: "Hero CTA present", pass: html.includes("Book a launch") },
      { name: "Pricing tiers render", pass: html.includes("Analyst") && html.includes("Institutional") && html.includes("Platform") },
      { name: "Portfolio has 6 projects", pass: html.includes("Institutional site 6") },
      { name: "No object serialized", pass: !html.includes("[object Object]") },
      { name: "After-payment section present", pass: html.includes("after-payment") },
    ];

    // Also render the optional CheckoutDialog to ensure link templates are valid
    const { renderToString: r2s } = await import("react-dom/server");
      const modal = r2s(
      <CheckoutDialog open tier="Analyst" price="$1,250" phone={CONTACT.phoneTel} email={CONTACT.email} onOpenChange={() => {}} />
    );
    tests.push(
      { name: "Checkout dialog renders", pass: modal.includes("data-testid=\"checkout-modal\"") },
      { name: "Checkout contact block", pass: modal.includes("data-testid=\"checkout-contact\"") },
      { name: "Has sms link", pass: modal.includes(`sms:${CONTACT.phoneTel}`) },
      { name: "Has mailto link", pass: modal.includes(`mailto:${CONTACT.email}`) },
      { name: "Has tel link", pass: modal.includes(`tel:${CONTACT.phoneTel}`) },
    );

    return tests;
  } catch (e) {
    return [{ name: "Smoke tests failed to run", pass: false, error: String(e) }];
  }
}
