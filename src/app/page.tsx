
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/layout/Navbar"
import { Button } from "@/components/ui/button"
import { Sparkles, ArrowRight, ShieldCheck, Zap, Star, Globe, Heart } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-fashion")
  const products = PlaceHolderImages.filter(img => img.id.startsWith("product-")).slice(0, 4)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] overflow-hidden flex items-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src={heroImage?.imageUrl || ""} 
            alt="Hero Fashion" 
            fill 
            className="object-cover opacity-60 scale-105 animate-pulse-slow"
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
                <Link href="/shop">Start Shopping</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-gold text-gold font-bold text-base px-8 h-14 rounded-full hover:bg-gold/10" asChild>
                <Link href="/stylist">Consult AI Stylist</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-headline text-4xl text-white mb-2 italic">Royal Selection</h2>
              <p className="text-muted-foreground tracking-widest uppercase text-xs">Handpicked Excellence</p>
            </div>
            <Link href="/shop" className="text-primary hover:underline flex items-center gap-1 group">
              View Collection <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((item, idx) => (
              <Link key={idx} href={`/product/${idx}`} className="group space-y-4">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/5 bg-muted">
                  <Image 
                    src={item.imageUrl} 
                    alt={item.description}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4">
                    <Button size="icon" variant="secondary" className="rounded-full w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform bg-gradient-to-t from-background/90 to-transparent">
                    <Button className="w-full gold-gradient text-background font-bold rounded-xl">Quick Buy</Button>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-headline text-white group-hover:text-gold transition-colors">{item.description}</h3>
                  <p className="text-primary font-bold">₹{(idx + 1) * 2999}.00</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-20 border-y border-border">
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
              <h3 className="font-headline text-xl text-gold italic">Affiliate Reach</h3>
              <p className="text-muted-foreground text-sm max-w-[250px]">Access thousands of products from partner marketplaces like Amazon and Myntra, all in one royal suite.</p>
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
            </div>
            <div>
              <h4 className="font-headline text-white mb-6 italic">Navigation</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><Link href="/shop" className="hover:text-primary">New Arrivals</Link></li>
                <li><Link href="/stylist" className="hover:text-primary">AI Stylist</Link></li>
                <li><Link href="/affiliate" className="hover:text-primary">Global Partners</Link></li>
                <li><Link href="/sellers" className="hover:text-primary">Become a Seller</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline text-white mb-6 italic">Support</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><Link href="/contact" className="hover:text-primary">Contact Us</Link></li>
                <li><Link href="/faq" className="hover:text-primary">FAQs</Link></li>
                <li><Link href="/shipping" className="hover:text-primary">Shipping Policy</Link></li>
                <li><Link href="/returns" className="hover:text-primary">Return Center</Link></li>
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
