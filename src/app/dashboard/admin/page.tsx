
"use client"

import { useState } from "react"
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
  Trash2
} from "lucide-react"
import { useFirestore, useCollection } from "@/firebase"
import { collection, addDoc, deleteDoc, doc, serverTimestamp } from "firebase/firestore"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"
import Image from "next/image"

export default function AdminDashboard() {
  const db = useFirestore()
  const { data: products, loading: loadingProducts } = useCollection<any>(
    db ? collection(db, "products") : null
  )

  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    imageUrl: "",
    category: "T-Shirt",
    stock: "50"
  })

  const handleAddProduct = () => {
    if (!db) return
    setIsAdding(true)

    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      createdAt: serverTimestamp()
    }

    addDoc(collection(db, "products"), productData)
      .then(() => {
        setIsAdding(false)
        setFormData({ name: "", description: "", price: "", imageUrl: "", category: "T-Shirt", stock: "50" })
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

  const handleDeleteProduct = (id: string) => {
    if (!db) return
    const docRef = doc(db, "products", id)
    deleteDoc(docRef).catch(async () => {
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
            <h1 className="font-headline text-4xl text-white italic">Royal Inventory Management</h1>
            <p className="text-muted-foreground uppercase tracking-widest text-xs mt-1">Admin Control Panel</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Product Form */}
          <Card className="bg-secondary/30 border-white/5 h-fit">
            <CardHeader>
              <CardTitle className="font-headline text-2xl italic text-white">Add New Product</CardTitle>
              <CardDescription>Populate the royal marketplace</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Product Name</Label>
                <Input 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="bg-background border-white/10"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Price (₹)</Label>
                  <Input 
                    type="number"
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: e.target.value})}
                    className="bg-background border-white/10"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <select 
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    className="flex h-10 w-full rounded-md border border-white/10 bg-background px-3 py-2 text-sm"
                  >
                    <option>T-Shirt</option>
                    <option>Jeans</option>
                    <option>Frock</option>
                    <option>Kurta</option>
                    <option>Kurti</option>
                    <option>Suit</option>
                    <option>Shoes</option>
                    <option>Heels</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Image URL (from Picsum or Unsplash)</Label>
                <Input 
                  value={formData.imageUrl}
                  onChange={e => setFormData({...formData, imageUrl: e.target.value})}
                  placeholder="https://picsum.photos/seed/1/600/800"
                  className="bg-background border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea 
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="bg-background border-white/10"
                />
              </div>
              <Button 
                onClick={handleAddProduct}
                disabled={isAdding}
                className="w-full gold-gradient text-background font-bold"
              >
                {isAdding ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                List Product
              </Button>
            </CardContent>
          </Card>

          {/* Current Inventory */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-headline text-2xl text-white italic">Current Marketplace Selection</h2>
            {loadingProducts ? (
              <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-gold" /></div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products?.map((p: any) => (
                  <Card key={p.id} className="bg-secondary/30 border-white/5 flex overflow-hidden group">
                    <div className="relative w-24 h-full bg-muted">
                      <Image src={p.imageUrl} alt={p.name} fill className="object-cover" />
                    </div>
                    <CardContent className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-white text-sm line-clamp-1">{p.name}</h4>
                          <span className="text-[10px] text-gold uppercase tracking-widest">{p.category}</span>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{p.description}</p>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <span className="font-bold text-white italic text-sm">₹{p.price}</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => handleDeleteProduct(p.id)}
                          className="text-destructive hover:bg-destructive/10"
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
