"use client"

import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  History, 
  CreditCard,
  Banknote,
  ShieldCheck,
  Clock,
  Mail
} from "lucide-react"
import { useUser, useFirestore, useDoc } from "@/firebase"
import { doc } from "firebase/firestore"
import Link from "next/link"

export default function WalletPage() {
  const { user, loading: userLoading } = useUser()
  const db = useFirestore()
  
  const userProfileRef = db && user ? doc(db, "users", user.uid) : null
  const { data: profile } = useDoc<any>(userProfileRef)

  if (userLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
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
          <p className="text-muted-foreground uppercase tracking-widest text-xs">Your imperial treasury</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Balance Card */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="gold-gradient border-none text-background overflow-hidden relative shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <CardContent className="p-10 relative z-10">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] font-bold opacity-70 mb-2">Available Balance</p>
                    <h2 className="text-6xl font-headline italic font-bold">₹{profile?.walletBalance?.toLocaleString() || '0.00'}</h2>
                  </div>
                  <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl">
                    <Wallet className="w-8 h-8" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-2xl text-white italic">Transaction History</h3>
              </div>

              <div className="space-y-4">
                {transactions.map((tx, i) => (
                  <Card key={i} className="bg-secondary/30 border-white/5">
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

          {/* Info Sections */}
          <div className="space-y-8">
            <Card className="bg-secondary/30 border-white/5">
              <CardHeader>
                <CardTitle className="font-headline text-xl italic text-white">Security</CardTitle>
                <CardDescription>Your funds are protected</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <ShieldCheck className="w-5 h-5 text-gold" />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-white">Royal Protocol Active</p>
                    <p className="text-[10px] text-muted-foreground">Transactions are encrypted</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-secondary/30 border-white/5">
              <CardHeader>
                <CardTitle className="font-headline text-xl italic text-white">Imperial Support</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Contact our royal concierge at</p>
                  <p className="text-sm font-bold text-white">royal@gmail.com</p>
                </div>
                <Button variant="outline" className="w-full border-gold text-gold text-[10px] uppercase tracking-widest font-bold" asChild>
                  <Link href="/contact">Full Support Center</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
