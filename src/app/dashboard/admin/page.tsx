
"use client"

import { useState, useEffect, useRef, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  X,
  Sparkles,
  Truck,
  Clock,
  ExternalLink,
  ChevronRight
} from "lucide-react"
import { useFirestore, useCollection, useUser } from "@/firebase"
import { collection, addDoc, deleteDoc, doc, serverTimestamp, query, orderBy, updateDoc, arrayUnion } from "firebase/firestore"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"
import { format } from "date-fns"

export default function AdminDashboard() {
  const { user, loading: userLoading } = useUser()
  const db = useFirestore()
  const router = useRouter()
  const { toast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const ADMIN_EMAIL = "pbeypi71@gmail.com"

  const productsQuery = useMemo(() => (
    db ? query(collection(db, "products"), orderBy("createdAt", "desc")) : null
  ), [db])
  const { data: products } = useCollection<any>(productsQuery)

  const ordersQuery = useMemo(() => (
    db ? query(collection(db, "orders"), orderBy("createdAt", "desc")) : null
  ), [db])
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
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData({ ...formData, imageUrl: reader.result as string })
        toast({
          title: "Capture Successful",
          description: "Royal image saved to the form."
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
          description: `${formData.name} is now live.`,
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
          title: "Price Adjusted",
          description: "Valuation updated successfully."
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
          title: "Treasure Removed",
          description: `${name} taken off shelves.`,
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

  const handleUpdateOrderStatus = (orderId: string, currentStatus: string) => {
    if (!db) return
    const statusCycle: Record<string, string> = {
      'pending': 'confirmed',
      'confirmed': 'shipped',
      'shipped': 'delivered',
      'delivered': 'delivered'
    }
    const nextStatus = statusCycle[currentStatus]
    if (nextStatus === currentStatus) return

    const orderRef = doc(db, "orders", orderId)
    updateDoc(orderRef, {
      status: nextStatus,
      tracking: arrayUnion({
        status: nextStatus,
        timestamp: new Date().toISOString(),
        label: `Status updated to ${nextStatus}`
      })
    }).then(() => {
      toast({
        title: "Tracking Updated",
        description: `Order #${orderId.slice(0, 8)} moved to ${nextStatus}.`
      })
    })
  }

  const totalRevenue = orders?.reduce((sum: number, order: any) => sum + (order.totalAmount || 0), 0) || 0
  const platformCommission = totalRevenue * 0.1

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="font-headline text-4xl text-white italic leading-tight">Royal Command Center</h1>
            <p className="text-muted-foreground uppercase tracking-widest text-[10px] mt-1">Sovereign Control: {user.email}</p>
          </div>
          <div className="bg-primary/10 border border-primary/20 px-4 py-2 rounded-full flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-gold" />
            <span className="text-[10px] text-gold font-bold uppercase tracking-widest">Supreme Admin Access</span>
          </div>
        </div>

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

        <Tabs defaultValue="inventory" className="space-y-8">
          <TabsList className="bg-secondary/50 border border-white/5 p-1 rounded-full h-12">
            <TabsTrigger value="inventory" className="rounded-full px-8 text-[10px] uppercase font-bold tracking-widest">Inventory Management</TabsTrigger>
            <TabsTrigger value="orders" className="rounded-full px-8 text-[10px] uppercase font-bold tracking-widest">Order Tracking Center</TabsTrigger>
          </TabsList>

          <TabsContent value="inventory">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Add Product Form */}
              <Card className="lg:col-span-5 bg-secondary/30 border-white/5 h-fit glass-morphism sticky top-24">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl italic text-white flex items-center gap-2">
                    <Plus className="w-5 h-5 text-gold" />
                    List New Treasure
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-widest">Name</Label>
                        <Input 
                          value={formData.name}
                          onChange={e => setFormData({...formData, name: e.target.value})}
                          className="bg-background border-white/10"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-widest">Price (₹)</Label>
                        <Input 
                          type="number"
                          value={formData.price}
                          onChange={e => setFormData({...formData, price: e.target.value})}
                          className="bg-background border-white/10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-widest">Visual Preview</Label>
                      <div className="relative aspect-square rounded-2xl border-2 border-dashed border-white/10 bg-background/50 flex flex-col items-center justify-center overflow-hidden group">
                        {formData.imageUrl ? (
                          <>
                            <Image src={formData.imageUrl} alt="Preview" fill className="object-cover" />
                            <button 
                              onClick={() => setFormData({...formData, imageUrl: ""})}
                              className="absolute top-2 right-2 p-1.5 bg-background/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-4 h-4 text-white" />
                            </button>
                          </>
                        ) : (
                          <div className="text-center p-4">
                            <Camera className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-[8px] uppercase tracking-widest text-muted-foreground">No capture detected</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-1 space-y-2">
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
                    <div className="flex-1 space-y-2">
                      <Label className="text-xs uppercase tracking-widest">Capture Image</Label>
                      <Button 
                        variant="outline" 
                        className="w-full h-10 border-gold text-gold font-bold uppercase tracking-widest text-[10px]"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Camera className="w-4 h-4 mr-2" /> Launch Lens
                      </Button>
                      <input type="file" ref={fileInputRef} hidden accept="image/*" capture="environment" onChange={handleCapture} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-widest">Description</Label>
                    <Textarea 
                      value={formData.description}
                      onChange={e => setFormData({...formData, description: e.target.value})}
                      className="bg-background border-white/10 h-24"
                    />
                  </div>

                  <Button onClick={handleAddProduct} disabled={isAdding} className="w-full gold-gradient text-background font-bold h-12 rounded-xl text-xs uppercase tracking-[0.2em]">
                    Confirm Listing
                  </Button>
                </CardContent>
              </Card>

              {/* Inventory Management List */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline text-2xl text-white italic">Marketplace Inventory</h2>
                  <div className="flex items-center gap-2 text-gold">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">{products?.length || 0} items managed</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {products?.map((p: any) => (
                    <Card key={p.id} className="bg-secondary/30 border-white/5 flex overflow-hidden glass-morphism hover:border-white/10 transition-all">
                      <div className="relative w-28 h-full bg-muted shrink-0">
                        {p.imageUrl && <Image src={p.imageUrl} alt={p.name} fill className="object-cover" />}
                      </div>
                      <CardContent className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="font-bold text-white text-sm truncate max-w-[150px]">{p.name}</h4>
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
                                autoFocus
                              />
                            </div>
                          ) : (
                            <p className="text-xl font-headline text-gold italic mb-3">₹{p.price}</p>
                          )}
                        </div>
                        
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-[8px] uppercase tracking-widest text-muted-foreground bg-white/5 px-3 py-1 rounded-full border border-white/5">{p.category}</span>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteProduct(p.id, p.name)} className="text-destructive/50 hover:text-destructive h-8 w-8 rounded-full transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="orders">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-2xl text-white italic">Marketplace Orders & Logistics</h2>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-orange-400" />
                    <span className="text-[8px] uppercase font-bold text-muted-foreground">Pending Approval</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-400" />
                    <span className="text-[8px] uppercase font-bold text-muted-foreground">In Transit</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {orders?.map((order: any) => (
                  <Card key={order.id} className="bg-secondary/30 border-white/5 overflow-hidden glass-morphism">
                    <CardContent className="p-6">
                      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                        <div className="flex items-start gap-6 w-full lg:w-auto">
                          <div className={`p-4 rounded-2xl ${
                            order.status === 'delivered' ? 'bg-green-400/10 text-green-400' :
                            order.status === 'shipped' ? 'bg-blue-400/10 text-blue-400' :
                            'bg-gold/10 text-gold'
                          }`}>
                            {order.status === 'delivered' ? <CheckCircle2 className="w-6 h-6" /> : 
                             order.status === 'shipped' ? <Truck className="w-6 h-6" /> : 
                             <Clock className="w-6 h-6" />}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-3 mb-1">
                              <h4 className="font-bold text-white uppercase text-sm">Order #{order.id.slice(0, 8)}</h4>
                              <span className={`text-[8px] font-bold uppercase px-3 py-1 rounded-full border ${
                                order.status === 'delivered' ? 'border-green-400/20 text-green-400' :
                                order.status === 'shipped' ? 'border-blue-400/20 text-blue-400' :
                                'border-gold/20 text-gold'
                              }`}>{order.status}</span>
                            </div>
                            <div className="text-xs text-muted-foreground space-y-1">
                              <p className="flex items-center gap-1 font-bold text-white/70">
                                <Package className="w-3 h-3" /> {order.items.length} Treasure{order.items.length > 1 ? 's' : ''} • ₹{order.totalAmount}
                              </p>
                              <p>Customer: {order.customerName} ({order.customerEmail})</p>
                              <p className="text-[10px] opacity-50">Placed: {order.createdAt ? format(order.createdAt.toDate(), 'PPP p') : 'Just now'}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
                          <div className="flex-1 lg:flex-none">
                            <p className="text-[8px] uppercase font-bold text-muted-foreground mb-2">Tracking Logistics</p>
                            <div className="flex gap-2">
                              {['pending', 'confirmed', 'shipped', 'delivered'].map((s) => (
                                <div 
                                  key={s} 
                                  className={`w-10 h-1.5 rounded-full transition-colors ${
                                    (order.status === 'delivered') ||
                                    (order.status === 'shipped' && s !== 'delivered') ||
                                    (order.status === 'confirmed' && ['pending', 'confirmed'].includes(s)) ||
                                    (order.status === 'pending' && s === 'pending')
                                    ? 'bg-gold' : 'bg-white/5'
                                  }`} 
                                />
                              ))}
                            </div>
                          </div>
                          
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleUpdateOrderStatus(order.id, order.status)}
                            disabled={order.status === 'delivered'}
                            className="border-gold text-gold hover:bg-gold/10 text-[10px] uppercase font-bold px-6 h-10 rounded-xl"
                          >
                            {order.status === 'delivered' ? 'Fully Dispatched' : `Move to ${
                              order.status === 'pending' ? 'Confirmed' : 
                              order.status === 'confirmed' ? 'Shipped' : 'Delivered'
                            }`}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
