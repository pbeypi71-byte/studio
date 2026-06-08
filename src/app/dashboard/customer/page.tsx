
"use client"

import { useMemo, useState } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  ShoppingBag, 
  History, 
  Package, 
  Clock,
  CheckCircle2,
  ChevronRight,
  Wallet,
  Truck,
  MapPin,
  Calendar
} from "lucide-react"
import { useFirestore, useCollection, useUser, useDoc } from "@/firebase"
import { collection, query, where, orderBy, doc } from "firebase/firestore"
import { format } from "date-fns"
import Link from "next/link"
import Image from "next/image"

export default function CustomerDashboard() {
  const { user } = useUser()
  const db = useFirestore()
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null)
  
  const ordersQuery = useMemo(() => (
    db && user ? query(
      collection(db, "orders"),
      where("customerId", "==", user.uid),
      orderBy("createdAt", "desc")
    ) : null
  ), [db, user])

  const { data: orders, loading } = useCollection<any>(ordersQuery)
  
  const userProfileRef = useMemo(() => (
    db && user ? doc(db, "users", user.uid) : null
  ), [db, user])

  const { data: profile } = useDoc<any>(userProfileRef)

  const selectedOrder = orders?.find((o: any) => o.id === selectedOrderId)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'text-green-400 bg-green-400/10 border-green-400/20'
      case 'shipped': return 'text-blue-400 bg-blue-400/10 border-blue-400/20'
      case 'confirmed': return 'text-gold bg-gold/10 border-gold/20'
      default: return 'text-muted-foreground bg-white/5 border-white/10'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle2 className="w-5 h-5" />
      case 'shipped': return <Truck className="w-5 h-5" />
      case 'confirmed': return <Package className="w-5 h-5" />
      default: return <Clock className="w-5 h-5" />
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="font-headline text-4xl text-white italic">Welcome Back, {user?.displayName || 'Royal Guest'}</h1>
            <p className="text-muted-foreground uppercase tracking-widest text-xs mt-1">Your Royal Journey</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="border-white/10 text-muted-foreground hover:text-white" asChild>
              <Link href="/shop">Continue Shopping</Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-2xl text-white italic">Order History & Tracking</h2>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{orders?.length || 0} Total Orders</span>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => <div key={i} className="h-24 bg-white/5 rounded-2xl animate-pulse" />)}
              </div>
            ) : orders?.length === 0 ? (
              <Card className="bg-secondary/30 border-white/5 border-dashed py-12 text-center">
                <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                <p className="text-muted-foreground italic">Your royal collection is empty.</p>
                <Button className="mt-4 gold-gradient text-background" asChild>
                  <Link href="/shop">Start Exploring</Link>
                </Button>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {orders?.map((order: any) => (
                  <Card 
                    key={order.id} 
                    className={`bg-secondary/30 border-white/5 hover:border-gold/30 transition-all cursor-pointer ${selectedOrderId === order.id ? 'border-gold/50 bg-secondary/50' : ''}`}
                    onClick={() => setSelectedOrderId(order.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-6 w-full">
                          <div className={`p-4 rounded-full ${getStatusColor(order.status)}`}>
                            {getStatusIcon(order.status)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-bold text-white text-lg">Order #{order.id.slice(0, 8)}</h4>
                              <span className={`text-[10px] uppercase font-bold px-3 py-1 rounded-full border ${getStatusColor(order.status)}`}>
                                {order.status}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" /> 
                                {order.createdAt ? format(order.createdAt.toDate(), 'PPP p') : 'Just now'}
                              </div>
                              <div className="flex items-center gap-1">
                                <Package className="w-3 h-3" />
                                {order.items.length} Treasure{order.items.length > 1 ? 's' : ''}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right flex items-center gap-6">
                          <div>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Value</p>
                            <p className="text-2xl font-headline text-gold italic">₹{order.totalAmount}</p>
                          </div>
                          <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform ${selectedOrderId === order.id ? 'rotate-90 text-gold' : ''}`} />
                        </div>
                      </div>

                      {selectedOrderId === order.id && (
                        <div className="mt-8 pt-8 border-t border-white/5 animate-in slide-in-from-top-4 duration-300">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="space-y-6">
                              <h5 className="text-xs uppercase tracking-widest font-bold text-white">Imperial Tracking Timeline</h5>
                              <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-white/5">
                                {['pending', 'confirmed', 'shipped', 'delivered'].map((step, idx) => {
                                  const isActive = order.status === step || 
                                    (order.status === 'delivered') ||
                                    (order.status === 'shipped' && ['pending', 'confirmed', 'shipped'].includes(step)) ||
                                    (order.status === 'confirmed' && ['pending', 'confirmed'].includes(step));
                                  
                                  const stepData = order.tracking?.find((t: any) => t.status === step);

                                  return (
                                    <div key={step} className="relative">
                                      <div className={`absolute -left-[29px] w-6 h-6 rounded-full border-4 border-background z-10 flex items-center justify-center ${isActive ? 'bg-gold border-gold/20' : 'bg-secondary border-white/5'}`}>
                                        {isActive && <CheckCircle2 className="w-3 h-3 text-background" />}
                                      </div>
                                      <div>
                                        <p className={`text-sm font-bold uppercase tracking-tight ${isActive ? 'text-white' : 'text-muted-foreground'}`}>{step}</p>
                                        <p className="text-[10px] text-muted-foreground">
                                          {stepData ? format(new Date(stepData.timestamp), 'MMM dd, yyyy • p') : 'Awaiting status update'}
                                        </p>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            <div className="space-y-6">
                              <h5 className="text-xs uppercase tracking-widest font-bold text-white">Acquired Treasures</h5>
                              <div className="space-y-3">
                                {order.items.map((item: any, idx: number) => (
                                  <div key={idx} className="flex items-center gap-4 p-3 bg-white/5 rounded-xl">
                                    <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                                      <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="text-sm font-bold text-white truncate">{item.name}</p>
                                      <p className="text-xs text-muted-foreground">Qty: {item.quantity} • ₹{item.price}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                              <div className="p-4 bg-gold/5 border border-gold/10 rounded-2xl flex items-center gap-3">
                                <MapPin className="w-5 h-5 text-gold shrink-0" />
                                <div>
                                  <p className="text-[10px] uppercase font-bold text-gold">Delivery Address</p>
                                  <p className="text-xs text-muted-foreground">Imperial Residence, Primary Address on File</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-8">
            <Card className="bg-secondary/30 border-white/5 overflow-hidden glass-morphism">
              <CardHeader className="pb-4">
                <CardTitle className="font-headline text-2xl italic text-white flex items-center gap-2">
                  <Wallet className="w-6 h-6 text-gold" />
                  Royal Treasury
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-6 rounded-3xl bg-primary/5 border border-primary/10 text-center">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-2">Imperial Balance</p>
                  <p className="text-5xl font-headline text-white italic">₹{profile?.walletBalance?.toLocaleString() || '0.00'}</p>
                  <Button variant="link" className="text-gold text-[10px] uppercase font-bold mt-4 tracking-widest" asChild>
                    <Link href="/wallet">Access Full Wallet</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-secondary/30 border-white/5 glass-morphism">
              <CardHeader>
                <CardTitle className="font-headline text-lg italic text-white">Noble Assistance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                  <Clock className="w-5 h-5 text-gold shrink-0" />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Orders are processed within <span className="text-white">24 royal hours</span>.
                  </p>
                </div>
                <div className="p-4 text-center">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-3">Questions about tracking?</p>
                  <Button variant="outline" className="w-full border-white/10 text-[10px] uppercase font-bold h-10 tracking-widest" asChild>
                    <Link href="/contact">Imperial Concierge</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
