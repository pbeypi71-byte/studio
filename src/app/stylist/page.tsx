
"use client"

import { useState } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, ShoppingBag, Wand2, Loader2, ArrowRight } from "lucide-react"
import { royalStylistProductRecommendations, type RoyalStylistProductRecommendationsOutput } from "@/ai/flows/royal-stylist-product-recommendations"
import Image from "next/image"

export default function StylistPage() {
  const [profile, setProfile] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<RoyalStylistProductRecommendationsOutput | null>(null)

  const handleConsult = async () => {
    if (!profile.trim()) return
    setLoading(true)
    try {
      const data = await royalStylistProductRecommendations({ styleProfile: profile })
      setResult(data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3 h-3" />
            Concierge Service
          </div>
          <h1 className="font-headline text-5xl text-white italic">Royal Personal Stylist</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Describe your fashion mood, upcoming event, or aesthetic preferences, and our AI-powered concierge will curate the perfect wardrobe for you.
          </p>
        </div>

        <Card className="glass-morphism border-gold mb-12">
          <CardContent className="pt-6 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gold tracking-widest uppercase">Describe Your Style Profile</label>
              <Textarea 
                placeholder="Example: I'm attending a formal evening gala in Milan. I love deep emerald tones, velvet textures, and want something that feels modern yet regal. My body type is athletic."
                className="min-h-[150px] bg-secondary/50 border-border focus:border-primary/50 text-white"
                value={profile}
                onChange={(e) => setProfile(e.target.value)}
              />
            </div>
            <Button 
              className="w-full gold-gradient text-background font-bold h-14 text-lg rounded-xl flex items-center gap-2 disabled:opacity-50"
              onClick={handleConsult}
              disabled={loading || !profile.trim()}
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
              {loading ? "Consulting the Oracle..." : "Get Personalized Recommendations"}
            </Button>
          </CardContent>
        </Card>

        {result && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <section className="space-y-6">
              <h2 className="font-headline text-3xl text-white italic border-b border-border pb-4">Curated Items</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {result.itemRecommendations.map((item, i) => (
                  <Card key={i} className="bg-secondary/30 border-white/5 hover:border-primary/30 transition-colors group">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] uppercase tracking-widest text-primary px-2 py-1 bg-primary/10 rounded-full border border-primary/20">{item.category}</span>
                        <ShoppingBag className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <CardTitle className="font-headline text-xl text-white mt-2 italic">{item.productName}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.reason}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="font-headline text-3xl text-white italic border-b border-border pb-4">Outfit Ensembles</h2>
              <div className="space-y-8">
                {result.outfitSuggestions.map((outfit, i) => (
                  <div key={i} className="flex flex-col md:flex-row gap-8 bg-secondary/20 p-8 rounded-2xl border border-white/5">
                    <div className="flex-1 space-y-4">
                      <h3 className="font-headline text-2xl text-gold italic">{outfit.outfitDescription}</h3>
                      <div className="space-y-2">
                        <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">The Components</p>
                        <ul className="grid grid-cols-1 gap-2">
                          {outfit.items.map((component, ci) => (
                            <li key={ci} className="flex items-center gap-2 text-muted-foreground">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                              {component}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Button variant="outline" className="border-gold text-gold hover:bg-gold/10 group mt-4">
                        Shop This Look <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                    <div className="w-full md:w-48 aspect-[3/4] relative rounded-xl overflow-hidden border border-border bg-muted shrink-0">
                      <Image 
                        src={`https://picsum.photos/seed/outfit-${i}/300/400`}
                        alt="Outfit Visualization"
                        fill
                        className="object-cover opacity-70"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  )
}
