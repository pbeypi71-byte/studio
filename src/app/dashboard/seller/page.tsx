
"use client"

import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  BarChart3, 
  Package, 
  Wallet, 
  History, 
  ArrowUpRight, 
  Plus, 
  TrendingUp, 
  Users,
  AlertCircle
} from "lucide-react"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"

export default function SellerDashboard() {
  const stats = [
    { label: "Total Revenue", value: "₹45,290", icon: Wallet, color: "text-gold" },
    { label: "Commission Paid", value: "₹452.90", icon: TrendingUp, color: "text-accent" },
    { label: "Active Orders", value: "12", icon: Package, color: "text-blue-400" },
    { label: "Referral Bonus", value: "₹1,200", icon: Users, color: "text-green-400" },
  ]

  const recentProducts = [
    { name: "Royal Silk Dress", category: "Women's Fashion", stock: 15, price: "₹2,999", status: "Active" },
    { name: "Handcrafted Cufflinks", category: "Accessories", stock: 0, price: "₹899", status: "Out of Stock" },
    { name: "Velvet Dinner Jacket", category: "Men's Fashion", stock: 8, price: "₹5,499", status: "Pending Approval" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div>
            <h1 className="font-headline text-4xl text-white italic">Seller Command Center</h1>
            <p className="text-muted-foreground uppercase tracking-widest text-xs mt-1">Manage your empire</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="border-border text-muted-foreground">Download Reports</Button>
            <Button className="gold-gradient text-background font-bold flex items-center gap-2">
              <Plus className="w-4 h-4" /> New Product
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <Card key={i} className="bg-secondary/30 border-white/5 overflow-hidden group">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2 rounded-lg bg-background border border-white/5 ${stat.color}`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] text-green-400 flex items-center gap-1 font-bold">
                    +12% <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
                <h3 className="text-3xl font-headline text-white mb-1">{stat.value}</h3>
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content: Product Management */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="bg-secondary/30 border-white/5">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="font-headline text-2xl italic text-white">Recent Inventory</CardTitle>
                  <CardDescription>Track and update your listings</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="text-gold uppercase tracking-widest text-[10px] font-bold">View All</Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/5 hover:bg-transparent">
                      <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest">Product</TableHead>
                      <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest">Stock</TableHead>
                      <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest">Price</TableHead>
                      <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentProducts.map((p, i) => (
                      <TableRow key={i} className="border-white/5 hover:bg-white/5 transition-colors">
                        <TableCell>
                          <div className="font-medium text-white">{p.name}</div>
                          <div className="text-[10px] text-muted-foreground">{p.category}</div>
                        </TableCell>
                        <TableCell className={p.stock === 0 ? "text-destructive font-bold" : "text-white"}>{p.stock}</TableCell>
                        <TableCell className="text-gold font-bold">{p.price}</TableCell>
                        <TableCell className="text-right">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            p.status === "Active" ? "bg-green-400/10 text-green-400 border border-green-400/20" :
                            p.status === "Out of Stock" ? "bg-destructive/10 text-destructive border border-destructive/20" :
                            "bg-orange-400/10 text-orange-400 border border-orange-400/20"
                          }`}>
                            {p.status}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar: Financial Status */}
          <div className="space-y-8">
            <Card className="bg-secondary/30 border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 gold-gradient opacity-5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <CardHeader>
                <CardTitle className="font-headline text-xl italic text-white">Wallet Balance</CardTitle>
                <CardDescription>Withdraw your hard-earned royalty</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-1">Available for Withdrawal</p>
                  <h4 className="text-4xl font-headline text-gold italic">₹12,450.50</h4>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1 gold-gradient text-background font-bold">Withdraw</Button>
                  <Button variant="outline" className="border-border text-muted-foreground flex-1">History</Button>
                </div>
                <div className="p-4 rounded-xl bg-orange-400/5 border border-orange-400/10 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-orange-400 shrink-0" />
                  <p className="text-xs text-orange-400/80 leading-relaxed">Minimum withdrawal of ₹10 required. Bank verification pending for new account.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-secondary/30 border-white/5">
              <CardHeader>
                <CardTitle className="font-headline text-xl italic text-white">Platform Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3 pb-4 border-b border-white/5">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <History className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm text-white">New order received #RB1004</p>
                    <p className="text-[10px] text-muted-foreground uppercase">2 minutes ago</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm text-white">Commission for Jan calculated</p>
                    <p className="text-[10px] text-muted-foreground uppercase">1 hour ago</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
