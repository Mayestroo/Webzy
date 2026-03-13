import { useEffect } from "react"
import { motion } from "framer-motion"
import { 
  Send, 
  Palette, 
  ShoppingBag, 
  MessageSquare, 
  BarChart3, 
  Globe, 
  Check, 
  ArrowRight, 
  Play,
  Smartphone,
  Book,
  Laptop,
  Shirt,
  Coffee,
  Sparkles,
  Settings,
  Dumbbell,
  Pizza,
  Gamepad2,
  Gem,
  Flower2,
  Instagram,
  Menu,
  X
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useState } from "react"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
}

const stagger = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 }
}

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.add("dark")
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-brand-primary/30">
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-brand-primary/10 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-brand-secondary/10 blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center font-display font-bold text-white text-xl">
              W
            </div>
            <span className="font-display text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-secondary">
              WEBZY
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">How it Works</a>
            <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" className="text-sm font-medium">Log in</Button>
            <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white rounded-full px-6">
              Get Started Free
            </Button>
          </div>

          <button className="md:hidden text-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-16 inset-x-0 bg-background border-b border-white/5 p-6 space-y-4 shadow-xl"
          >
            <a href="#features" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Features</a>
            <a href="#how-it-works" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>How it Works</a>
            <a href="#pricing" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Pricing</a>
            <hr className="border-white/5" />
            <Button className="w-full bg-brand-primary text-white">Get Started Free</Button>
          </motion.div>
        )}
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="pt-20 pb-32 px-6 overflow-hidden">
          <div className="container mx-auto max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                <Badge variant="outline" className="bg-brand-primary/10 border-brand-primary/20 text-brand-primary px-4 py-1 rounded-full text-sm font-medium">
                  ✨ Powered by AI Website Generation
                </Badge>
                <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
                  Your Business <br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-secondary">
                    Deserves a Real Website
                  </span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
                  Create a professional website in 10 minutes. No code needed. 
                  Import your products from Telegram or Instagram and start selling instantly.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-brand-primary hover:bg-brand-primary/90 text-white text-lg h-14 px-8 rounded-full shadow-lg shadow-brand-primary/25">
                    Start Free <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 text-lg h-14 px-8 rounded-full">
                    <Play className="mr-2 w-5 h-5 fill-current" /> Watch Demo
                  </Button>
                </div>
                <div className="flex items-center gap-4 pt-4">
                  <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-muted overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-foreground font-semibold">2,000+</span> business owners joined this week
                  </p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, type: "spring" }}
                className="relative"
              >
                <div className="relative z-10 rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-sm shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
                    alt="Webzy Dashboard" 
                    className="rounded-xl w-full h-auto shadow-2xl"
                  />
                  {/* Floating elements */}
                  <div className="absolute -bottom-6 -left-6 bg-card border border-white/10 p-4 rounded-xl shadow-2xl animate-float">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                        <Check className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Website Status</p>
                        <p className="text-sm font-bold">Online & Published</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -top-6 -right-6 bg-card border border-white/10 p-4 rounded-xl shadow-2xl animate-float [animation-delay:1.5s]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-primary/20 flex items-center justify-center text-brand-primary">
                        <ShoppingBag className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">New Order</p>
                        <p className="text-sm font-bold">+$124.00 from WhatsApp</p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Glow effect */}
                <div className="absolute inset-0 bg-brand-primary/20 blur-[100px] -z-10 rounded-full" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 px-6 relative overflow-hidden">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Built for growth, designed for simplicity</h2>
              <p className="text-xl text-muted-foreground">Everything you need to run your business online without the complexity of traditional builders.</p>
            </div>

            <motion.div 
              variants={stagger}
              initial="initial"
              whileInView="whileInView"
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {[
                { icon: Send, title: "Telegram Import", desc: "Import products directly from your Telegram channel or group in one click." },
                { icon: Palette, title: "Beautiful Templates", desc: "20+ business-specific templates designed to convert visitors into customers." },
                { icon: ShoppingBag, title: "Product Catalog", desc: "Showcase unlimited products with high-quality photos and variants." },
                { icon: MessageSquare, title: "WhatsApp Orders", desc: "Let customers order via chat. No complex checkout, just direct communication." },
                { icon: BarChart3, title: "Analytics Dashboard", desc: "Track visitors, popular products, and sales performance in real-time." },
                { icon: Globe, title: "Free Subdomain", desc: "Get yourstore.webzy.io instantly, or connect your own custom domain." }
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  variants={fadeInUp}
                  className="group p-8 rounded-3xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-300 hover:border-brand-primary/30"
                >
                  <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-24 px-6 bg-white/[0.02]">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center mb-20">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Launch in 3 Simple Steps</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              {[
                { step: "01", title: "Choose your business type", desc: "Select from 50+ categories to get a tailormade template.", icon: Sparkles },
                { step: "02", title: "Import your products", desc: "Connect Telegram, Instagram, or add items manually with AI help.", icon: Send },
                { step: "03", title: "Publish and share", desc: "Your store is live! Share your link and start receiving orders.", icon: Globe }
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="relative space-y-6 text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary mx-auto flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-brand-primary/20">
                    <step.icon className="w-10 h-10" />
                    <div className="absolute -top-2 -right-2 bg-background border border-white/10 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold">{step.title}</h3>
                  <p className="text-muted-foreground">{step.desc}</p>
                  {i < 2 && (
                    <div className="hidden lg:block absolute top-10 -right-6 w-12 h-[2px] bg-gradient-to-r from-brand-primary/50 to-transparent" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Business Types Showcase */}
        <section className="py-24 overflow-hidden">
          <div className="container mx-auto px-6 mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center">Templates for Every Business</h2>
          </div>
          
          <div className="flex flex-col gap-8">
            <div className="flex animate-[scroll_40s_linear_infinite] whitespace-nowrap gap-6 px-6">
              {[
                { name: "Phone Shop", icon: Smartphone },
                { name: "Bookstore", icon: Book },
                { name: "PC Store", icon: Laptop },
                { name: "Clothing", icon: Shirt },
                { name: "Café", icon: Coffee },
                { name: "Beauty", icon: Sparkles },
                { name: "Auto Parts", icon: Settings },
                { name: "Gym", icon: Dumbbell },
                { name: "Restaurant", icon: Pizza },
                { name: "Gaming", icon: Gamepad2 },
                { name: "Jewelry", icon: Gem },
                { name: "Florist", icon: Flower2 }
              ].map((type, i) => (
                <div key={i} className="flex-none flex items-center gap-3 bg-white/5 border border-white/10 px-8 py-4 rounded-2xl hover:bg-white/10 transition-colors cursor-default group">
                  <type.icon className="w-6 h-6 text-brand-primary group-hover:scale-110 transition-transform" />
                  <span className="text-lg font-medium">{type.name}</span>
                </div>
              ))}
              {/* Duplicate for infinite scroll effect */}
              {[
                { name: "Phone Shop", icon: Smartphone },
                { name: "Bookstore", icon: Book },
                { name: "PC Store", icon: Laptop },
                { name: "Clothing", icon: Shirt },
                { name: "Café", icon: Coffee },
                { name: "Beauty", icon: Sparkles },
                { name: "Auto Parts", icon: Settings },
                { name: "Gym", icon: Dumbbell },
                { name: "Restaurant", icon: Pizza },
                { name: "Gaming", icon: Gamepad2 },
                { name: "Jewelry", icon: Gem },
                { name: "Florist", icon: Flower2 }
              ].map((type, i) => (
                <div key={`dup-${i}`} className="flex-none flex items-center gap-3 bg-white/5 border border-white/10 px-8 py-4 rounded-2xl hover:bg-white/10 transition-colors cursor-default group">
                  <type.icon className="w-6 h-6 text-brand-primary group-hover:scale-110 transition-transform" />
                  <span className="text-lg font-medium">{type.name}</span>
                </div>
              ))}
            </div>
          </div>

          <style dangerouslySetInnerHTML={{ __html: `
            @keyframes scroll {
              from { transform: translateX(0); }
              to { transform: translateX(calc(-50% - 12px)); }
            }
          `}} />
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 px-6 relative">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Simple, Transparent Pricing</h2>
              <p className="text-xl text-muted-foreground">Start for free and scale as your business grows.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Free */}
              <motion.div 
                variants={fadeInUp}
                initial="initial"
                whileInView="whileInView"
                className="p-8 rounded-3xl border border-white/5 bg-white/5 flex flex-col"
              >
                <h3 className="text-xl font-bold mb-2">Free</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">$0</span>
                  <span className="text-muted-foreground">/mo</span>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {[
                    "Up to 20 products",
                    "webzy.io subdomain",
                    "WEBZY branding",
                    "Basic templates",
                    "WhatsApp orders"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground">
                      <Check className="w-5 h-5 text-brand-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full border-white/10 rounded-xl h-12">Get Started</Button>
              </motion.div>

              {/* Business */}
              <motion.div 
                variants={fadeInUp}
                initial="initial"
                whileInView="whileInView"
                className="p-8 rounded-3xl border-2 border-brand-primary bg-brand-primary/5 flex flex-col relative scale-105 shadow-2xl shadow-brand-primary/10"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
                <h3 className="text-xl font-bold mb-2">Business</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">$9</span>
                  <span className="text-muted-foreground">/mo</span>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {[
                    "Unlimited products",
                    "Custom domain",
                    "Telegram import",
                    "Remove branding",
                    "Advanced analytics",
                    "Priority support"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-brand-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl h-12">Get Started</Button>
              </motion.div>

              {/* Pro */}
              <motion.div 
                variants={fadeInUp}
                initial="initial"
                whileInView="whileInView"
                className="p-8 rounded-3xl border border-white/5 bg-white/5 flex flex-col"
              >
                <h3 className="text-xl font-bold mb-2">Pro</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">$29</span>
                  <span className="text-muted-foreground">/mo</span>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {[
                    "Everything in Business",
                    "Online payments",
                    "Multi-language support",
                    "API access",
                    "Dedicated manager",
                    "Custom integrations"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground">
                      <Check className="w-5 h-5 text-brand-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full border-white/10 rounded-xl h-12">Get Started</Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 px-6 bg-white/[0.02]">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center mb-20">
              <h2 className="font-display text-4xl font-bold mb-6">Loved by Small Businesses</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Sarah J.", role: "Boutique Owner", text: "I imported my entire Instagram catalog in minutes. My sales have increased by 40% since I launched my Webzy site.", avatar: "https://i.pravatar.cc/100?img=32" },
                { name: "Michael R.", role: "Tech Gadgets", text: "The Telegram import is a game changer. I used to manage orders manually, now everything is organized in one place.", avatar: "https://i.pravatar.cc/100?img=12" },
                { name: "Elena K.", role: "Florist", text: "I'm not a tech person at all, but I built my site on my phone while at the flower market. It's so easy!", avatar: "https://i.pravatar.cc/100?img=44" }
              ].map((t, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="p-8 rounded-3xl bg-card border border-white/5 space-y-6"
                >
                  <div className="flex gap-1 text-brand-secondary">
                    {[1,2,3,4,5].map(star => <Sparkles key={star} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-lg italic text-muted-foreground">"{t.text}"</p>
                  <div className="flex items-center gap-4">
                    <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full" />
                    <div>
                      <p className="font-bold">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6">
          <div className="container mx-auto max-w-5xl">
            <div className="relative rounded-[40px] bg-gradient-to-br from-brand-primary to-brand-secondary p-12 md:p-20 overflow-hidden text-center">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
              <div className="relative z-10 space-y-8">
                <h2 className="font-display text-4xl md:text-6xl font-bold text-white">Ready to grow your business online?</h2>
                <p className="text-xl text-white/80 max-w-2xl mx-auto">Join 10,000+ business owners who are already selling with WEBZY.</p>
                <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                  <Input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="h-14 bg-white/10 border-white/20 text-white placeholder:text-white/50 rounded-2xl px-6"
                  />
                  <Button className="h-14 bg-white text-brand-primary hover:bg-white/90 rounded-2xl px-8 font-bold">
                    Start Now
                  </Button>
                </form>
                <p className="text-sm text-white/60">No credit card required. 14-day free trial of Business features.</p>
              </div>
              {/* Decorative circles */}
              <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
            <div className="col-span-2 lg:col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center font-display font-bold text-white text-xl">
                  W
                </div>
                <span className="font-display text-2xl font-bold">WEBZY</span>
              </div>
              <p className="text-muted-foreground max-w-xs">The easiest way for small business owners to create a professional online presence.</p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary/20 hover:text-brand-primary transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary/20 hover:text-brand-primary transition-all">
                  <Send className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary/20 hover:text-brand-primary transition-all">
                  <MessageSquare className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6">Product</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="#features" className="hover:text-brand-primary transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-brand-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Templates</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Releases</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="#" className="hover:text-brand-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Support</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="#" className="hover:text-brand-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">API Docs</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Status</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2026 WEBZY AI. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-foreground">Privacy Policy</a>
              <a href="#" className="hover:text-foreground">Terms of Service</a>
              <a href="#" className="hover:text-foreground">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
