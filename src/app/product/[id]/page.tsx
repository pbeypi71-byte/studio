"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import { Navbar } from "@/components/layout/Navbar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Heart, ShoppingBag, Star, Share2, ShieldCheck, Sparkles, MessageSquare, Check } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { productReviewSummarizer } from "@/ai/flows/product-review-summarizer"
import { useToast } from "@/hooks/use-toast"
import { useFirestore, useDoc } from "@/firebase"
import { doc } from "firebase/firestore"

export default function ProductDetailPage() {
  const { id } = useParams()
  const db = useFirestore()
  const { toast } = useToast()
  
  const [loadingAI, setLoadingAI] = useState(false)
  const [aiSummary, setAiSummary] = useState<string | null>(null)
  const [added, setAdded] = useState(false)

  // Support both dummy products and Firestore products
  const productRef = db && id && (id as string).length > 10 ? doc(db, "products", id as string) : null
  const { data: firestoreProduct } = useDoc<any>(productRef)

  const productIdx = parseInt(id as string) || 0
  const productImages = PlaceHolderImages.filter(img => img.id.startsWith("product-"))
  const dummyImage = productImages[productIdx % productImages.length]

  const product = firestoreProduct ? {
    id: id as string,
    name: firestoreProduct.name,
    price: firestoreProduct.price,
    description: firestoreProduct.description,
    imageUrl: firestoreProduct.imageUrl,
    category: firestoreProduct.category
  } : {
    id: id as string,
    name: dummyImage?.description || "Luxury Essential",
    price: 2999 * (productIdx + 1),
    description: "Experience the epitome of luxury with this handcrafted masterpiece.",
    imageUrl: dummyImage?.imageUrl || "",
    category: "Premium Couture"
  }

  const mockReviews = [
    "The quality of the silk is unparalleled. It feels like wearing a cloud of gold.",
    "Breathtaking design! Received so many compliments at the royal gala.",
    "Shipping was incredibly fast. The packaging alone was worth the premium.",
    "Slightly different color than the photo but still stunningly luxurious.",
    "Fits perfectly. The sizing guide was very accurate for premium fits."
  ]

  const getAISummary = async () => {
    setLoadingAI(true)
    try {
      const { summary } = await productReviewSummarizer({ reviews: mockReviews })
      setAiSummary(summary)
    } catch (error) {
      console.error(error)
    } finally {
      setLoadingAI(false)
    }
  }

  useEffect(() => {
    getAISummary()
  }, [])

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem('royal_cart') || '[]')
    const existing = cart.find((item: any) => item.id === product.id)
    
    if (existing) {
      existing.quantity += 1
    } else {
      cart.push({ ...product, quantity: 1 })
    }

    localStorage.setItem('royal_cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('cart-updated'))
    
    setAdded(true)
    toast({
      title: "Added to Cart",
      description: `${product.name} is now in your collection.`,
    })
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Gallery */}
          <div className="space-y-6">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/5 bg-secondary/30">
              <Image 
                src={product.imageUrl} 
                alt={product.name} 
                fill 
                className="object-cover"
                priority
              />
              <div className="absolute top-6 right-6 flex flex-col gap-3">
                <Button variant="secondary" size="icon" className="rounded-full shadow-xl bg-background/80 hover:bg-white"><Heart className="w-5 h-5 text-accent" /></Button>
                <Button variant="secondary" size="icon" className="rounded-full shadow-xl bg-background/80 hover:bg-white"><Share2 className="w-5 h-5" /></Button>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="mb-6 space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
                <ShieldCheck className="w-4 h-4" />
                Verified Royal Quality
              </div>
              <h1 className="font-headline text-5xl text-white italic leading-tight">{product.name}</h1>
              <div className="flex items-center gap-4 py-2">
                <div className="flex items-center gap-1 text-gold">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
                  <span className="text-sm text-muted-foreground ml-1">(128 Reviews)</span>
                </div>
                <div className="h-4 w-px bg-border" />
                <div className="text-sm text-green-400 font-bold uppercase tracking-widest text-[10px]">In Stock</div>
              </div>
            </div>

            <div className="mb-8">
              <p className="text-3xl font-headline text-gold italic">₹{product.price}.00</p>
            </div>

            <div className="space-y-6 mb-10">
              <div className="flex gap-4">
                <Button 
                  size="lg" 
                  onClick={handleAddToCart}
                  className={`flex-1 font-bold h-14 text-lg rounded-2xl shadow-xl transition-all ${added ? 'bg-green-500 text-white' : 'gold-gradient text-background shadow-primary/20'}`}
                >
                  {added ? <Check className="w-5 h-5 mr-2" /> : <ShoppingBag className="w-5 h-5 mr-2" />}
                  {added ? "Added!" : "Add to Cart"}
                </Button>
                <Button size="lg" variant="outline" className="border-gold text-gold font-bold h-14 px-8 rounded-2xl hover:bg-gold/10">
                  Buy Now
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-secondary/30 border border-white/5 space-y-2">
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Seller</p>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full gold-gradient" />
                  <p className="text-sm font-medium text-white truncate">The Silk Empire</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-secondary/30 border border-white/5 space-y-2">
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Category</p>
                <p className="text-sm font-medium text-white italic truncate">{product.category}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Info Tabs */}
        <Tabs defaultValue="reviews" className="w-full">
          <TabsList className="w-full justify-start bg-transparent border-b border-border rounded-none h-14 gap-8">
            <TabsTrigger value="details" className="data-[state=active]:bg-transparent data-[state=active]:text-gold data-[state=active]:border-b-2 border-gold rounded-none uppercase text-xs tracking-widest font-bold">Product Details</TabsTrigger>
            <TabsTrigger value="reviews" className="data-[state=active]:bg-transparent data-[state=active]:text-gold data-[state=active]:border-b-2 border-gold rounded-none uppercase text-xs tracking-widest font-bold">Customer Reviews</TabsTrigger>
          </TabsList>
          
          <TabsContent value="details" className="pt-12">
            <div className="max-w-2xl text-muted-foreground leading-relaxed space-y-4">
              <p>{product.description}</p>
              <ul className="space-y-2 list-disc pl-5">
                <li>100% Premium Quality Certified</li>
                <li>Hand-inspected for saritorial excellence</li>
                <li>Signature Royal Bazzaar verification tag included</li>
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="pt-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-8">
                {mockReviews.map((review, i) => (
                  <div key={i} className="space-y-3 pb-8 border-b border-white/5 last:border-0">
                    <div className="flex items-center gap-2">
                      <div className="flex text-gold">
                        {[1, 2, 3, 4, 5].map(s => <Star key={s} className={`w-3 h-3 ${s === 5 ? 'opacity-50' : 'fill-current'}`} />)}
                      </div>
                      <span className="text-xs text-white font-bold">Verified Buyer</span>
                    </div>
                    <p className="text-sm text-muted-foreground italic leading-relaxed">"{review}"</p>
                  </div>
                ))}
              </div>

              {/* AI Summary Sidebar */}
              <div className="space-y-6">
                <Card className="glass-morphism border-primary/20 bg-primary/5">
                  <CardHeader className="flex flex-row items-center gap-2 pb-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    <CardTitle className="font-headline text-lg italic text-gold">AI Opinion Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {loadingAI ? (
                      <div className="space-y-3 py-4">
                        <div className="h-4 bg-white/5 rounded w-full" />
                        <div className="h-4 bg-white/5 rounded w-5/6" />
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground leading-relaxed italic">{aiSummary || "The overall sentiment is overwhelmingly positive, highlighting the exceptional royal presentation."}</p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
