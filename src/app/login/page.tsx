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
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore"
import { Loader2, Lock, Mail, Sparkles, Info, CheckCircle2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  
  const auth = useAuth()
  const db = useFirestore()
  const router = useRouter()
  const { toast } = useToast()

  const ADMIN_EMAIL = "pbeypi71@gmail.com"

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!auth || !db) {
      toast({
        variant: "destructive",
        title: "Connection Error",
        description: "Firebase is not properly initialized. Please check your config.",
      })
      return
    }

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
      
      // Check if user exists to prevent overwriting roles if they already exist
      const userSnap = await getDoc(userRef)
      const role = user.email === ADMIN_EMAIL ? "admin" : "customer"

      // Always update or set user profile with correct role
      await setDoc(userRef, {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || name || "Royal Guest",
        role: role,
        updatedAt: serverTimestamp(),
        ...(userSnap.exists() ? {} : { walletBalance: 0, createdAt: serverTimestamp() })
      }, { merge: true })

      setSuccess(true)
      toast({
        title: "Login Successful",
        description: `Welcome back, ${user.displayName || 'Your Majesty'}.`,
      })

      // Navigation based on role
      setTimeout(() => {
        if (role === "admin") {
          router.push("/dashboard/admin")
        } else {
          router.push("/dashboard/customer")
        }
      }, 800)

    } catch (error: any) {
      console.error(error)
      toast({
        variant: "destructive",
        title: "Authentication Failed",
        description: error.message || "Please check your credentials.",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-20 flex flex-col items-center">
        <Card className="w-full max-w-md bg-secondary/30 border-white/5 glass-morphism mb-6 overflow-hidden relative">
          {success && (
            <div className="absolute inset-0 z-50 bg-background/90 backdrop-blur-sm flex flex-col items-center justify-center animate-in fade-in duration-300">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-10 h-10 text-green-500 animate-bounce" />
              </div>
              <h2 className="font-headline text-2xl text-white italic">Access Granted</h2>
              <p className="text-muted-foreground uppercase tracking-widest text-[10px] mt-2">Entering your royal domain...</p>
            </div>
          )}
          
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
                  <Label htmlFor="name" className="text-xs uppercase tracking-widest text-muted-foreground">Full Name</Label>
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
                <Label htmlFor="email" className="text-xs uppercase tracking-widest text-muted-foreground">Email Address</Label>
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
                <Label htmlFor="password" id="password-label" className="text-xs uppercase tracking-widest text-muted-foreground">Security Key</Label>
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
                className="w-full gold-gradient text-background font-bold h-12 rounded-xl mt-4"
                disabled={loading || success}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isLogin ? "Sign In" : "Begin Journey")}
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
              <span className="font-bold text-gold">Admin Reminder:</span> Access with <span className="text-white">pbeypi71@gmail.com</span> for full command.
            </div>
          </div>
        )}
      </main>
    </div>
  )
}