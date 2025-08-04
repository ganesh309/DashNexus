import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export interface User {
  id: number
  name?: string
  username?: string
  email?: string
  role: "admin" | "user" | "marketing"
  password_changed?: boolean
}

export async function getSession(): Promise<User | null> {
  const cookieStore = cookies() // No await needed here
  const sessionCookie = cookieStore.get("session")

  if (!sessionCookie) {
    console.log("getSession: No session cookie found.")
    return null
  }

  try {
    const user = JSON.parse(sessionCookie.value)
    console.log("getSession: Session cookie found and parsed.", user.role, user.id)
    return user
  } catch (e) {
    console.error("getSession: Error parsing session cookie:", e)
    return null
  }
}

export async function setSession(user: User) {
  const cookieStore = cookies() // No await needed here
  cookieStore.set("session", JSON.stringify(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: "/",
    sameSite: "lax", // Added sameSite for better compatibility
  })
  console.log("setSession: Session cookie set for user:", user.role, user.id)
}

export async function clearSession() {
  const cookieStore = cookies() // No await needed here
  cookieStore.delete("session")
  console.log("clearSession: Session cookie deleted.")
}

export async function requireAuth(allowedRoles?: string[], redirectToLoginPath = "/") {
  const user = await getSession()

  if (!user) {
    console.log("requireAuth: No user session, redirecting to", redirectToLoginPath)
    redirect(redirectToLoginPath)
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    console.log("requireAuth: User role not allowed, redirecting to /unauthorized")
    redirect("/unauthorized")
  }

  console.log("requireAuth: User authenticated and authorized.", user.role, user.id)
  return user
}
