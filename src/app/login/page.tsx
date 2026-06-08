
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
import { Loader2, Lock, Mail, Sparkles, Info, CheckCircle2, AlertCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [authError, setAuthError] = useState<string | null>(null)
  
  const auth = useAuth()
  const db = useFirestore()
  const router = useRouter()
  const { toast } = useToast()

  const ADMIN_EMAIL = "pbeypi71@gmail.com"

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError(null)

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
      
      const userSnap = await getDoc(userRef)
      const role = user.email === ADMIN_EMAIL ? "admin" : "customer"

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
        title: "Access Granted",
        description: `Welcome to the Royal domain, ${user.displayName || 'Your Majesty'}.`,
      })

      setTimeout(() => {
        if (role === "admin") {
          router.push("/dashboard/admin")
        } else {
          router.push("/dashboard/customer")
        }
      }, 1000)

    } catch (error: any) {
      console.error(error)
      let message = "Please check your credentials."
      if (error.code === 'auth/invalid-credential') {
        message = "Invalid key or identity. If this is your first time, please use 'Begin Journey' to register."
      }
      setAuthError(message)
      toast({
        variant: "destructive",
        title: "Authentication Failed",
        description: message,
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
            <div className="absolute inset-0 z-50 bg-background/95 backdrop-blur-md flex flex-col items-center justify-center animate-in fade-in duration-500">
              <div className="w-20 h-20 rounded-full gold-gradient flex items-center justify-center mb-6 shadow-2xl shadow-primary/40">
                <CheckCircle2 className="w-12 h-12 text-background animate-pulse" />
              </div>
              <h2 className="font-headline text-3xl text-white italic">Access Granted</h2>
              <p className="text-gold uppercase tracking-[0.3em] text-[10px] mt-4 font-bold">Summoning your dashboard...</p>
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
                    placeholder="Your Majesty's Name" 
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

              {authError && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <p>{authError}</p>
                </div>
              )}

              <Button 
                type="submit" 
                className="w-full gold-gradient text-background font-bold h-12 rounded-xl mt-4 hover:scale-[1.02] transition-transform"
                disabled={loading || success}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isLogin ? "Sign In" : "Begin Journey")}
              </Button>
              <div className="text-center pt-4">
                <button 
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-xs text-muted-foreground hover:text-gold transition-colors underline underline-offset-4"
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
              <span className="font-bold text-gold">Admin Reminder:</span> Use <span className="text-white">pbeypi71@gmail.com</span> with key <span className="text-white">PROYAA</span>. If you haven't registered this account yet, please use <span className="text-gold underline">Begin Journey</span> above first.
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
