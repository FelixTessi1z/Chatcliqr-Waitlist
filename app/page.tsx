"use client"

import { supabase } from '@/lib/supabase';
import type React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { MessageSquare, Sparkles, CheckCircle2, ArrowRight } from "lucide-react"
import { useState, useEffect } from "react"

export default function WaitlistPage() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [testimonialName, setTestimonialName] = useState("")
  const [testimonialRole, setTestimonialRole] = useState("")
  const [testimonialQuote, setTestimonialQuote] = useState("")
  const [testimonialSubmitted, setTestimonialSubmitted] = useState(false)
  const [testimonialLoading, setTestimonialLoading] = useState(false)
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)
  const [waitlistCount, setWaitlistCount] = useState(0);
// In your WaitlistPage component, replace the two handlers:

useEffect(() => {
  const fetchCount = async () => {
    const { count, error } = await supabase
      .from('waitlist_entries')
      .select('*', { count: 'exact', head: true });
    
    if (error) {
      console.error('Count error:', error);
    } else {
      setWaitlistCount(count || 0);
    }
  };
  
  fetchCount();
}, []);

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await fetch('/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || 'Submission failed');
    }

    setSubmitted(true);
    setEmail('');
    fetchCount();
    setTimeout(() => setSubmitted(false), 3000);
  } catch (error) {
    console.error('Error submitting email:', error);
    alert('Oops—try again! Check console for details.');
  } finally {
    setLoading(false);
  }
};

const handleTestimonialSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setTestimonialLoading(true);

  try {
    const response = await fetch('/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        email: 'testimonial@example.com',  // Optional; use a placeholder or add email field
        name: testimonialName,
        role: testimonialRole,
        testimonialQuote 
      }),
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || 'Submission failed');
    }

    setTestimonialSubmitted(true);
    setTestimonialName('');
    setTestimonialRole('');
    setTestimonialQuote('');
    fetchCount();
    setTimeout(() => setTestimonialSubmitted(false), 3000);
  } catch (error) {
    console.error('Error submitting testimonial:', error);
    alert('Oops—try again! Check console for details.');
  } finally {
    setTestimonialLoading(false);
  }
};

  const waitlistStats = [
    { number: "0+", label: "People on waitlist" },
    { number: "50+", label: "Countries" },
    { number: "Coming", label: "Q1 2026 or sooner" },
  ]

  const featuredTestimonials = [
    {
      quote: "Can't wait to try Chatcliqr. This is exactly what my business needs.",
      author: "Sarah M.",
      role: "eCommerce Founder",
    },
    {
      quote: "Finally, a no-code chatbot solution that's affordable and powerful!",
      author: "James R.",
      role: "Agency Owner",
    },
    {
      quote: "The waitlist updates are amazing. Already planning my first bot.",
      author: "Emma T.",
      role: "SaaS CEO",
    },
  ]

  const featureHighlights = [
    {
      icon: "🤖",
      title: "AI-Powered",
      description: "Trained on your data to understand your business",
    },
    {
      icon: "⚡",
      title: "Lightning Fast",
      description: "Responds in milliseconds, 24/7 without downtime",
    },
    {
      icon: "🔧",
      title: "Easy Setup",
      description: "No coding required. Set up in minutes",
    },
    {
      icon: "📈",
      title: "Measurable Results",
      description: "Track ROI with detailed analytics",
    },
  ]

  const earlyBirdPerks = [
    { perk: "Lifetime 20% discount on all plans", icon: "💰" },
    { perk: "Priority support and onboarding", icon: "⭐" },
    { perk: "Early access to new features", icon: "🚀" },
    { perk: "Custom integration assistance", icon: "🔗" },
    { perk: "Exclusive community badge", icon: "🏆" },
    { perk: "1-on-1 setup call with founder", icon: "👋" },
  ]

  const faqItems = [
    {
      question: "When will Chatcliqr be available?",
      answer: "We're launching in Q1 2025. Early access members will get first dibs with special pricing.",
    },
    {
      question: "How much will it cost?",
      answer:
        "Starting at just $49/month for the Hobby plan with 2,000 messages. Early adopters get 20% lifetime discount on Hobby ($39) and Standard plan ($119).",
    },
    {
      question: "Do I need technical skills?",
      answer:
        "Not at all! Chatcliqr is designed for non-technical users. You can train and deploy a chatbot in under 5 minutes.",
    },
    {
      question: "What data sources can I use?",
      answer:
        "You can train your chatbot on your website, PDFs, documents, FAQs, and even existing knowledge bases. We support all major file formats.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Yes. We use AES-256 encryption, comply with GDPR, and your data is never used to train external models. Enterprise security is standard across all plans.",
    },
    {
      question: "Can I integrate with my existing tools?",
      answer:
        "Chatcliqr integrates with Zapier, Make, Slack, Teams, WhatsApp, and 100+ other platforms. Custom integrations available on Pro plans.",
    },
    {
      question: "What if I need help?",
      answer:
        "We offer email support for all plans, priority support for Standard and Pro plans, and 1-on-1 setup calls for early access members.",
    },
    {
      question: "Can I cancel anytime?",
      answer:
        "Yes, cancel anytime with no lock-in contracts. Early bird subscribers get their discount for life, even if they downgrade.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="glass sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <MessageSquare className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold">Chatcliqr</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Badge variant="secondary" className="text-sm px-4 py-1.5 glass justify-center mx-auto">
            <Sparkles className="h-3.5 w-3.5 mr-1.5" />
            Join the waitlist — early access coming soon
          </Badge>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
            AI Chatbots That Actually Work — Without the Complexity
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Automate customer conversations, capture leads, and scale your business with AI. Train your chatbot in
            minutes, not months. No code required.
          </p>

          {/* Waitlist Form */}
          <div className="pt-4 max-w-md mx-auto">
            {submitted ? (
              <Card className="glass-strong border-primary/50 bg-primary/5 animate-in fade-in duration-500">
                <CardContent className="py-6 text-center space-y-3">
                  <CheckCircle2 className="h-8 w-8 text-primary mx-auto" />
                  <p className="font-semibold text-foreground">You're on the list! 🎉</p>
                  <p className="text-sm text-muted-foreground">We'll notify you as soon as Chatcliqr is ready.</p>
                </CardContent>
              </Card>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 px-4 py-3 rounded-lg glass bg-card/40 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                  <Button type="submit" disabled={loading} className="px-6 shadow-lg shadow-primary/25 btn-click">
                    {loading ? "Joining..." : "Join"}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">We'll send updates only when we launch. No spam.</p>
              </form>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-md mx-auto pt-12">
            {waitlistStats.map((stat, idx) => (
              <div
                key={idx}
                className="animate-in fade-in slide-in-from-bottom-4 duration-1000"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <p className="text-2xl font-bold text-primary">{stat.number}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Counter - Now as a Card for Separation */}
          <div className="mt-8 md:mt-12 text-center">
            <Card className="glass-strong border-primary/30 max-w-sm mx-auto shadow-lg">
              <CardContent className="py-6 px-4 space-y-2">
                <p className="text-2xl font-bold text-primary">{waitlistCount}/100 Locked at $39 Forever</p>
                <p className="text-sm text-muted-foreground">First 100 get lifetime rates—spots filling!</p>
                {waitlistCount >= 100 && <p className="text-red-500 font-semibold">Spots full—join for priority!</p>}
              </CardContent>
            </Card>
          </div>
        </div>
        
      </section>

      {/* Feature Highlights Section */}
      <section className="container mx-auto px-4 py-20 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Why Chatcliqr Stands Out</h2>
            <p className="text-muted-foreground">Built for founders who want results, not complexity</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {featureHighlights.map((feature, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-lg hover:glass-strong transition-all duration-300 hover:scale-105 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 duration-1000"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="text-4xl mb-3">{feature.icon}</div>
                <p className="font-semibold text-foreground mb-2">{feature.title}</p>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Early Bird Perks Section */}
      <section className="container mx-auto px-4 py-20 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Exclusive Early Bird Perks</h2>
            <p className="text-muted-foreground">Join the waitlist and unlock these benefits</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {earlyBirdPerks.map((perk, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-lg flex items-center gap-4 hover:glass-strong transition-all duration-300 hover:scale-105 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 duration-1000"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="text-2xl">{perk.icon}</div>
                <p className="font-medium text-foreground">{perk.perk}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Chatcliqr Section */}
      <section className="container mx-auto px-4 py-20 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              Why founders are excited about Chatcliqr
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "⚡",
                title: "5-Minute Setup",
                description: "Train your chatbot on your website, docs, or PDFs. No coding, no complexity.",
              },
              {
                icon: "💰",
                title: "10x More Affordable",
                description: "Starting at $39/mo with 2,000 messages. Compare that to $500+ alternatives.",
              },
              {
                icon: "🚀",
                title: "Instant Deployment",
                description: "Embed your bot on any website with one line of code. Ready to go immediately.",
              },
              {
                icon: "📊",
                title: "Real Analytics",
                description: "Track conversations, engagement, and performance in real-time.",
              },
              {
                icon: "🔒",
                title: "Enterprise Security",
                description:
                  "End-to-end encryption, GDPR compliant, and your data never used to train external models.",
              },
              {
                icon: "🌍",
                title: "Global Scale",
                description: "Works in 50+ countries. Powered by OpenAI's GPT-5 for natural conversations.",
              },
            ].map((feature, idx) => (
              <Card
                key={idx}
                className="glass hover:glass-strong transition-all duration-300 hover:scale-105 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 duration-1000"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <CardHeader>
                  <div className="text-4xl mb-3">{feature.icon}</div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Share Your Thoughts</h2>
            <p className="text-muted-foreground">
              Tell us what you think about Chatcliqr — and get featured on our site just like the testimonials above
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Featured Testimonials */}
            <div className="space-y-6">
              <h3 className="font-semibold text-lg mb-4">Featured on Our Site</h3>
              {featuredTestimonials.map((testimonial, idx) => (
                <Card
                  key={idx}
                  className="glass hover:glass-strong transition-all duration-300 hover:scale-105 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 duration-1000"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <CardContent className="pt-6 space-y-4">
                    <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{testimonial.author}</p>
                      <p className="text-xs text-primary">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Testimonial Form */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Submit Your Testimonial</h3>
              {testimonialSubmitted ? (
                <Card className="glass-strong border-primary/50 bg-primary/5 animate-in fade-in duration-500">
                  <CardContent className="py-8 text-center space-y-3">
                    <CheckCircle2 className="h-8 w-8 text-primary mx-auto" />
                    <p className="font-semibold text-foreground">Thank you! 🎉</p>
                    <p className="text-sm text-muted-foreground">
                      We'll review your testimonial and feature it on our site soon.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <form onSubmit={handleTestimonialSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Your Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={testimonialName}
                      onChange={(e) => setTestimonialName(e.target.value)}
                      required
                      className="w-full px-4 py-2.5 rounded-lg glass bg-card/40 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Your Role</label>
                    <input
                      type="text"
                      placeholder="CEO, Founder, etc."
                      value={testimonialRole}
                      onChange={(e) => setTestimonialRole(e.target.value)}
                      required
                      className="w-full px-4 py-2.5 rounded-lg glass bg-card/40 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Your Testimonial</label>
                    <textarea
                      placeholder="What do you think about Chatcliqr? (50-200 characters)"
                      value={testimonialQuote}
                      onChange={(e) => setTestimonialQuote(e.target.value)}
                      required
                      minLength={50}
                      maxLength={200}
                      rows={4}
                      className="w-full px-4 py-2.5 rounded-lg glass bg-card/40 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm resize-none"
                    />
                    <p className="text-xs text-muted-foreground">{testimonialQuote.length}/200 characters</p>
                  </div>

                  <Button
                    type="submit"
                    disabled={testimonialLoading}
                    className="w-full shadow-lg shadow-primary/25 btn-click"
                  >
                    {testimonialLoading ? "Submitting..." : "Submit & Get Featured"}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Best testimonials will be featured on our site and in marketing materials.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* What's Coming Section */}
      <section className="container mx-auto px-4 py-20 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">What you can do with Chatcliqr</h2>
            <p className="text-muted-foreground">All features come included, starting at $39/mo</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: "🛍️",
                title: "Automate E-Commerce Support",
                desc: "Answer product questions 24/7, handle returns, capture leads.",
              },
              {
                icon: "💬",
                title: "WhatsApp & Web Chat",
                desc: "Automate DMs and website conversations across all platforms.",
              },
              {
                icon: "📞",
                title: "Lead Qualification",
                desc: "Pre-qualify leads and collect contact info automatically.",
              },
              {
                icon: "🌐",
                title: "Multi-Language Support",
                desc: "Serve customers worldwide in their preferred language.",
              },
              {
                icon: "📊",
                title: "Advanced Analytics",
                desc: "Track metrics that matter: response time, satisfaction, conversion rate.",
              },
              {
                icon: "🎨",
                title: "White-Label Option",
                desc: "Rebrand as your own and resell to clients (Pro plan).",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-lg hover:glass-strong transition-all duration-300 hover:scale-105 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 duration-1000"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="text-3xl mb-3">{feature.icon}</div>
                <p className="font-semibold text-foreground mb-2">{feature.title}</p>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 py-20 border-t border-border">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Everything you need to know about Chatcliqr</p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, idx) => (
              <div
                key={idx}
                className="glass rounded-lg overflow-hidden hover:glass-strong transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-1000"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-card/50 transition-colors duration-200 btn-click"
                >
                  <span className="font-semibold text-foreground text-left">{item.question}</span>
                  <span className={`text-xl transition-transform duration-300 ${openFAQ === idx ? "rotate-180" : ""}`}>
                    ▼
                  </span>
                </button>

                {openFAQ === idx && (
                  <div className="px-6 py-4 border-t border-border/30 bg-card/20 animate-in fade-in slide-in-from-top-2 duration-300">
                    <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto">
          <Card className="glass-strong border-primary/30 shadow-2xl shadow-primary/10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <CardContent className="text-center space-y-8 py-16 px-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                  Get early access and shape the future of Chatcliqr
                </h2>
                <p className="text-muted-foreground text-lg mb-8">
                  Join 2,500+ founders and business owners getting ready to automate their customer conversations.
                </p>
              </div>

              {submitted ? (
                <Card className="glass-strong border-primary/50 bg-primary/5">
                  <CardContent className="py-6 text-center space-y-3">
                    <CheckCircle2 className="h-8 w-8 text-primary mx-auto" />
                    <p className="font-semibold text-foreground">You're in! 🎉</p>
                    <p className="text-sm text-muted-foreground">Check your email for launch updates.</p>
                  </CardContent>
                </Card>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 max-w-md mx-auto">
                  <div className="flex gap-2">
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="flex-1 px-4 py-3 rounded-lg glass bg-card/40 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                    <Button type="submit" disabled={loading} className="px-6 shadow-lg shadow-primary/25 btn-click">
                      {loading ? (
                        "Joining..."
                      ) : (
                        <>
                          Join <ArrowRight className="h-4 w-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">No spam. Unsubscribe anytime.</p>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border glass mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">© 2025 Chatcliqr — AI chatbots built for humans.</p>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                Twitter
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                LinkedIn
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Privacy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
