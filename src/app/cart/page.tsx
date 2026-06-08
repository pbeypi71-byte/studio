
"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  ShoppingBag, 
  Trash2, 
  Heart, 
  Plus, 
  Minus, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  ChevronRight
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { useFirestore, useUser } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { useRouter } from "next/navigation"

interface CartItem {
  id: string
  name: string
  price: number
  imageUrl: string
  quantity: number
  category: string
}

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([])
  const [savedItems, setSavedItems] = useState<CartItem[]>([])
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const { toast } = useToast()
  const { user } = useUser()
  const db = useFirestore()
  const router = useRouter()

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('royal_cart') || '[]')
    const saved = JSON.parse(localStorage.getItem('royal_saved') || '[]')
    setItems(cart)
    setSavedItems(saved)
  }, [])

  const saveCart = (newItems: CartItem[]) => {
    setItems(newItems)
    localStorage.setItem('royal_cart', JSON.stringify(newItems))
    window.dispatchEvent(new Event('cart-updated'))
  }

  const updateQuantity = (id: string, delta: number) => {
    const newItems = items.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) }
      }
      return item
    })
    saveCart(newItems)
  }

  const removeItem = (id: string) => {
    const newItems = items.filter(item => item.id !== id)
    saveCart(newItems)
    toast({
      title: "Item Removed",
      description: "Treasures returned to the bazaar."
    })
  }

  const saveForLater = (item: CartItem) => {
    const newCart = items.filter(i => i.id !== item.id)
    const newSaved = [...savedItems, item]
    saveCart(newCart)
    setSavedItems(newSaved)
    localStorage.setItem('royal_saved', JSON.stringify(newSaved))
    toast({
      title: "Saved for Later",
      description: "Added to your imperial wishlist."
    })
  }

  const moveToCart = (item: CartItem) => {
    const newSaved = savedItems.filter(i => i.id !== item.id)
    const newCart = [...items, item]
    setSavedItems(newSaved)
    localStorage.setItem('royal_saved', JSON.stringify(newSaved))
    saveCart(newCart)
    toast({
      title: "Moved to Cart",
      description: "Treasure is back in your collection."
    })
  }

  const handleCheckout = async () => {
    if (!user) {
      toast({
        title: "Identification Required",
        description: "Please sign in to complete your royal acquisition.",
        variant: "destructive"
      })
      router.push("/login")
      return
    }

    if (!db || items.length === 0) return

    setIsCheckingOut(true)
    const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0)

    const orderData = {
      customerId: user.uid,
      customerName: user.displayName || "Royal Guest",
      customerEmail: user.email,
      items: items.map(i => ({
        productId: i.id,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
        imageUrl: i.imageUrl
      })),
      totalAmount: total,
      status: "pending",
      createdAt: serverTimestamp(),
      tracking: [
        { status: "pending", timestamp: new Date().toISOString(), label: "Order Placed" }
      ]
    }

    try {
      await addDoc(collection(db, "orders"), orderData)
      toast({
        title: "Order Dispatched",
        description: "Your treasures have been reserved in our system.",
      })
      saveCart([])
      router.push("/dashboard/customer")
    } catch (error) {
      console.error(error)
      toast({
        title: "Checkout Error",
        description: "The bazaar is currently busy. Please try again.",
        variant: "destructive"
      })
    } finally {
      setIsCheckingOut(false)
    }
  }

  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex items-center gap-3 mb-12">
          <ShoppingBag className="w-8 h-8 text-gold" />
          <h1 className="font-headline text-5xl text-white italic">Royal Selection</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-8">
            {items.length === 0 ? (
              <div className="text-center py-24 border border-dashed border-white/10 rounded-3xl">
                <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-6 opacity-20" />
                <p className="text-muted-foreground italic text-xl mb-6">Your royal cart awaits its first treasure.</p>
                <Button className="gold-gradient text-background px-8 h-12 font-bold rounded-full" asChild>
                  <Link href="/shop">Explore Bazzaar</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <Card key={item.id} className="bg-secondary/30 border-white/5 overflow-hidden glass-morphism group">
                    <div className="flex flex-col sm:flex-row">
                      <div className="relative w-full sm:w-48 aspect-square bg-muted shrink-0">
                        <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                      </div>
                      <CardContent className="p-6 flex-1 flex flex-col justify-between">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[10px] text-gold uppercase tracking-widest font-bold px-2 py-0.5 bg-gold/10 border border-gold/20 rounded-full">
                                {item.category}
                              </span>
                              <div className="flex items-center gap-1 text-green-400 text-[10px] font-bold uppercase tracking-widest">
                                <ShieldCheck className="w-3 h-3" /> Royal Quality
                              </div>
                            </div>
                            <h3 className="font-headline text-2xl text-white italic">{item.name}</h3>
                          </div>
                          <p className="text-2xl font-headline text-gold italic">₹{item.price}</p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
                          <div className="flex items-center bg-background rounded-full border border-white/10 p-1">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="h-8 w-8 rounded-full hover:bg-white/5"
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <span className="w-10 text-center text-sm font-bold text-white">{item.quantity}</span>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="h-8 w-8 rounded-full hover:bg-white/5"
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>

                          <div className="flex items-center gap-4">
                            <button 
                              onClick={() => saveForLater(item)}
                              className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground hover:text-white flex items-center gap-1 transition-colors"
                            >
                              <Heart className="w-3 h-3" /> Save For Later
                            </button>
                            <button 
                              onClick={() => removeItem(item.id)}
                              className="text-[10px] uppercase tracking-widest font-bold text-destructive hover:text-destructive/80 flex items-center gap-1 transition-colors"
                            >
                              <Trash2 className="w-3 h-3" /> Remove
                            </button>
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {/* Saved Items */}
            {savedItems.length > 0 && (
              <div className="pt-12">
                <h2 className="font-headline text-3xl text-white italic mb-6">Saved for Later</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {savedItems.map((item) => (
                    <Card key={item.id} className="bg-secondary/30 border-white/5 overflow-hidden glass-morphism">
                      <div className="flex items-center gap-4 p-4">
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                          <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-white font-bold text-sm truncate">{item.name}</h4>
                          <p className="text-gold text-sm font-bold">₹{item.price}</p>
                          <Button 
                            variant="link" 
                            onClick={() => moveToCart(item)}
                            className="text-primary text-[10px] uppercase font-bold p-0 h-auto mt-2 tracking-widest"
                          >
                            Move to Cart <ChevronRight className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Checkout Summary */}
          <div className="space-y-6">
            <Card className="bg-secondary/30 border-white/5 glass-morphism overflow-hidden sticky top-24">
              <div className="p-6 border-b border-white/5">
                <h3 className="font-headline text-2xl text-white italic">Order Summary</h3>
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="text-white">₹{total}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Royal Delivery</span>
                  <span className="text-green-400 font-bold uppercase text-[10px] tracking-widest">Complimentary</span>
                </div>
                <div className="h-px bg-white/5 my-4" />
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Total Amount</p>
                    <p className="text-3xl font-headline text-gold italic">₹{total}</p>
                  </div>
                  <Button 
                    className="gold-gradient text-background font-bold px-8 h-12 rounded-full group" 
                    disabled={items.length === 0 || isCheckingOut}
                    onClick={handleCheckout}
                  >
                    {isCheckingOut ? "Processing..." : "Checkout"} <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
              <div className="bg-primary/5 p-4 border-t border-white/5 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest leading-relaxed">
                  Proceed to acquire these treasures and they will be verified for <span className="text-gold">Imperial Quality</span> before dispatch.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
