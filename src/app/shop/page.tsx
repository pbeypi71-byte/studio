
"use client"

import { useState, useMemo } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Filter, Search, Sparkles, Star } from "lucide-react"
import { useFirestore, useCollection } from "@/firebase"
import { collection } from "firebase/firestore"
import Image from "next/image"
import Link from "next/link"

export default function ShopPage() {
  const db = useFirestore()
  
  const productsQuery = useMemo(() => (
    db ? collection(db, "products") : null
  ), [db])

  const { data: products, loading } = useCollection<any>(productsQuery)

  const [activeCategory, setActiveCategory] = useState("All")
  const categories = ["All", "Masala Tree Plan", "T-Shirt", "Jeans", "Frock", "Kurta", "Kurti", "Suit", "Shoes", "Heels"]

  const filteredProducts = products?.filter((p: any) => 
    activeCategory === "All" || p.category === activeCategory
  )

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold tracking-[0.2em] uppercase">
              <Sparkles className="w-3 h-3" />
              Universal Selection
            </div>
            <h1 className="font-headline text-5xl md:text-6xl text-white italic">The Royal Collection</h1>
            <p className="text-muted-foreground uppercase tracking-[0.3em] text-[10px]">Expansive Treasures Across All Domains</p>
          </div>
          
          <div className="w-full lg:w-auto overflow-x-auto no-scrollbar pb-2">
            <div className="flex gap-2 min-w-max">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-300 border ${
                    activeCategory === cat 
                      ? 'gold-gradient text-background border-transparent shadow-lg shadow-primary/20 scale-105' 
                      : 'bg-secondary/50 text-muted-foreground hover:text-white border-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full" />
            <p className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">Summoning All Treasures...</p>
          </div>
        ) : filteredProducts?.length === 0 ? (
          <div className="text-center py-32 bg-secondary/20 rounded-[3rem] border border-dashed border-white/10">
            <Search className="w-16 h-16 text-muted-foreground mx-auto mb-6 opacity-10" />
            <p className="text-muted-foreground italic text-xl">The imperial vault is currently empty for this selection.</p>
            <Button 
              variant="link" 
              onClick={() => setActiveCategory("All")}
              className="text-gold uppercase tracking-widest text-xs mt-4 font-bold"
            >
              View Entire Collection
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-10">
            {filteredProducts?.map((product: any) => (
              <Link key={product.id} href={`/product/${product.id}`} className="group">
                <Card className="bg-secondary/30 border-white/5 overflow-hidden transition-all duration-500 hover:-translate-y-3 glass-morphism h-full flex flex-col">
                  <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                    <Image 
                      src={product.imageUrl} 
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-3 left-3">
                      <span className="text-[8px] font-bold text-background bg-gold px-2 py-0.5 rounded-full uppercase tracking-widest shadow-lg">
                        Premium
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6 text-center flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-center mb-2">
                        <div className="flex text-gold">
                          {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-2.5 h-2.5 fill-current" />)}
                        </div>
                      </div>
                      <p className="text-[9px] text-primary uppercase tracking-[0.3em] font-bold mb-2">{product.category}</p>
                      <h3 className="font-headline text-xl text-white mb-3 group-hover:text-gold transition-colors italic line-clamp-1">{product.name}</h3>
                    </div>
                    <div>
                      <div className="h-px bg-white/5 w-12 mx-auto mb-4" />
                      <p className="text-2xl font-headline text-gold italic">₹{product.price.toLocaleString()}</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {!loading && (
          <div className="mt-24 p-12 bg-primary/5 rounded-[3rem] border border-primary/10 text-center max-w-4xl mx-auto space-y-6">
            <Sparkles className="w-10 h-10 text-gold mx-auto" />
            <h2 className="font-headline text-3xl text-white italic">Global Marketplace Synergy</h2>
            <p className="text-muted-foreground leading-relaxed uppercase tracking-widest text-[10px]">
              Our royal collection aggregates the finest treasures from global alliances including <span className="text-white">Amazon</span>, <span className="text-white">Flipkart</span>, and <span className="text-white">Meesho</span>. 
              Every item is verified through the <span className="text-gold">Imperial Protocol</span> before being listed in our court.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
