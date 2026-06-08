"use client"

import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MessageSquare, Phone, MapPin, Send, Sparkles } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

export default function ContactPage() {
  const { toast } = useToast()
  const [sending, setSending] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    
    // Simulate sending
    setTimeout(() => {
      setSending(false)
      toast({
        title: "Message Sent",
        description: "Your royal inquiry has been dispatched to the concierge.",
      })
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-20 max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3 h-3" />
            Imperial Concierge
          </div>
          <h1 className="font-headline text-5xl md:text-6xl text-white italic">Contact & Support</h1>
          <p className="text-muted-foreground max-w-xl mx-auto uppercase tracking-widest text-[10px]">
            Our royal assistants are standing by to serve your every fashion need.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-secondary/30 border-white/5 glass-morphism">
                <CardContent className="p-6 space-y-4">
                  <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-background" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-1">Email Support</h3>
                    <p className="text-gold font-headline italic">royal@gmail.com</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-secondary/30 border-white/5 glass-morphism">
                <CardContent className="p-6 space-y-4">
                  <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-background" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-1">Feedback</h3>
                    <p className="text-gold font-headline italic text-sm">royal@gmail.com</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-secondary/30 border-white/5 glass-morphism">
              <CardContent className="p-8 space-y-6">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-1">Voice Concierge</h4>
                    <p className="text-muted-foreground text-sm">+1 (800) ROYAL-BZR</p>
                    <p className="text-[10px] text-primary mt-1 font-bold">24/7 Priority Line for Elite Members</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-1">Imperial Headquarters</h4>
                    <p className="text-muted-foreground text-sm">Suite 101, Crystal Tower<br />Milan, Italy 20121</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="bg-secondary/30 border-white/5 glass-morphism overflow-hidden">
            <CardHeader className="bg-primary/5 border-b border-white/5 p-8">
              <CardTitle className="font-headline text-2xl text-white italic">Send an Inquiry</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Your Name</label>
                    <Input placeholder="E.g. Alexander Noble" className="bg-background/50 border-white/10" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Email Address</label>
                    <Input type="email" placeholder="you@noble.com" className="bg-background/50 border-white/10" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Subject</label>
                  <Input placeholder="Inquiry about Royal Collection" className="bg-background/50 border-white/10" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Message</label>
                  <Textarea placeholder="How may we assist you today?" className="min-h-[150px] bg-background/50 border-white/10" required />
                </div>
                <Button type="submit" className="w-full gold-gradient text-background font-bold h-14 rounded-xl flex items-center justify-center gap-2 group" disabled={sending}>
                  {sending ? "Dispatching..." : (
                    <>
                      Send Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
