import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/layout/Navbar"
import { Button } from "@/components/ui/button"
import { Sparkles, ArrowRight, ShieldCheck, Zap, Globe, Heart, ShoppingBag, ExternalLink, Mail } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-fashion")
  const categories = PlaceHolderImages.filter(img => img.id.startsWith("cat-"))

  const partners = [
    { 
      name: "Amazon", 
      url: "https://www.amazon.in", 
      color: "bg-[#FF9900]", 
      logo: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M15.93 17.13c-1.47.81-2.79 1.34-4.33 1.34-2.39 0-4.51-1.39-4.51-4.02 0-3.11 2.54-4.54 5.99-4.54.91 0 1.76.06 2.49.18V9.1c0-1.29-.62-2.18-2.18-2.18-1.21 0-2.33.64-3.15 1.54L8.33 7.15C9.52 5.86 11.23 5 13.37 5c3.27 0 4.67 1.95 4.67 4.79v5.33c0 .87.35 1.25.68 1.63l-1.39 1.15c-.4-.46-.71-.85-.82-1.42l-.58.65zm-2.08-5.71c-.55-.07-1.12-.11-1.74-.11-2.14 0-3.61.64-3.61 2.46 0 1.45.98 2.27 2.48 2.27 1.34 0 2.41-.62 2.87-1.76v-2.86z"/>
          <path d="M5.42 20.13c3.15 2.11 8.01 2.87 11.66 1.87 1.33-.37 2.66-.99 3.51-1.84.28-.28.18-.54-.15-.43-.91.31-2.16.63-3.23.63-3.6 0-7.25-1.57-9.5-3.83-.24-.24-.46-.14-.24.16.89 1.22 1.92 2.37 3.32 3.01.2.09.28.1.1.2-.18.1-.4.21-.59.3-.19.09-.34.18-.56.17-1.22-.05-2.27-.47-3.13-1.07-.35-.25-.63-.12-.34.33.15.22.45.45.65.65z"/>
        </svg>
      )
    },
    { 
      name: "Flipkart", 
      url: "https://www.flipkart.com", 
      color: "bg-[#2874F0]", 
      logo: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"/>
        </svg>
      )
    },
    { 
      name: "Meesho", 
      url: "https://www.meesho.com", 
      color: "bg-[#f43397]", 
      logo: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z"/>
        </svg>
      )
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] overflow-hidden flex items-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src={heroImage?.imageUrl || "https://picsum.photos/seed/royal-hero/1920/1080"} 
            alt="Hero Fashion" 
            fill 
            className="object-cover opacity-60 scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
              <Sparkles className="w-3 h-3" />
              Welcome to the Throne
            </div>
            <h1 className="font-headline text-6xl md:text-8xl text-white leading-[1.1]">
              Elevate Your <br />
              <span className="text-gold italic">Aesthetic</span>
            </h1>
            <p className="text-lg text-muted-foreground font-body max-w-md">
              Discover a curated collection of premium fashion from trusted global sellers. Royal Bazzaar — where luxury meets legacy.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="gold-gradient text-background font-bold text-base px-8 h-14 rounded-full hover:scale-105 transition-transform" asChild>
                <Link href="#categories">Start Shopping</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-gold text-gold font-bold text-base px-8 h-14 rounded-full hover:bg-gold/10" asChild>
                <Link href="/stylist">Consult AI Stylist</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Marketplaces */}
      <section className="py-16 bg-secondary/50 border-y border-white/5 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-center gap-10">
            <div className="text-center space-y-2">
              <p className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold">Official Alliance</p>
              <h2 className="font-headline text-2xl text-white italic">Global Marketplace Partners</h2>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 md:gap-12">
              {partners.map((p) => (
                <a 
                  key={p.name} 
                  href={p.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-4 group transition-all"
                >
                  <div className={`w-20 h-20 rounded-3xl ${p.color} flex items-center justify-center text-white shadow-2xl shadow-black/40 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-300 border border-white/10`}>
                    {p.logo}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-white font-bold tracking-widest text-[10px] uppercase group-hover:text-gold transition-colors">{p.name}</span>
                    <ExternalLink className="w-3 h-3 text-muted-foreground" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section id="categories" className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-headline text-4xl text-white mb-2 italic">Royal Categories</h2>
              <p className="text-muted-foreground tracking-widest uppercase text-xs">Explore Our Finest Selections</p>
            </div>
            <Link href="/shop" className="text-primary hover:underline flex items-center gap-1 group">
              View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((item, idx) => (
              <Link key={idx} href={`/shop?category=${item.id.replace('cat-', '')}`} className="group space-y-4">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/5 bg-muted">
                  <Image 
                    src={item.imageUrl} 
                    alt={item.description}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    data-ai-hint={item.imageHint}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ShoppingBag className="w-8 h-8 text-gold mb-2" />
                    <span className="text-white font-bold uppercase tracking-tighter text-sm">Shop {item.description.split(' ').pop()}</span>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest group-hover:text-gold transition-colors">{item.description}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="font-headline text-xl text-gold italic">Certified Sellers</h3>
              <p className="text-muted-foreground text-sm max-w-[250px]">Every merchant undergoes a rigorous KYC process to ensure only the finest reach your doorstep.</p>
            </div>
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center text-accent mb-2">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="font-headline text-xl text-accent italic">Royal Speed</h3>
              <p className="text-muted-foreground text-sm max-w-[250px]">Global delivery logistics ensuring your premium acquisitions arrive with haste and care.</p>
            </div>
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="font-headline text-xl text-gold italic">Global Reach</h3>
              <p className="text-muted-foreground text-sm max-w-[250px]">We connect you with major marketplaces like Amazon and Flipkart for an ultimate shopping experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-border bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 gold-gradient rounded-full flex items-center justify-center">
                  <span className="font-headline text-lg font-bold text-background">R</span>
                </div>
                <h1 className="font-headline text-lg font-bold text-gold">ROYAL BAZZAAR</h1>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The ultimate destination for luxury fashion and elite marketplace experiences. Curating beauty, one stitch at a time.
              </p>
              <div className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-widest">
                <Mail className="w-4 h-4" /> royal@gmail.com
              </div>
            </div>
            <div>
              <h4 className="font-headline text-white mb-6 italic">Navigation</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><Link href="/shop" className="hover:text-primary">New Arrivals</Link></li>
                <li><Link href="/stylist" className="hover:text-primary">AI Stylist</Link></li>
                <li><a href="https://amazon.in" target="_blank" className="hover:text-primary">Amazon Global</a></li>
                <li><a href="https://flipkart.com" target="_blank" className="hover:text-primary">Flipkart Deals</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline text-white mb-6 italic">Support</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><Link href="/contact" className="hover:text-primary">Contact Us</Link></li>
                <li><Link href="/contact" className="hover:text-primary">Provide Feedback</Link></li>
                <li><Link href="/faq" className="hover:text-primary">FAQs</Link></li>
                <li><Link href="/shipping" className="hover:text-primary">Shipping Policy</Link></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-headline text-white mb-6 italic">Newsletter</h4>
              <p className="text-sm text-muted-foreground">Join our elite circle for early access and royal offers.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Your Email" className="bg-background border border-border px-4 py-2 rounded-lg outline-none flex-1 text-sm focus:border-primary/50" />
                <Button className="gold-gradient text-background">Join</Button>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground uppercase tracking-widest">
            <p>&copy; 2024 Royal Bazzaar. All Rights Reserved.</p>
            <div className="flex gap-6">
              <Link href="/terms" className="hover:text-white">Terms</Link>
              <Link href="/privacy" className="hover:text-white">Privacy</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
