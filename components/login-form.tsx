"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import {
  Dumbbell,
  Lock,
  User,
  Sparkles,
  ChevronRight,
  Zap,
  Heart,
  TrendingUp,
  Eye,
  EyeOff,
  Activity,
} from "lucide-react"

const CREDENTIALS = {
  username: "123",
  password: "123",
}

export function LoginForm() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      })

      const data = await response.json()

      if (response.ok) {
        localStorage.setItem("gym_assistant_auth", "true")
        localStorage.setItem("gym_assistant_user", JSON.stringify(data.user))
        window.location.reload()
      } else {
        setError(data.error || "Invalid credentials. Please try again.")
        setIsLoading(false)
      }
    } catch (error) {
      setError("An error occurred. Please try again.")
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated gradient orbs */}
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-30 blur-3xl"
          style={{
            background: "radial-gradient(circle, oklch(0.8 0.15 240) 0%, transparent 70%)",
            animation: "float 20s ease-in-out infinite, pulse-subtle 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-25 blur-3xl"
          style={{
            background: "radial-gradient(circle, oklch(0.7 0.12 280) 0%, transparent 70%)",
            animation: "float 25s ease-in-out infinite reverse, pulse-subtle 10s ease-in-out infinite",
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, oklch(0.75 0.18 260) 0%, transparent 70%)",
            animation: "float 15s ease-in-out infinite, pulse-subtle 6s ease-in-out infinite",
            animationDelay: "1s",
          }}
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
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
          Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary/40 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `particle-float ${10 + Math.random() * 20}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
      </div>

      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 lg:gap-16 items-center relative z-10">
        <div className="hidden lg:flex flex-col gap-10 opacity-0 animate-slide-in-left [animation-delay:100ms]">
          <div className="flex items-center gap-5 group">
            <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary via-primary/90 to-[oklch(0.6_0.15_240)] shadow-2xl shadow-primary/40 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-primary/60">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Dumbbell className="w-10 h-10 text-primary-foreground animate-bounce-custom relative z-10" />
              {/* Pulsing rings */}
              <div className="absolute inset-0 rounded-2xl border-2 border-primary/40 animate-ping-slow" />
              <div className="absolute inset-0 rounded-2xl border-2 border-primary/30 animate-ping-slower" />
            </div>
            <div>
              <h2 className="text-5xl font-bold bg-linear-to-r from-foreground via-foreground to-foreground/60 bg-clip-text text-transparent">
                FitCoach AI
              </h2>
              <p className="text-sm text-muted-foreground mt-1 flex items-center gap-2">
                <Activity className="w-4 h-4 text-primary animate-pulse" />
                Your Personal Fitness Journey
              </p>
            </div>
          </div>

          <div className="space-y-6 mt-4">
            <h1 className="text-6xl font-bold leading-tight text-balance tracking-tight">
              Train Smarter,
              <br />
              <span className="relative inline-block">
                <span className="bg-linear-to-r from-[oklch(0.7_0.18_240)] via-[oklch(0.7_0.15_260)] to-[oklch(0.7_0.18_240)] bg-[length:200%_100%] bg-clip-text text-transparent animate-gradient-x">
                  Not Harder
                </span>
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-linear-to-r from-[oklch(0.7_0.18_240)] via-[oklch(0.7_0.15_260)] to-[oklch(0.7_0.18_240)] bg-[length:200%_100%] animate-gradient-x rounded-full opacity-60" />
              </span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-xl text-balance">
              Get personalized workout plans, nutrition advice, and expert guidance powered by AI. Your journey to a
              stronger, healthier you starts here.
            </p>
          </div>

          <div className="grid gap-4 mt-6">
            {[
              {
                icon: Zap,
                title: "Custom Workouts",
                desc: "Tailored to your fitness level and goals",
                delay: "200ms",
                color: "oklch(0.7 0.18 240)",
              },
              {
                icon: Heart,
                title: "Nutrition Guidance",
                desc: "Smart meal planning and dietary advice",
                delay: "300ms",
                color: "oklch(0.7 0.15 260)",
              },
              {
                icon: TrendingUp,
                title: "24/7 Support",
                desc: "AI-powered coaching whenever you need it",
                delay: "400ms",
                color: "oklch(0.7 0.12 280)",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="opacity-0 animate-slide-up group cursor-pointer"
                style={{ animationDelay: feature.delay, animationFillMode: "forwards" }}
              >
                <div className="flex gap-5 items-start p-5 rounded-2xl bg-card/40 backdrop-blur-md border border-border/40 hover:border-[oklch(0.7_0.15_260)]/40 hover:bg-card/60 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 hover:scale-[1.02] relative overflow-hidden">
                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] group-hover:transition-transform group-hover:duration-1000" />

                  <div
                    className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 relative"
                    style={{
                      background: `linear-gradient(135deg, ${feature.color}20 0%, ${feature.color}10 100%)`,
                    }}
                  >
                    <div
                      className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: `linear-gradient(135deg, ${feature.color}30 0%, ${feature.color}20 100%)` }}
                    />
                    <feature.icon className="w-7 h-7 relative z-10" style={{ color: feature.color }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-base mb-1.5 group-hover:text-primary transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Card className="w-full p-8 sm:p-10 shadow-2xl border-border/60 backdrop-blur-xl bg-card/80 opacity-0 animate-slide-in-right [animation-delay:200ms] hover:shadow-[oklch(0.7_0.15_260)]/20 transition-all duration-700 relative overflow-hidden group/card">
          {/* Animated border gradient */}
          <div className="absolute inset-0 rounded-xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-700 pointer-events-none">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[oklch(0.7_0.18_240)] via-[oklch(0.7_0.15_260)] to-[oklch(0.7_0.18_240)] bg-[length:200%_100%] animate-gradient-x opacity-20 blur-xl" />
          </div>

          {/* Mobile Header */}
          <div className="flex lg:hidden items-center gap-4 mb-10 opacity-0 animate-fade-in [animation-delay:300ms] justify-center sm:justify-start">
            <div className="relative flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-primary via-primary/90 to-[oklch(0.6_0.15_240)] shadow-xl">
              <Dumbbell className="w-8 h-8 text-primary-foreground animate-bounce-custom" />
              <div className="absolute inset-0 rounded-xl border-2 border-primary/40 animate-ping-slow" />
            </div>
            <div className="text-center sm:text-left">
              <h1 className="text-3xl font-bold bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                FitCoach AI
              </h1>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5 justify-center sm:justify-start mt-1">
                <Activity className="w-3 h-3 text-primary" />
                Your Fitness Assistant
              </p>
            </div>
          </div>

          <div className="mb-10 opacity-0 animate-fade-in [animation-delay:400ms] text-center lg:text-left relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-balance">Welcome Back</h2>
            <p className="text-sm text-muted-foreground text-balance">Sign in to continue your fitness journey</p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 opacity-0 animate-fade-in [animation-delay:500ms] relative z-10"
          >
            <div className="space-y-2.5 group/input">
              <label htmlFor="username" className="text-sm font-semibold flex items-center gap-2">
                Username
                <span className="text-xs text-muted-foreground font-normal">(required)</span>
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground transition-all duration-300 group-focus-within/input:text-primary group-focus-within/input:scale-110 z-10" />
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  className="pl-12 pr-4 h-14 text-base bg-background/80 backdrop-blur-sm border-2 border-border/80 focus:border-[oklch(0.7_0.15_260)] focus:ring-4 focus:ring-[oklch(0.7_0.15_260)]/20 transition-all duration-300 hover:border-border hover:bg-background placeholder:text-muted-foreground/50 rounded-xl"
                  required
                />
                {/* Focus glow effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[oklch(0.7_0.18_240)] to-[oklch(0.7_0.12_280)] opacity-0 group-focus-within/input:opacity-10 transition-opacity duration-300 pointer-events-none blur-xl" />
              </div>
            </div>

            <div className="space-y-2.5 group/input">
              <label htmlFor="password" className="text-sm font-semibold flex items-center gap-2">
                Password
                <span className="text-xs text-muted-foreground font-normal">(required)</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground transition-all duration-300 group-focus-within/input:text-primary group-focus-within/input:scale-110 z-10" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pl-12 pr-12 h-14 text-base bg-background/80 backdrop-blur-sm border-2 border-border/80 focus:border-[oklch(0.7_0.15_260)] focus:ring-4 focus:ring-[oklch(0.7_0.15_260)]/20 transition-all duration-300 hover:border-border hover:bg-background placeholder:text-muted-foreground/50 rounded-xl"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-all duration-300 z-10 focus:outline-none hover:scale-110 active:scale-95"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                {/* Focus glow effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[oklch(0.7_0.18_240)] to-[oklch(0.7_0.12_280)] opacity-0 group-focus-within/input:opacity-10 transition-opacity duration-300 pointer-events-none blur-xl" />
              </div>
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-destructive/10 border-2 border-destructive/30 opacity-0 animate-shake-and-fade-in backdrop-blur-sm">
                <p className="text-sm text-destructive font-medium">{error}</p>
              </div>
            )}

            <Button
              type="submit"
              className="w-full h-14 bg-linear-to-r from-[oklch(0.7_0.18_240)] via-[oklch(0.7_0.15_260)] to-[oklch(0.7_0.12_280)] bg-[length:200%_100%] hover:bg-[length:100%_100%] text-primary-foreground font-bold text-base shadow-2xl shadow-[oklch(0.7_0.15_260)]/40 hover:shadow-[oklch(0.7_0.15_260)]/60 transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] rounded-xl relative overflow-hidden group/button animate-gradient-x"
              disabled={isLoading}
            >
              {/* Button shimmer effect */}
              <div className="absolute inset-0 opacity-0 group-hover/button:opacity-100 transition-opacity duration-500 bg-linear-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/button:translate-x-[100%] group-hover/button:transition-transform group-hover/button:duration-1000" />

              {isLoading ? (
                <div className="flex items-center gap-3 relative z-10">
                  <div className="w-5 h-5 border-3 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  <span>Signing in...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 relative z-10">
                  <span>Sign In</span>
                  <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover/button:translate-x-1" />
                </div>
              )}
            </Button>
          </form>

          <div className="mt-10 text-center opacity-0 animate-fade-in [animation-delay:600ms] relative z-10">
            <p className="text-xs text-muted-foreground flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-primary animate-pulse-slow" />
              Powered by AI technology
            </p>
          </div>
        </Card>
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
            opacity: 0.3;
          }
          50% {
            opacity: 0.5;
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

        @keyframes slide-in-left {
          0% {
            opacity: 0;
            transform: translateX(-50px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-right {
          0% {
            opacity: 0;
            transform: translateX(50px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-up {
          0% {
            opacity: 0;
            transform: translateY(30px);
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

        @keyframes shake-and-fade-in {
          0% {
            opacity: 0;
            transform: translateX(-10px);
          }
          25% {
            transform: translateX(10px);
          }
          50% {
            transform: translateX(-5px);
          }
          75% {
            transform: translateX(5px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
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

        @keyframes ping-slower {
          0% {
            transform: scale(1);
            opacity: 0.5;
          }
          100% {
            transform: scale(2);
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

        .animate-slide-in-left {
          animation: slide-in-left 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-slide-up {
          animation: slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }

        .animate-shake-and-fade-in {
          animation: shake-and-fade-in 0.5s ease-out forwards;
        }

        .animate-bounce-custom {
          animation: bounce-custom 2s ease-in-out infinite;
        }

        .animate-ping-slow {
          animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .animate-ping-slower {
          animation: ping-slower 4s cubic-bezier(0, 0, 0.2, 1) infinite;
          animation-delay: 0.5s;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
