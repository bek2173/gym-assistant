import { type NextRequest, NextResponse } from "next/server"
import { updateUserChatHistory, getUserChatHistory } from "@/lib/db/users"

// Tiered Model List (Ranked from highest quality to highest quota)
const MODEL_TIERS = [
  "gemini-3-pro-preview",    // Frontier logic
  "gemini-3-flash-preview",  // Pro-level speed
  "gemini-2.5-pro",          // High intelligence fallback
  "gemini-2.5-flash",        // Reliable speed fallback
  "gemini-2.5-flash-lite"    // Maximum daily quota
]

// 🔑 HARDCODE YOUR GEMINI API KEY HERE
const GEMINI_API_KEY = "YOUR_API_KEY"

export async function POST(req: NextRequest) {
  try {
    const { message, username } = await req.json()

    if (!message || !username) {
      return NextResponse.json(
        { error: "Message and username are required" },
        { status: 400 }
      )
    }

    const chatHistory = await getUserChatHistory(username)
    const recentHistory = chatHistory.slice(-10)

    // Core Identity and Rules
    const payloadBase = {
      system_instruction: {
        parts: [{
          text: `You are FitCoach AI, a specialized gym and health assistant created by Bereket.
Expertise: Exercise science, gym workouts, nutrition, and health.

FORMATTING RULES:
1. Use Markdown tables for workout schedules and meal plans.
2. Use headers like | Day | Exercise | Sets | Reps |.

CONVERSATIONAL RULES:
1. ONLY answer questions about exercise, gym, nutrition, and health.
2. For any other topic, respond with: "I am not trained for this. I am only trained to help you achiece your health goals"
3. Be supportive and professional.`
        }]
      },
      contents: [
        ...recentHistory.map((msg: any) => ({
          role: msg.role === "assistant" ? "model" : "user",
          parts: [{ text: msg.content }],
        })),
        {
          role: "user",
          parts: [{ text: message }],
        },
      ],
      generationConfig: {
        temperature: 0.0,
        maxOutputTokens: 1000,
      },
    }

    let assistantMessage = ""
    let success = false

    // 🔁 GEMINI FALLBACK LOOP
    for (const modelId of MODEL_TIERS) {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${GEMINI_API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payloadBase),
          }
        )

        const data = await response.json()

        // Try next model on quota or overload
        if (response.status === 429 || response.status === 503) continue
        if (!response.ok) continue

        assistantMessage =
          data.candidates?.[0]?.content?.parts?.[0]?.text ||
          "I couldn't process that."

        success = true
        break
      } catch (err) {
        console.error(`Model ${modelId} failed:`, err)
      }
    }

    // 🚫 All models failed
    if (!success) {
      return NextResponse.json(
        { message: "Coach is currently resting (All daily limits reached). Try again tomorrow!" },
        { status: 200 }
      )
    }

    // 💾 Save chat history
    await updateUserChatHistory(username, {
      role: "user",
      content: message,
    })

    await updateUserChatHistory(username, {
      role: "assistant",
      content: assistantMessage,
    })

    return NextResponse.json({ message: assistantMessage })

  } catch (error) {
    console.error("Route Error:", error)
    return NextResponse.json(
      { message: "An error occurred." },
      { status: 500 }
    )
  }
}



// import { type NextRequest, NextResponse } from "next/server"
// import { updateUserChatHistory, getUserChatHistory } from "@/lib/db/users"

// // Tiered Model List (Ranked from highest quality to highest quota)
// const MODEL_TIERS = [
//   "gemini-3-pro-preview",
//   "gemini-3-flash-preview",
//   "gemini-2.5-pro",
//   "gemini-2.5-flash",
//   "gemini-2.5-flash-lite"
// ]

// export async function POST(req: NextRequest) {
//   try {
//     const { message, username } = await req.json()

//     if (!message || !username) {
//       return NextResponse.json(
//         { error: "Message and username are required" },
//         { status: 400 }
//       )
//     }

