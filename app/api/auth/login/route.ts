import { NextResponse } from "next/server"
import { verifyPassword } from "@/lib/db/users"

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json()

    if (!username || !password) {
      return NextResponse.json({ error: "Username and password are required" }, { status: 400 })
    }

    const user = await verifyPassword(username, password)

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Return user info without password
    return NextResponse.json({
      user: {
        username: user.username,
        name: user.name,
        fitnessProfile: user.fitnessProfile,
      },
    })
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
