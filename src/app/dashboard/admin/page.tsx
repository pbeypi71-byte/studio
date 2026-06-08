"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  ShoppingBag, 
  Plus, 
  Package,
  Loader2,
  Trash2,
  Lock,
  Image as ImageIcon,
  CheckCircle2,
  Camera
} from "lucide-react"
import { useFirestore, useCollection, useUser } from "@/firebase"
import { collection, addDoc, deleteDoc, doc, serverTimestamp, query, orderBy } from "firebase/firestore"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"

export default function AdminDashboard() {
  const { user, loading: userLoading } = useUser()
  const db = useFirestore()
  const router = useRouter()
  const { toast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const ADMIN_EMAIL = "pbeypi71@gmail.com"

  const productsQuery = db ? query(collection(db, "products"), orderBy("createdAt", "desc")) : null
  const { data: products, loading: loadingProducts } = useCollection<any>(productsQuery)

  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    imageUrl: "",
    category: "T-Shirt",
    stock: "50"
  })

  useEffect(() => {
    if (!userLoading && (!user || user.email !== ADMIN_EMAIL)) {
      router.push("/login")
    }
  }, [user, userLoading, router])

  if (userLoading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-gold" /></div>
  }

  if (!user || user.email !== ADMIN_EMAIL) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Lock className="w-12 h-12 text-destructive mx-auto" />
          <h1 className="text-2xl font-headline italic text-white">Access Forbidden</h1>
          <p className="text-muted-foreground">Only the Supreme Admin can view this chamber.</p>
          <Button onClick={() => router.push("/")} variant="outline">Return Home</Button>
        </div>
      </div>
    )
  }

  const handleCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 1024 * 1024 * 2) { // 2MB Limit for Base64
        toast({
          variant: "destructive",
          title: "Image Too Large",
          description: "Please select an image smaller than 2MB."
        })
        return
      }
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData({ ...formData, imageUrl: reader.result as string })
        toast({
          title: "Photo Captured",
          description: "Royal image successfully attached."
        })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddProduct = () => {
    if (!db || !formData.name || !formData.price || !formData.imageUrl) {
      toast({
        variant: "destructive",
        title: "Incomplete Details",
        description: "Please provide all essential product information, including a photo."
      })
      return
    }

    setIsAdding(true)

    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      sellerId: user.uid,
      createdAt: serverTimestamp()
    }

    addDoc(collection(db, "products"), productData)
      .then(() => {
        setIsAdding(false)
        setFormData({ name: "", description: "", price: "", imageUrl: "", category: "T-Shirt", stock: "50" })
        toast({
          title: "Product Listed",
          description: `${formData.name} has been added to the marketplace.`,
        })
      })
      .catch(async (err) => {
        const error = new FirestorePermissionError({
          path: "products",
          operation: "create",
          requestResourceData: productData
        })
        errorEmitter.emit("permission-error", error)
        setIsAdding(false)
      })
  }

  const handleDeleteProduct = (id: string, name: string) => {
    if (!db) return
    const docRef = doc(db, "products", id)
    deleteDoc(docRef)
      .then(() => {
        toast({
          title: "Product Removed",
          description: `${name} has been taken off the shelves.`,
        })
      })
      .catch(async () => {
        const error = new FirestorePermissionError({
          path: docRef.path,
          operation: "delete"
        })
        errorEmitter.emit("permission-error", error)
      })
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="font-headline text-4xl text-white italic">Royal Inventory Command</h1>
            <p className="text-muted-foreground uppercase tracking-widest text-[10px] mt-1">Managed by: {user.email}</p>
          </div>
          <div className="bg-primary/10 border border-primary/20 px-4 py-2 rounded-full flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-gold" />
            <span className="text-[10px] text-gold font-bold uppercase tracking-widest">Admin Authenticated</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Product Form */}
          <Card className="bg-secondary/30 border-white/5 h-fit glass-morphism sticky top-24">
            <CardHeader>
              <CardTitle className="font-headline text-2xl italic text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-gold" />
                Add New Treasure
              </CardTitle>
              <CardDescription className="text-[10px] uppercase tracking-widest">Populate the marketplace</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-widest">Product Name</Label>
                <Input 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="bg-background border-white/10 focus:border-gold/50"
                  placeholder="e.g. Imperial Silk Kurta"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-widest">Price (₹)</Label>
                  <Input 
                    type="number"
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: e.target.value})}
                    className="bg-background border-white/10"
                    placeholder="2999"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-widest">Category</Label>
                  <select 
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    className="flex h-10 w-full rounded-md border border-white/10 bg-background px-3 py-2 text-sm outline-none focus:border-gold/50"
                  >
                    {["T-Shirt", "Jeans", "Frock", "Kurta", "Kurti", "Suit", "Shoes", "Heels"].map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-widest">Product Image</Label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <ImageIcon className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input 
                      value={formData.imageUrl.startsWith('data:') ? 'Captured image attached' : formData.imageUrl}
                      onChange={e => setFormData({...formData, imageUrl: e.target.value})}
                      placeholder="URL or capture photo..."
                      className="bg-background border-white/10 pl-10"
                    />
                  </div>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="border-gold text-gold hover:bg-gold/10"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    hidden 
                    accept="image/*" 
                    capture="environment" 
                    onChange={handleCapture}
                  />
                </div>
                {formData.imageUrl && (
                  <div className="mt-2 relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-black/20">
                    <Image src={formData.imageUrl} alt="Preview" fill className="object-contain" />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-widest">Description</Label>
                <Textarea 
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="bg-background border-white/10 min-h-[100px]"
                  placeholder="Describe the royal quality..."
                />
              </div>
              <Button 
                onClick={handleAddProduct}
                disabled={isAdding}
                className="w-full gold-gradient text-background font-bold h-12 rounded-xl"
              >
                {isAdding ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                List on Bazzaar
              </Button>
            </CardContent>
          </Card>

          {/* Current Inventory */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-2xl text-white italic">Current Marketplace Selection</h2>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full">{products?.length || 0} Products Total</span>
            </div>
            
            {loadingProducts ? (
              <div className="flex flex-col items-center justify-center p-24 space-y-4">
                <Loader2 className="w-8 h-8 animate-spin text-gold" />
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Summoning inventory...</p>
              </div>
            ) : products?.length === 0 ? (
              <div className="text-center py-24 border border-dashed border-white/10 rounded-3xl">
                <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                <p className="text-muted-foreground italic">The royal treasury is currently empty.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products?.map((p: any) => (
                  <Card key={p.id} className="bg-secondary/30 border-white/5 flex overflow-hidden group glass-morphism hover:border-gold/20 transition-all">
                    <div className="relative w-28 h-full bg-muted shrink-0 overflow-hidden">
                      {p.imageUrl ? (
                        <Image src={p.imageUrl} alt={p.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center"><ImageIcon className="w-6 h-6 text-muted-foreground" /></div>
                      )}
                    </div>
                    <CardContent className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-bold text-white text-sm line-clamp-1">{p.name}</h4>
                          <span className="text-[8px] text-gold bg-gold/10 border border-gold/20 px-2 py-0.5 rounded-full uppercase tracking-widest font-bold whitespace-nowrap">{p.category}</span>
                        </div>
                        <p className="text-[10px] text-muted-foreground line-clamp-2 mt-1 leading-relaxed">{p.description}</p>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <span className="font-bold text-white italic text-base">₹{p.price}</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => handleDeleteProduct(p.id, p.name)}
                          className="text-destructive hover:bg-destructive/10 h-8 w-8 rounded-full"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
