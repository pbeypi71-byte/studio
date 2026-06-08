
"use client"

import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  ShieldCheck, 
  Users, 
  ShoppingBag, 
  BarChart3, 
  CheckCircle2, 
  XCircle,
  Clock,
  ExternalLink
} from "lucide-react"

export default function AdminDashboard() {
  const approvalRequests = [
    { name: "Luxe Couture", type: "Seller KYC", time: "3 hours ago", status: "Pending" },
    { name: "Silk Master Pro", type: "New Product", time: "5 hours ago", status: "Pending" },
    { name: "Rahul Sharma", type: "Withdrawal (₹5,000)", time: "1 day ago", status: "Processing" },
  ]

  const metrics = [
    { label: "Total Platform Revenue", value: "₹45,29,100", change: "+14%" },
    { label: "Platform Commission", value: "₹45,291", change: "+8%" },
    { label: "Active Affiliates", value: "5 Partners", change: "Stable" },
    { label: "Verified Sellers", value: "1,204", change: "+24" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="font-headline text-4xl text-white italic">Royal Throne Room</h1>
            <p className="text-muted-foreground uppercase tracking-widest text-xs mt-1">Platform Administration</p>
          </div>
          <Button variant="outline" className="border-gold text-gold">System Logs</Button>
        </div>

        {/* Global Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics.map((m, i) => (
            <Card key={i} className="bg-secondary/30 border-white/5">
              <CardContent className="p-6">
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-2">{m.label}</p>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-2xl font-headline text-white italic">{m.value}</h3>
                  <span className={`text-[10px] font-bold ${m.change.startsWith('+') ? 'text-green-400' : 'text-muted-foreground'}`}>
                    {m.change}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Approval Queue */}
          <Card className="bg-secondary/30 border-white/5">
            <CardHeader>
              <CardTitle className="font-headline text-2xl italic text-white">Approvals Required</CardTitle>
              <CardDescription>Decisions that shape the marketplace</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {approvalRequests.map((req, i) => (
                <div key={i} className="p-4 rounded-xl bg-background/40 border border-white/5 flex items-center justify-between group">
                  <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                      {req.type.includes('Seller') ? <ShieldCheck className="w-5 h-5" /> : 
                       req.type.includes('Product') ? <ShoppingBag className="w-5 h-5" /> : 
                       <Clock className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-gold transition-colors">{req.name}</h4>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{req.type} &bull; {req.time}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="icon" variant="ghost" className="text-green-400 hover:bg-green-400/10 rounded-full">
                      <CheckCircle2 className="w-5 h-5" />
                    </Button>
                    <Button size="icon" variant="ghost" className="text-destructive hover:bg-destructive/10 rounded-full">
                      <XCircle className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              ))}
              <Button variant="ghost" className="w-full text-muted-foreground text-xs uppercase tracking-widest mt-4">View All Queue</Button>
            </CardContent>
          </Card>

          {/* Affiliate Aggregator Monitoring */}
          <Card className="bg-secondary/30 border-white/5">
            <CardHeader>
              <CardTitle className="font-headline text-2xl italic text-white">Affiliate Aggregator</CardTitle>
              <CardDescription>Real-time sync from global partners</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { name: "Amazon Luxe", products: 1240, commission: "3%", status: "Live" },
                { name: "Myntra Premium", products: 850, commission: "5%", status: "Live" },
                { name: "Ajio Gold", products: 430, commission: "4%", status: "Syncing" },
              ].map((aff, i) => (
                <div key={i} className="flex items-center justify-between pb-4 border-b border-white/5 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <div>
                      <h4 className="text-sm font-medium text-white">{aff.name}</h4>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{aff.products} Products Imported</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gold font-bold">{aff.commission} Earning Rate</p>
                    <p className="text-[10px] text-muted-foreground uppercase">{aff.status}</p>
                  </div>
                </div>
              ))}
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-between">
                <div className="flex gap-3">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  <p className="text-xs text-muted-foreground leading-relaxed">Weekly affiliate revenue increased by <span className="text-white font-bold">12%</span> compared to last month.</p>
                </div>
                <Button size="sm" variant="ghost" className="text-primary hover:text-white">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
