"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Search, ShoppingBag, User, Heart, Menu, Sparkles, LogOut, ChevronDown, ExternalLink, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { useUser, useAuth } from "@/firebase"
import { signOut } from "firebase/auth"

export function Navbar() {
  const { user } = useUser()
  const auth = useAuth()
  const router = useRouter()
  const [cartCount, setCartCount] = useState(0)

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('royal_cart') || '[]')
    const count = cart.reduce((acc: number, item: any) => acc + item.quantity, 0)
    setCartCount(count)
  }

  useEffect(() => {
    updateCartCount()
    window.addEventListener('cart-updated', updateCartCount)
    window.addEventListener('storage', updateCartCount)
    return () => {
      window.removeEventListener('cart-updated', updateCartCount)
      window.removeEventListener('storage', updateCartCount)
    }
  }, [])

  const handleSignOut = async () => {
    if (auth) {
      await signOut(auth)
      router.push("/")
    }
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border glass-morphism">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="font-headline text-2xl font-bold text-background">R</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-headline text-xl font-bold tracking-tight text-gold">ROYAL BAZZAAR</h1>
              <p className="text-[10px] tracking-widest text-muted-foreground uppercase">The Premier Marketplace</p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-6 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
            
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 hover:text-primary transition-colors outline-none text-muted-foreground">
                Marketplaces <ChevronDown className="w-3 h-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="glass-morphism border-white/10">
                <DropdownMenuItem asChild>
                  <a href="https://amazon.in" target="_blank" className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded bg-[#FF9900] flex items-center justify-center text-[10px] font-bold text-white">A</div>
                    Amazon <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="https://flipkart.com" target="_blank" className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded bg-[#2874F0] flex items-center justify-center text-[10px] font-bold text-white">F</div>
                    Flipkart <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="https://meesho.com" target="_blank" className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded bg-[#f43397] flex items-center justify-center text-[10px] font-bold text-white">M</div>
                    Meesho <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/stylist" className="hover:text-primary transition-colors flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-primary" />
              Royal Stylist
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center relative group">
            <Search className="absolute left-3 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search elegance..." 
              className="pl-10 pr-4 py-2 bg-secondary border border-transparent focus:border-primary/50 rounded-full text-sm outline-none w-48 lg:w-64 transition-all"
            />
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild className="hidden sm:flex relative">
              <Link href="/cart?view=saved">
                <Heart className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild className="relative">
              <Link href="/cart">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold text-background text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </Button>
            
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <User className="w-5 h-5 text-gold" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 glass-morphism mt-2">
                  <div className="px-2 py-1.5 mb-1">
                    <p className="text-xs font-bold text-white uppercase truncate">{user.displayName || user.email}</p>
                    <p className="text-[8px] tracking-widest text-muted-foreground uppercase">Royal Member</p>
                  </div>
                  <DropdownMenuSeparator className="bg-white/5" />
                  <DropdownMenuItem asChild>
                    <Link href="/wallet" className="flex items-center">
                      <Wallet className="w-4 h-4 mr-2 text-gold" /> Royal Wallet
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/customer">My Orders</Link>
                  </DropdownMenuItem>
                  {user.email === "pbeypi71@gmail.com" && (
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard/admin">Admin Command</Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator className="bg-white/5" />
                  <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive focus:bg-destructive/10">
                    <LogOut className="w-4 h-4 mr-2" /> Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button className="gold-gradient text-background font-bold text-xs px-6 rounded-full" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
            )}

            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
