
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/layout/Navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useAuth, useFirestore } from "@/firebase"
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "firebase/auth"
import { doc, setDoc, getDoc } from "firebase/firestore"
import { Loader2, Lock, Mail, Sparkles, Info } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  
  const auth = useAuth()
  const db = useFirestore()
  const router = useRouter()
  const { toast } = useToast()

  const ADMIN_EMAIL = "pbeypi71@gmail.com"

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!auth || !db) return

    setLoading(true)
    try {
      let userCredential
      if (isLogin) {
        userCredential = await signInWithEmailAndPassword(auth, email, password)
      } else {
        userCredential = await createUserWithEmailAndPassword(auth, email, password)
        await updateProfile(userCredential.user, { displayName: name })
      }

      const user = userCredential.user
      const userRef = doc(db, "users", user.uid)
      const userSnap = await getDoc(userRef)

      // Automatically assign admin role if email matches
      const role = user.email === ADMIN_EMAIL ? "admin" : "customer"

      if (!userSnap.exists() || !isLogin) {
        await setDoc(userRef, {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName || name,
          role: role,
          walletBalance: 0,
          createdAt: new Date().toISOString()
        }, { merge: true })
      }

      toast({
        title: "Access Granted",
        description: `Welcome to your royal domain, ${user.displayName || 'Your Majesty'}.`,
      })

      if (role === "admin") {
        router.push("/dashboard/admin")
      } else {
        router.push("/dashboard/customer")
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: error.message || "The gates remain closed. Please verify your credentials.",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-20 flex flex-col items-center">
        <Card className="w-full max-w-md bg-secondary/30 border-white/5 glass-morphism mb-6">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 gold-gradient rounded-full flex items-center justify-center mb-2 shadow-lg shadow-primary/20">
              <Sparkles className="text-background w-6 h-6" />
            </div>
            <CardTitle className="font-headline text-3xl italic text-white">
              {isLogin ? "Royal Access" : "Join the Court"}
            </CardTitle>
            <CardDescription className="uppercase tracking-widest text-[10px]">
              {isLogin ? "Identify yourself to proceed" : "Create your noble profile"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAuth} className="space-y-4">
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input 
                    id="name"
                    placeholder="Your Name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-background border-white/10"
                    required
                  />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="email"
                    type="email" 
                    placeholder="email@example.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-background border-white/10 pl-10"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Security Key</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="password"
                    type="password" 
                    placeholder="••••••••" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-background border-white/10 pl-10"
                    required
                  />
                </div>
              </div>
              <Button 
                type="submit" 
                className="w-full gold-gradient text-background font-bold h-12 rounded-xl"
                disabled={loading}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isLogin ? "Enter Marketplace" : "Begin Journey")}
              </Button>
              <div className="text-center pt-4">
                <button 
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-xs text-muted-foreground hover:text-gold transition-colors"
                >
                  {isLogin ? "New to Royal Bazzaar? Create account" : "Already have a title? Sign in"}
                </button>
              </div>
            </form>
          </CardContent>
        </Card>

        {isLogin && (
          <div className="max-w-md w-full p-4 rounded-xl bg-primary/5 border border-primary/10 flex items-start gap-3">
            <Info className="w-5 h-5 text-gold shrink-0 mt-0.5" />
            <div className="text-[10px] text-muted-foreground uppercase tracking-widest leading-relaxed">
              <span className="font-bold text-gold">Admin Notice:</span> Use your primary credentials <span className="text-white">pbeypi71@gmail.com</span> with your designated password to access inventory control.
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
