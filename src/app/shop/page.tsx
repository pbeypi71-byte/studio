"use client"

import { useState } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Filter, Search } from "lucide-react"
import { useFirestore, useCollection } from "@/firebase"
import { collection } from "firebase/firestore"
import Image from "next/image"
import Link from "next/link"

export default function ShopPage() {
  const db = useFirestore()
  const { data: products, loading } = useCollection<any>(
    db ? collection(db, "products") : null
  )

  const [activeCategory, setActiveCategory] = useState("All")
  const categories = ["All", "T-Shirt", "Jeans", "Frock", "Kurta", "Kurti", "Suit", "Shoes", "Heels"]

  const filteredProducts = products?.filter((p: any) => 
    activeCategory === "All" || p.category === activeCategory
  )

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <h1 className="font-headline text-5xl text-white italic mb-2">The Royal Collection</h1>
            <p className="text-muted-foreground uppercase tracking-widest text-xs">Curated Excellence for the Discerning</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeCategory === cat 
                    ? 'gold-gradient text-background' 
                    : 'bg-secondary/50 text-muted-foreground hover:text-white border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center p-24">
            <p className="text-gold uppercase tracking-widest text-xs">Summoning items...</p>
          </div>
        ) : filteredProducts?.length === 0 ? (
          <div className="text-center py-24 bg-secondary/10 rounded-3xl border border-white/5">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
            <p className="text-muted-foreground italic text-lg">No treasures found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts?.map((product: any) => (
              <Link key={product.id} href={`/product/${product.id}`} className="group">
                <Card className="bg-secondary/30 border-white/5 overflow-hidden transition-transform duration-500 hover:-translate-y-2">
                  <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                    <Image 
                      src={product.imageUrl} 
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="sm" className="gold-gradient text-background font-bold rounded-full">
                        <ShoppingBag className="w-4 h-4 mr-2" /> View Details
                      </Button>
                    </div>
                  </div>
                  <CardContent className="p-4 text-center">
                    <p className="text-[10px] text-primary uppercase tracking-[0.2em] font-bold mb-1">{product.category}</p>
                    <h3 className="font-headline text-lg text-white mb-2 group-hover:text-gold transition-colors italic">{product.name}</h3>
                    <p className="text-gold font-bold italic">₹{product.price}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