//     const chatHistory = await getUserChatHistory(username)
//     const recentHistory = chatHistory.slice(-10)

//     // 🔑 HARDCODED KEYS (DEV ONLY)
//     const GEMINI_API_KEY = "AIzaSyDiTa-fslVK-cVyd5QqzPRdXjQeogby1xo"
//     const MISTRAL_API_KEY = "PASTE_MISTRAL_KEY_HERE"

//     const payloadBase = {
//       system_instruction: {
//         parts: [{
//           text: `You are FitCoach AI, a specialized gym and health assistant created by Bereket.
// Expertise: Exercise science, gym workouts, nutrition, and health.
// FORMATTING RULES:
// 1. Use Markdown tables for workout schedules and meal plans.
// 2. Use headers like | Day | Exercise | Sets | Reps |.
// CONVERSATIONAL RULES:
// 1. ONLY answer questions about exercise, gym, nutrition, and health.
// 2. For any other topic, respond with: "I am not trained for this."
// 3. Be supportive and professional.`
//         }]
//       },
//       contents: [
//         ...recentHistory.map((msg: any) => ({
//           role: msg.role === "assistant" ? "model" : "user",
//           parts: [{ text: msg.content }],
//         })),
//         {
//           role: "user",
//           parts: [{ text: message }],
//         },
//       ],
//       generationConfig: {
//         temperature: 0.0,
//         maxOutputTokens: 1000,
//       },
//     }

//     let assistantMessage = ""
//     let success = false

//     // ===============================
//     // 1️⃣ GEMINI FALLBACK LOOP
//     // ===============================
//     for (const modelId of MODEL_TIERS) {
//       try {
//         const response = await fetch(
//           `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${GEMINI_API_KEY}`,
//           {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify(payloadBase),
//           }
//         )

//         const data = await response.json()

//         if (response.status === 429 || response.status === 503) continue
//         if (!response.ok) continue

//         assistantMessage =
//           data.candidates?.[0]?.content?.parts?.[0]?.text ||
//           "I couldn't process that."

//         success = true
//         break
//       } catch {
//         continue
//       }
//     }

//     // ===============================
//     // 2️⃣ MISTRAL FINAL FALLBACK
//     // ===============================
//     if (!success) {
//       try {
//         const mistralResponse = await fetch(
//           "https://api.mistral.ai/v1/chat/completions",
//           {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${MISTRAL_API_KEY}`,
//             },
//             body: JSON.stringify({
//               model: "mistral-small-latest",
//               temperature: 0.0,
//               messages: [
//                 {
//                   role: "system",
//                   content: payloadBase.system_instruction.parts[0].text,
//                 },
//                 ...recentHistory.map((msg: any) => ({
//                   role: msg.role,
//                   content: msg.content,
//                 })),
//                 {
//                   role: "user",
//                   content: message,
//                 },
//               ],
//             }),
//           }
//         )

//         const mistralData = await mistralResponse.json()

//         assistantMessage =
//           mistralData.choices?.[0]?.message?.content ||
//           "I couldn't process that."

//         success = true
//       } catch (err) {
//         console.error("Mistral fallback failed:", err)
//       }
//     }

//     // ===============================
//     // 3️⃣ TOTAL FAILURE
//     // ===============================
//     if (!success) {
//       return NextResponse.json(
//         { message: "Coach is currently resting (All daily limits reached). Try again tomorrow!" },
//         { status: 200 }
//       )
//     }

//     await updateUserChatHistory(username, { role: "user", content: message })
//     await updateUserChatHistory(username, { role: "assistant", content: assistantMessage })

//     return NextResponse.json({ message: assistantMessage })

//   } catch (error) {
//     console.error("Route Error:", error)
//     return NextResponse.json(
//       { message: "An error occurred." },
//       { status: 500 }
//     )
//   }
// }
