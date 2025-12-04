import { NextRequest, NextResponse } from "next/server"

const DEMO_EMAIL = "student@universe.com"
const DEMO_PASSWORD = "password123"
const COOKIE_NAME = "universe-auth"

export async function POST(req: NextRequest) {
  const { email, password } = await req.json()

  if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
    const res = NextResponse.json(
      {
        message: "Logged in successfully",
        user: { email },
      },
      { status: 200 }
    )

    // Simple demo cookie – in a real app use a signed session/JWT
    res.cookies.set(COOKIE_NAME, "demo-auth-token", {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24, // 1 day
    })

    return res
  }

  return NextResponse.json(
    { error: "Invalid email or password" },
    { status: 401 }
  )
}



