"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, Dumbbell, Sparkles, LogOut, User, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import { MarkdownMessage } from "@/components/MarkdownMessage"

type Message = {
  id: string
  content: string
  role: "user" | "assistant"
  timestamp: Date
}

const initialMessages: Message[] = [
  {
    id: "1",
    content:
      "Hey there! I'm your personal gym assistant 💪\n\nAsk me for **workout plans**, **nutrition tables**, or **exercise breakdowns**.",
    role: "assistant",
    timestamp: new Date(),
  },
]

const suggestions = [
  "Create a beginner workout plan",
  "Nutrition tips for muscle gain",
  "Show a weekly workout table",
  "Morning workout routine ideas",
]

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [username, setUsername] = useState("")
  const [userName, setUserName] = useState("")
  const [mounted, setMounted] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const userStr = localStorage.getItem("gym_assistant_user")
    if (userStr) {
      const user = JSON.parse(userStr)
      setUsername(user.username)
      setUserName(user.name)
    }
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading || !username) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          username,
        }),
      })

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.message,
        role: "assistant",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          content: "❌ Something went wrong. Please try again.",
          role: "assistant",
          timestamp: new Date(),
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend()
  }

  const handleLogout = () => {
    localStorage.removeItem("gym_assistant_auth")
    localStorage.removeItem("gym_assistant_user")
    window.location.reload()
  }

  return (
    <div className="flex flex-col h-screen bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated gradient orbs */}
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, oklch(0.8 0.15 240) 0%, transparent 70%)",
            animation: "float 20s ease-in-out infinite, pulse-subtle 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-15 blur-3xl"
          style={{
            background: "radial-gradient(circle, oklch(0.7 0.12 280) 0%, transparent 70%)",
            animation: "float 25s ease-in-out infinite reverse, pulse-subtle 10s ease-in-out infinite",
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl"
          style={{
            background: "radial-gradient(circle, oklch(0.75 0.18 260) 0%, transparent 70%)",
            animation: "float 15s ease-in-out infinite, pulse-subtle 6s ease-in-out infinite",
            animationDelay: "1s",
          }}
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(oklch(0.5 0 0) 1px, transparent 1px),
              linear-gradient(90deg, oklch(0.5 0 0) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            animation: "grid-move 20s linear infinite",
          }}
        />

        {/* Floating particles */}
        {mounted &&
          Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `particle-float ${10 + Math.random() * 20}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
      </div>

      <header className="border-b border-border/60 bg-card/80 backdrop-blur-xl sticky top-0 z-20 opacity-0 animate-slide-down shadow-lg shadow-primary/5 relative">
        {/* Header glow effect */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent" />

        <div className="container mx-auto px-4 py-4 flex justify-between items-center relative z-10">
          <div className="flex items-center gap-3 opacity-0 animate-fade-in [animation-delay:200ms]">
            <div className="relative w-11 h-11 rounded-xl bg-linear-to-br from-primary via-primary/90 to-[oklch(0.6_0.15_240)] flex items-center justify-center shadow-lg shadow-primary/30 group hover:scale-110 hover:rotate-3 transition-all duration-500">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Dumbbell className="w-5 h-5 text-primary-foreground animate-bounce-custom relative z-10" />
              {/* Pulsing rings */}
              <div className="absolute inset-0 rounded-xl border-2 border-primary/40 animate-ping-slow" />
            </div>
            <div>
              <h1 className="font-bold text-lg bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                FitCoach AI
              </h1>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-primary animate-pulse-slow" />
                {userName ? `Hey ${userName}` : "Your personal assistant"}
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="opacity-0 animate-fade-in [animation-delay:300ms] hover:border-primary/40 hover:bg-primary/5 hover:scale-105 transition-all duration-300 rounded-xl group relative overflow-hidden bg-transparent"
          >
            {/* Button shine effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] group-hover:transition-transform group-hover:duration-1000" />
            <LogOut className="w-4 h-4 mr-1.5 group-hover:rotate-12 transition-transform duration-300" />
            <span className="relative z-10">Logout</span>
          </Button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto relative z-10">
        <div className="container mx-auto px-4 py-6 max-w-4xl space-y-4">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-3 opacity-0 animate-fade-in",
                message.role === "user" ? "justify-end" : "justify-start",
              )}
              style={{ animationDelay: `${index * 50}ms`, animationFillMode: "forwards" }}
            >
              {message.role === "assistant" && (
                <Avatar className="border-2 border-primary/30 shadow-lg shadow-primary/20 animate-pulse-slow">
                  <AvatarFallback className="bg-linear-to-br from-primary via-primary/90 to-[oklch(0.6_0.15_240)] text-primary-foreground">
                    <Sparkles className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
              )}

              <Card
                className={cn(
                  "px-4 py-3 max-w-[80%] rounded-2xl shadow-lg transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5 relative overflow-hidden group/message backdrop-blur-sm",
                  message.role === "user"
                    ? "bg-linear-to-br from-primary via-primary/95 to-[oklch(0.6_0.15_240)] text-primary-foreground border-primary/30 shadow-primary/20"
                    : "bg-card/80 border-border/60 hover:border-primary/30",
                )}
              >
                {/* Message glow effect on hover */}
                {message.role === "assistant" && (
                  <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-[oklch(0.7_0.18_240)] to-[oklch(0.7_0.12_280)] opacity-0 group-hover/message:opacity-10 transition-opacity duration-500 pointer-events-none blur-xl" />
                )}

                <div className="relative z-10">
                  {message.role === "assistant" ? (
                    <MarkdownMessage content={message.content} />
                  ) : (
                    <p className="text-sm leading-relaxed">{message.content}</p>
                  )}
                </div>
              </Card>

              {message.role === "user" && (
                <Avatar className="border-2 border-primary/30 shadow-lg shadow-primary/20">
                  <AvatarFallback className="bg-muted">
                    <User className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3 justify-start opacity-0 animate-fade-in">
              <Avatar className="border-2 border-primary/30 shadow-lg shadow-primary/20 animate-pulse-slow">
                <AvatarFallback className="bg-linear-to-br from-primary via-primary/90 to-[oklch(0.6_0.15_240)] text-primary-foreground">
                  <Sparkles className="w-4 h-4" />
                </AvatarFallback>
              </Avatar>
              <Card className="px-4 py-3 rounded-2xl bg-card/80 backdrop-blur-sm border-border/60 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:0ms]" />
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:150ms]" />
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:300ms]" />
                  </div>
                  <span className="text-sm text-muted-foreground">AI is thinking...</span>
                </div>
              </Card>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {messages.length === 1 && (
        <div className="border-t border-border/60 bg-card/80 backdrop-blur-xl relative z-10 shadow-lg shadow-primary/5">
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent" />

          <div className="container mx-auto px-4 py-4 flex gap-2 flex-wrap max-w-4xl">
            {suggestions.map((s, i) => (
              <Button
                key={s}
                variant="outline"
                size="sm"
                onClick={() => setInput(s)}
                className="opacity-0 animate-slide-up hover:border-primary/40 hover:bg-primary/5 hover:scale-105 transition-all duration-300 rounded-xl group relative overflow-hidden"
                style={{ animationDelay: `${i * 100}ms`, animationFillMode: "forwards" }}
              >
                {/* Suggestion button shine effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] group-hover:transition-transform group-hover:duration-1000" />
                <Zap className="w-3 h-3 mr-1.5 group-hover:text-primary transition-colors duration-300 relative z-10" />
                <span className="relative z-10">{s}</span>
              </Button>
            ))}
          </div>
        </div>
      )}

      <div className="border-t border-border/60 bg-card/80 backdrop-blur-xl sticky bottom-0 z-10 shadow-2xl shadow-primary/5 relative">
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent" />

        <div className="container mx-auto px-4 py-4 flex gap-2 max-w-4xl relative z-10">
          <div className="flex-1 relative group/input">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about workouts, nutrition, tables..."
              disabled={isLoading}
              className="h-12 px-4 text-base bg-background/80 backdrop-blur-sm border-2 border-border/80 focus:border-[oklch(0.7_0.15_260)] focus:ring-4 focus:ring-[oklch(0.7_0.15_260)]/20 transition-all duration-300 hover:border-border hover:bg-background placeholder:text-muted-foreground/50 rounded-xl"
            />
            {/* Input focus glow effect */}
            <div className="absolute inset-0 rounded-xl bg-linear-to-r from-[oklch(0.7_0.18_240)] to-[oklch(0.7_0.12_280)] opacity-0 group-focus-within/input:opacity-10 transition-opacity duration-300 pointer-events-none blur-xl" />
          </div>

          <Button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="h-12 px-5 bg-linear-to-r from-[oklch(0.7_0.18_240)] via-[oklch(0.7_0.15_260)] to-[oklch(0.7_0.12_280)] bg-[length:200%_100%] hover:bg-[length:100%_100%] text-primary-foreground font-semibold shadow-xl shadow-[oklch(0.7_0.15_260)]/40 hover:shadow-[oklch(0.7_0.15_260)]/60 transition-all duration-500 hover:scale-105 active:scale-95 rounded-xl relative overflow-hidden group/button animate-gradient-x disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {/* Button shimmer effect */}
            <div className="absolute inset-0 opacity-0 group-hover/button:opacity-100 transition-opacity duration-500 bg-linear-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/button:translate-x-[100%] group-hover/button:transition-transform group-hover/button:duration-1000" />
            <Send className="w-4 h-4 relative z-10 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5 transition-transform duration-300" />
          </Button>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -30px) scale(1.05);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.95);
          }
        }

        @keyframes pulse-subtle {
          0%, 100% {
            opacity: 0.2;
          }
          50% {
            opacity: 0.4;
          }
        }

        @keyframes grid-move {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(50px, 50px);
          }
        }

        @keyframes particle-float {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          50% {
            transform: translate(calc(var(--random-x, 50) * 1px), calc(var(--random-y, -100) * 1px)) scale(1.5);
          }
        }

        @keyframes gradient-x {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes slide-down {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes bounce-custom {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @keyframes ping-slow {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        .animate-gradient-x {
          animation: gradient-x 3s ease infinite;
        }

        .animate-slide-down {
          animation: slide-down 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-slide-up {
          animation: slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }

        .animate-bounce-custom {
          animation: bounce-custom 2s ease-in-out infinite;
        }

        .animate-ping-slow {
          animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
