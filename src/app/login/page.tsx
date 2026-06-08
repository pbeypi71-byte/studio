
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
import { Loader2, Lock, Mail, Sparkles, Info, CheckCircle2, AlertCircle, UserPlus, LogIn } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"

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
        description: "Firebase services are not available.",
      })
      return
    }

    setLoading(true)
    try {
      let userCredential
      if (isLogin) {
        // Sign In Flow
        userCredential = await signInWithEmailAndPassword(auth, email, password)
      } else {
        // Signup Flow
        userCredential = await createUserWithEmailAndPassword(auth, email, password)
        await updateProfile(userCredential.user, { displayName: name || "Royal Member" })
      }

      const user = userCredential.user
      const role = user.email === ADMIN_EMAIL ? "admin" : "customer"
      const userRef = doc(db, "users", user.uid)
      
      // Update/Create Profile Data
      const profileData = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || name || "Royal Guest",
        role: role,
        updatedAt: serverTimestamp(),
        walletBalance: 0,
        status: "active",
        createdAt: serverTimestamp()
      }

      // Non-blocking setDoc call with proper error handling architecture
      setDoc(userRef, profileData, { merge: true })
        .catch(async (err) => {
          const permissionError = new FirestorePermissionError({
            path: userRef.path,
            operation: "write",
            requestResourceData: profileData
          })
          errorEmitter.emit("permission-error", permissionError)
        })

      setSuccess(true)
      toast({
        title: isLogin ? "Welcome Back" : "Signup Successful",
        description: isLogin ? `Access granted to ${user.displayName || 'Your Majesty'}.` : "Your noble account has been created.",
      })

      // Immediate redirect for Admin, small delay for others to see the animation
      setTimeout(() => {
        if (role === "admin") {
          router.push("/dashboard/admin")
        } else {
          router.push("/dashboard/customer")
        }
      }, 1000)

    } catch (error: any) {
      console.error("Auth Error:", error.code, error.message)
      let message = "Please check your credentials."
      
      if (error.code === 'auth/invalid-credential') {
        message = "Incorrect email or password. If you haven't registered, click 'Create account' below."
      } else if (error.code === 'auth/email-already-in-use') {
        message = "This email is already part of the kingdom. Please sign in instead."
      } else if (error.code === 'auth/weak-password') {
        message = "The security key must be at least 6 characters long."
      } else if (error.code === 'auth/user-not-found') {
        message = "No record of this email found. Please register first."
      } else if (error.code === 'auth/too-many-requests') {
        message = "Too many failed attempts. Please try again in a few minutes."
      }
      
      setAuthError(message)
      toast({
        variant: "destructive",
        title: "Journey Interrupted",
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
        <Card className="w-full max-w-md bg-secondary/30 border-white/5 glass-morphism mb-6 overflow-hidden relative shadow-2xl">
          {success && (
            <div className="absolute inset-0 z-50 bg-background/95 backdrop-blur-md flex flex-col items-center justify-center animate-in fade-in duration-500">
              <div className="w-20 h-20 rounded-full gold-gradient flex items-center justify-center mb-6 shadow-2xl shadow-primary/40">
                <CheckCircle2 className="w-12 h-12 text-background animate-bounce" />
              </div>
              <h2 className="font-headline text-3xl text-white italic">Welcome to the Court</h2>
              <p className="text-gold uppercase tracking-[0.3em] text-[10px] mt-4 font-bold">Synchronizing Royal Access...</p>
            </div>
          )}
          
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 gold-gradient rounded-full flex items-center justify-center mb-2 shadow-lg shadow-primary/20">
              {isLogin ? <LogIn className="text-background w-6 h-6" /> : <UserPlus className="text-background w-6 h-6" />}
            </div>
            <CardTitle className="font-headline text-3xl italic text-white">
              {isLogin ? "Royal Access" : "Join the Kingdom"}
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
                    placeholder="Enter your name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-background border-white/10"
                    required={!isLogin}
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
                <Label htmlFor="password" className="text-xs uppercase tracking-widest text-muted-foreground">Security Key</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="password"
                    type="password" 
                    placeholder="Minimum 6 characters" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-background border-white/10 pl-10"
                    required
                  />
                </div>
              </div>

              {authError && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>{authError}</p>
                </div>
              )}

              <Button 
                type="submit" 
                className="w-full gold-gradient text-background font-bold h-12 rounded-xl mt-4 hover:scale-[1.02] transition-all"
                disabled={loading || success}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isLogin ? "Sign In to Bazzaar" : "Begin Journey")}
              </Button>
              <div className="text-center pt-4">
                <button 
                  type="button"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setAuthError(null);
                  }}
                  className="text-xs text-muted-foreground hover:text-gold transition-colors underline underline-offset-4"
                >
                  {isLogin ? "New to Royal Bazzaar? Create account" : "Already have a title? Sign in"}
                </button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="max-w-md w-full p-5 rounded-xl bg-primary/5 border border-primary/10 flex items-start gap-3 shadow-lg">
          <Info className="w-5 h-5 text-gold shrink-0 mt-0.5" />
          <div className="text-[10px] text-muted-foreground uppercase tracking-widest leading-relaxed">
            <p className="font-bold text-gold mb-1">Signup Guide:</p>
            1. Use <span className="text-white">pbeypi71@gmail.com</span> for <span className="text-white">Admin Access</span>.<br/>
            2. If you see "Authentication Failed" on login, click <span className="text-gold underline">Create account</span> at the bottom and use <span className="text-white">Begin Journey</span>.<br/>
            3. Once registered, the kingdom will remember you forever.
          </div>
        </div>
      </main>
    </div>
  )
}
