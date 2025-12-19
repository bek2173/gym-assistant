import bcrypt from "bcryptjs"

export interface User {
  _id?: string
  username: string
  password: string
  name: string
  createdAt: Date
  fitnessProfile?: {
    goal?: string
    experience?: string
    preferences?: string[]
  }
  chatHistory?: Array<{
    role: "user" | "assistant"
    content: string
    timestamp: Date
  }>
}

const dummyUsers: Map<string, User> = new Map()

// Seed with demo user
const initDemoUser = async () => {
  if (dummyUsers.size === 0) {
    const hashedPassword = await bcrypt.hash("123", 10)
    dummyUsers.set("123", {
      _id: "demo-user-001",
      username: "123",
      password: hashedPassword,
      name: "Fitness Enthusiast",
      createdAt: new Date(),
      fitnessProfile: {
        goal: "Build strength and endurance",
        experience: "Intermediate",
        preferences: ["weightlifting", "cardio", "yoga"],
      },
      chatHistory: [],
    })
  }
}

initDemoUser()

export async function getUserByUsername(username: string): Promise<User | null> {
  await initDemoUser()
  return dummyUsers.get(username) || null
}

export async function createUser(username: string, password: string, name: string): Promise<User> {
  await initDemoUser()

  const hashedPassword = await bcrypt.hash(password, 10)

  const newUser: User = {
    _id: `user-${Date.now()}`,
    username,
    password: hashedPassword,
    name,
    createdAt: new Date(),
    fitnessProfile: {},
    chatHistory: [],
  }

  dummyUsers.set(username, newUser)
  return newUser
}

export async function verifyPassword(username: string, password: string): Promise<User | null> {
  const user = await getUserByUsername(username)
  if (!user) return null

  const isValid = await bcrypt.compare(password, user.password)
  return isValid ? user : null
}

export async function updateUserChatHistory(
  username: string,
  message: { role: "user" | "assistant"; content: string },
) {
  await initDemoUser()

  const user = dummyUsers.get(username)
  if (user) {
    if (!user.chatHistory) {
      user.chatHistory = []
    }
    user.chatHistory.push({
      ...message,
      timestamp: new Date(),
    })
  }
}

export async function getUserChatHistory(username: string) {
  await initDemoUser()

  const user = await getUserByUsername(username)
  return user?.chatHistory || []
}
