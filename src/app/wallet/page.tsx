"use client"

import { useState } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  History, 
  Plus, 
  CreditCard,
  Banknote,
  ShieldCheck,
  Clock,
  Loader2
} from "lucide-react"
import { useUser, useFirestore, useDoc } from "@/firebase"
import { doc, updateDoc, increment } from "firebase/firestore"
import { useToast } from "@/hooks/use-toast"

export default function WalletPage() {
  const { user, loading: userLoading } = useUser()
  const db = useFirestore()
  const { toast } = useToast()
  
  const userProfileRef = db && user ? doc(db, "users", user.uid) : null
  const { data: profile, loading: profileLoading } = useDoc<any>(userProfileRef)

  const [isAdding, setIsAdding] = useState(false)

  const handleAddFunds = () => {
    if (!userProfileRef) return
    setIsAdding(true)
    
    // Simulating fund addition for MVP
    updateDoc(userProfileRef, {
      walletBalance: increment(1000)
    }).then(() => {
      toast({
        title: "Funds Added",
        description: "₹1,000 has been added to your Royal Wallet."
      })
    }).finally(() => {
      setIsAdding(false)
    })
  }

  if (userLoading || profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gold" />
      </div>
    )
  }

  const transactions = [
    { type: 'credit', amount: '₹1,000', label: 'Wallet Top-up', date: 'Today, 2:30 PM', status: 'Success' },
    { type: 'debit', amount: '₹2,999', label: 'Order #RB9283', date: 'Oct 24, 2023', status: 'Completed' },
    { type: 'credit', amount: '₹500', label: 'Promotional Bonus', date: 'Oct 20, 2023', status: 'Success' },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="mb-12">
          <h1 className="font-headline text-5xl text-white italic mb-2">Royal Wallet</h1>
          <p className="text-muted-foreground uppercase tracking-widest text-xs">Manage your imperial treasury</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Balance Card */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="gold-gradient border-none text-background overflow-hidden relative shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <CardContent className="p-10 relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] font-bold opacity-70 mb-2">Available Balance</p>
                    <h2 className="text-6xl font-headline italic font-bold">₹{profile?.walletBalance?.toLocaleString() || '0.00'}</h2>
                  </div>
                  <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl">
                    <Wallet className="w-8 h-8" />
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <Button 
                    onClick={handleAddFunds}
                    disabled={isAdding}
                    className="bg-background text-primary font-bold px-8 h-12 rounded-full hover:bg-white transition-colors"
                  >
                    {isAdding ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                    Add Funds
                  </Button>
                  <Button variant="outline" className="border-background/30 text-background hover:bg-background hover:text-primary font-bold px-8 h-12 rounded-full">
                    Withdraw
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-2xl text-white italic">Transaction History</h3>
                <Button variant="ghost" size="sm" className="text-gold uppercase tracking-widest text-[10px] font-bold">View All</Button>
              </div>

              <div className="space-y-4">
                {transactions.map((tx, i) => (
                  <Card key={i} className="bg-secondary/30 border-white/5 hover:border-white/10 transition-all">
                    <CardContent className="p-5 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${tx.type === 'credit' ? 'bg-green-400/10 text-green-400' : 'bg-gold/10 text-gold'}`}>
                          {tx.type === 'credit' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                        </div>
                        <div>
                          <p className="font-bold text-white text-sm">{tx.label}</p>
                          <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-wider mt-0.5">
                            <Clock className="w-3 h-3" /> {tx.date}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-headline italic text-lg ${tx.type === 'credit' ? 'text-green-400' : 'text-white'}`}>
                          {tx.type === 'credit' ? '+' : '-'}{tx.amount}
                        </p>
                        <p className="text-[8px] uppercase font-bold tracking-widest text-muted-foreground">{tx.status}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions / Perks */}
          <div className="space-y-8">
            <Card className="bg-secondary/30 border-white/5">
              <CardHeader>
                <CardTitle className="font-headline text-xl italic text-white">Payment Methods</CardTitle>
                <CardDescription>Manage your saved accounts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <CreditCard className="w-5 h-5 text-gold" />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-white">Mastercard **** 8829</p>
                    <p className="text-[10px] text-muted-foreground">Expires 09/27</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full border-gold/30 text-gold hover:bg-gold/5 text-xs font-bold uppercase tracking-widest">
                  <Plus className="w-3 h-3 mr-2" /> Add New Card
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border border-primary/20">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3 text-gold">
                  <ShieldCheck className="w-6 h-6" />
                  <p className="font-headline italic text-lg">Safe & Secure</p>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Your funds are protected by the Royal Bazzaar encryption protocol. All transactions are verified and insured up to ₹1,00,000.
                </p>
              </CardContent>
            </Card>

            <div className="p-6 rounded-2xl bg-secondary/50 border border-white/5 flex flex-col items-center text-center space-y-4">
              <Banknote className="w-10 h-10 text-muted-foreground opacity-30" />
              <p className="text-xs text-muted-foreground">Need help with your balance? Contact our royal concierge 24/7.</p>
              <Button variant="link" className="text-gold text-xs uppercase tracking-widest font-bold">Get Support</Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}