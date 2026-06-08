
"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import { Navbar } from "@/components/layout/Navbar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, ShoppingBag, Star, Share2, ShieldCheck, Sparkles, MessageSquare } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { productReviewSummarizer } from "@/ai/flows/product-review-summarizer"

export default function ProductDetailPage() {
  const { id } = useParams()
  const [loadingAI, setLoadingAI] = useState(false)
  const [aiSummary, setAiSummary] = useState<string | null>(null)
  
  const productIdx = parseInt(id as string) || 0
  const productImages = PlaceHolderImages.filter(img => img.id.startsWith("product-"))
  const currentImage = productImages[productIdx % productImages.length]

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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Gallery */}
          <div className="space-y-6">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/5 bg-secondary/30">
              <Image 
                src={currentImage?.imageUrl || ""} 
                alt="Product Image" 
                fill 
                className="object-cover"
              />
              <div className="absolute top-6 right-6 flex flex-col gap-3">
                <Button variant="secondary" size="icon" className="rounded-full shadow-xl bg-background/80 hover:bg-white"><Heart className="w-5 h-5 text-accent" /></Button>
                <Button variant="secondary" size="icon" className="rounded-full shadow-xl bg-background/80 hover:bg-white"><Share2 className="w-5 h-5" /></Button>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {productImages.slice(0, 4).map((img, i) => (
                <div key={i} className={`aspect-square rounded-xl overflow-hidden cursor-pointer border-2 ${i === 0 ? 'border-primary' : 'border-transparent opacity-60'}`}>
                  <Image src={img.imageUrl} alt="Thumbnail" width={200} height={200} className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="mb-6 space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
                <ShieldCheck className="w-4 h-4" />
                Verified Royal Listing
              </div>
              <h1 className="font-headline text-5xl text-white italic leading-tight">{currentImage?.description || "Luxury Essential"}</h1>
              <div className="flex items-center gap-4 py-2">
                <div className="flex items-center gap-1 text-gold">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
                  <span className="text-sm text-muted-foreground ml-1">(128 Reviews)</span>
                </div>
                <div className="h-4 w-px bg-border" />
                <div className="text-sm text-green-400 font-bold">In Stock</div>
              </div>
            </div>

            <div className="mb-8">
              <p className="text-3xl font-headline text-gold italic">₹{2999 * (productIdx + 1)}.00</p>
              <p className="text-muted-foreground line-through text-sm">₹{3999 * (productIdx + 1)}.00</p>
            </div>

            <div className="space-y-6 mb-10">
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Select Size</label>
                <div className="flex gap-3">
                  {['S', 'M', 'L', 'XL', 'Custom'].map(size => (
                    <button key={size} className="w-14 h-14 rounded-xl border border-border flex items-center justify-center text-sm hover:border-gold hover:text-gold transition-colors text-white font-medium">
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <Button size="lg" className="flex-1 gold-gradient text-background font-bold h-14 text-lg rounded-2xl shadow-xl shadow-primary/20">
                  <ShoppingBag className="w-5 h-5 mr-2" /> Add to Cart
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
                  <p className="text-sm font-medium text-white">The Silk Empire</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-secondary/30 border border-white/5 space-y-2">
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Category</p>
                <p className="text-sm font-medium text-white italic">Premium Couture</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Info Tabs */}
        <Tabs defaultValue="reviews" className="w-full">
          <TabsList className="w-full justify-start bg-transparent border-b border-border rounded-none h-14 gap-8">
            <TabsTrigger value="details" className="data-[state=active]:bg-transparent data-[state=active]:text-gold data-[state=active]:border-b-2 border-gold rounded-none uppercase text-xs tracking-widest font-bold">Product Details</TabsTrigger>
            <TabsTrigger value="reviews" className="data-[state=active]:bg-transparent data-[state=active]:text-gold data-[state=active]:border-b-2 border-gold rounded-none uppercase text-xs tracking-widest font-bold">Customer Reviews</TabsTrigger>
            <TabsTrigger value="shipping" className="data-[state=active]:bg-transparent data-[state=active]:text-gold data-[state=active]:border-b-2 border-gold rounded-none uppercase text-xs tracking-widest font-bold">Shipping & Returns</TabsTrigger>
          </TabsList>
          
          <TabsContent value="details" className="pt-12">
            <div className="max-w-2xl text-muted-foreground leading-relaxed space-y-4">
              <p>Experience the epitome of luxury with this handcrafted masterpiece. Every stitch reflects centuries of sartorial tradition combined with contemporary elegance.</p>
              <ul className="space-y-2 list-disc pl-5">
                <li>100% Premium Mulberry Silk</li>
                <li>Hand-embroided gold-thread trim</li>
                <li>Ethically sourced materials from approved global branches</li>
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
                      <span className="text-xs text-muted-foreground ml-auto">Feb {12 + i}, 2024</span>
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
                        <div className="h-4 bg-white/5 rounded w-full animate-pulse" />
                        <div className="h-4 bg-white/5 rounded w-5/6 animate-pulse" />
                        <div className="h-4 bg-white/5 rounded w-4/6 animate-pulse" />
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground leading-relaxed italic">{aiSummary || "The overall sentiment is overwhelmingly positive, highlighting the exceptional silk quality and royal presentation."}</p>
                    )}
                  </CardContent>
                </Card>

                <div className="p-6 rounded-3xl bg-secondary/30 border border-white/5 text-center space-y-4">
                  <MessageSquare className="w-8 h-8 text-muted-foreground mx-auto" />
                  <p className="text-xs text-muted-foreground">Own this product? Share your experience with the community.</p>
                  <Button variant="outline" className="w-full border-border">Write a Review</Button>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="shipping" className="pt-12">
            <div className="max-w-2xl text-muted-foreground leading-relaxed space-y-4">
              <p>We provide insured global shipping for all our premium items. Every order is tracked and confirmed through our secure wallet system.</p>
              <div className="p-4 rounded-xl bg-secondary/50 border border-white/5">
                <p className="text-sm font-bold text-white mb-2">Delivery Times:</p>
                <ul className="text-xs space-y-2">
                  <li>Standard Royal: 3-5 Business Days</li>
                  <li>International Concierge: 7-10 Business Days</li>
                  <li>Express Imperial: 24-48 Hours (Available in select cities)</li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
