"use client"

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
  Loader2
} from "lucide-react"
import { useFirestore, useCollection, useUser, useDoc } from "@/firebase"
import { collection, query, where, orderBy, doc } from "firebase/firestore"
import { format } from "date-fns"
import Link from "next/link"

export default function CustomerDashboard() {
  const { user } = useUser()
  const db = useFirestore()
  
  const ordersQuery = db && user ? query(
    collection(db, "orders"),
    where("customerId", "==", user.uid),
    orderBy("createdAt", "desc")
  ) : null

  const { data: orders, loading } = useCollection<any>(ordersQuery)
  
  const userProfileRef = db && user ? doc(db, "users", user.uid) : null
  const { data: profile } = useDoc<any>(userProfileRef)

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
            <Button variant="outline" className="border-border text-muted-foreground" asChild>
              <Link href="/shop">Continue Shopping</Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order History */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-2xl text-white italic">Recent Orders</h2>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{orders?.length || 0} Total Orders</span>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-24 bg-white/5 rounded-2xl animate-pulse" />
                ))}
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
              <div className="space-y-4">
                {orders?.map((order: any) => (
                  <Card key={order.id} className="bg-secondary/30 border-white/5 hover:border-white/10 transition-all">
                    <CardContent className="p-6 flex flex-col md:flex-row justify-between items-center gap-6">
                      <div className="flex items-center gap-6">
                        <div className={`p-3 rounded-full ${
                          order.status === 'confirmed' ? 'bg-green-400/10 text-green-400' :
                          order.status === 'shipped' ? 'bg-blue-400/10 text-blue-400' :
                          'bg-gold/10 text-gold'
                        }`}>
                          {order.status === 'confirmed' ? <CheckCircle2 className="w-6 h-6" /> : 
                           order.status === 'shipped' ? <Package className="w-6 h-6" /> : 
                           <Clock className="w-6 h-6" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-white">Order #{order.id.slice(0, 8)}</h4>
                            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-white/5 text-muted-foreground border border-white/10">
                              {order.status}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {order.items.length} item{order.items.length > 1 ? 's' : ''} &bull; 
                            {order.createdAt ? format(order.createdAt.toDate(), 'MMM dd, yyyy') : 'Recently'}
                          </p>
                        </div>
                      </div>
                      <div className="text-right flex items-center gap-6">
                        <div>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Total</p>
                          <p className="text-xl font-headline text-gold italic">₹{order.totalAmount}</p>
                        </div>
                        <Button variant="ghost" size="icon" className="text-muted-foreground">
                          <ChevronRight className="w-5 h-5" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <Card className="bg-secondary/30 border-white/5 overflow-hidden">
              <CardHeader className="pb-4">
                <CardTitle className="font-headline text-xl italic text-white">Royal Wallet</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-primary/5 border border-primary/10">
                  <Wallet className="w-8 h-8 text-gold" />
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Available Balance</p>
                    <p className="text-3xl font-headline text-white italic">₹{profile?.walletBalance?.toLocaleString() || '0.00'}</p>
                  </div>
                </div>
                <Button className="w-full gold-gradient text-background font-bold h-11" asChild>
                  <Link href="/wallet">Manage Funds</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-secondary/30 border-white/5">
              <CardHeader>
                <CardTitle className="font-headline text-lg italic text-white">Account Perks</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3 text-sm text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0" />
                  <p>Free royal delivery on orders over ₹10,000.</p>
                </div>
                <div className="flex gap-3 text-sm text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0" />
                  <p>Access to AI Stylist concierge services.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}