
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
  Trash2,
  Lock,
  Image as ImageIcon,
  CheckCircle2,
  Camera,
  TrendingUp,
  Wallet,
  Edit2,
  Save,
  X
} from "lucide-react"
import { useFirestore, useCollection, useUser } from "@/firebase"
import { collection, addDoc, deleteDoc, doc, serverTimestamp, query, orderBy, updateDoc } from "firebase/firestore"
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

  const ordersQuery = db ? collection(db, "orders") : null
  const { data: orders } = useCollection<any>(ordersQuery)

  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [newPrice, setNewPrice] = useState("")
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
    return <div className="min-h-screen bg-background"></div>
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
      if (file.size > 1024 * 1024 * 2) {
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
        description: "Please provide all essential product information."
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

  const handleUpdatePrice = (id: string) => {
    if (!db || !newPrice) return
    const priceValue = parseFloat(newPrice)
    const docRef = doc(db, "products", id)
    
    updateDoc(docRef, { price: priceValue })
      .then(() => {
        toast({
          title: "Price Updated",
          description: "The royal treasury has adjusted the value."
        })
        setEditingId(null)
        setNewPrice("")
      })
      .catch(async () => {
        const error = new FirestorePermissionError({
          path: docRef.path,
          operation: "update",
          requestResourceData: { price: priceValue }
        })
        errorEmitter.emit("permission-error", error)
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

  const totalRevenue = orders?.reduce((sum: number, order: any) => sum + (order.totalAmount || 0), 0) || 0
  const platformCommission = totalRevenue * 0.1 // 10% commission

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="font-headline text-4xl text-white italic">Royal Command & Economics</h1>
            <p className="text-muted-foreground uppercase tracking-widest text-[10px] mt-1">Sovereign Control: {user.email}</p>
          </div>
          <div className="bg-primary/10 border border-primary/20 px-4 py-2 rounded-full flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-gold" />
            <span className="text-[10px] text-gold font-bold uppercase tracking-widest">Supreme Admin Access</span>
          </div>
        </div>

        {/* Economic Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="bg-secondary/30 border-white/5 glass-morphism overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <TrendingUp className="w-20 h-20 text-gold" />
            </div>
            <CardContent className="p-8">
              <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground font-bold mb-2">Total Marketplace Revenue</p>
              <h2 className="text-5xl font-headline text-white italic">₹{totalRevenue.toLocaleString()}</h2>
            </CardContent>
          </Card>
          <Card className="gold-gradient border-none text-background overflow-hidden relative shadow-2xl">
            <div className="absolute top-0 right-0 p-4 opacity-20">
              <Wallet className="w-20 h-20" />
            </div>
            <CardContent className="p-8">
              <p className="text-[10px] uppercase tracking-[0.4em] font-bold mb-2">Platform Commission (10%)</p>
              <h2 className="text-5xl font-headline italic font-bold">₹{platformCommission.toLocaleString()}</h2>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Product Form */}
          <Card className="bg-secondary/30 border-white/5 h-fit glass-morphism sticky top-24">
            <CardHeader>
              <CardTitle className="font-headline text-2xl italic text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-gold" />
                Add New Treasure
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-widest">Product Name</Label>
                <Input 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="bg-background border-white/10"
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
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-widest">Category</Label>
                  <select 
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    className="flex h-10 w-full rounded-md border border-white/10 bg-background px-3 py-2 text-sm outline-none"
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
                  <Input 
                    value={formData.imageUrl.startsWith('data:') ? 'Captured image' : formData.imageUrl}
                    onChange={e => setFormData({...formData, imageUrl: e.target.value})}
                    placeholder="URL or capture..."
                    className="bg-background border-white/10"
                  />
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="border-gold text-gold"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                  <input type="file" ref={fileInputRef} hidden accept="image/*" capture="environment" onChange={handleCapture} />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-widest">Description</Label>
                <Textarea 
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="bg-background border-white/10"
                />
              </div>
              <Button onClick={handleAddProduct} disabled={isAdding} className="w-full gold-gradient text-background font-bold h-12 rounded-xl">
                List on Bazzaar
              </Button>
            </CardContent>
          </Card>

          {/* Inventory Management */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-headline text-2xl text-white italic">Marketplace Inventory</h2>
            
            {loadingProducts ? (
              <div className="flex justify-center p-12">Summoning...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products?.map((p: any) => (
                  <Card key={p.id} className="bg-secondary/30 border-white/5 flex overflow-hidden glass-morphism">
                    <div className="relative w-24 h-full bg-muted shrink-0">
                      {p.imageUrl && <Image src={p.imageUrl} alt={p.name} fill className="object-cover" />}
                    </div>
                    <CardContent className="p-4 flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-white text-sm truncate max-w-[120px]">{p.name}</h4>
                        <div className="flex gap-1">
                          {editingId === p.id ? (
                            <>
                              <Button variant="ghost" size="icon" className="h-6 w-6 text-green-400" onClick={() => handleUpdatePrice(p.id)}>
                                <Save className="w-3 h-3" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground" onClick={() => setEditingId(null)}>
                                <X className="w-3 h-3" />
                              </Button>
                            </>
                          ) : (
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-gold" onClick={() => {
                              setEditingId(p.id)
                              setNewPrice(p.price.toString())
                            }}>
                              <Edit2 className="w-3 h-3" />
                            </Button>
                          )}
                        </div>
                      </div>
                      
                      {editingId === p.id ? (
                        <div className="mb-2">
                          <Input 
                            type="number" 
                            value={newPrice} 
                            onChange={(e) => setNewPrice(e.target.value)}
                            className="h-8 text-xs bg-background border-white/10 text-white"
                          />
                        </div>
                      ) : (
                        <p className="text-gold font-bold italic mb-2">₹{p.price}</p>
                      )}
                      
                      <div className="flex justify-between items-center">
                        <span className="text-[8px] uppercase tracking-widest text-muted-foreground bg-white/5 px-2 py-0.5 rounded-full">{p.category}</span>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteProduct(p.id, p.name)} className="text-destructive h-8 w-8 rounded-full">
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
