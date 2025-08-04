import { redirect } from "next/navigation"
import { query } from "@/lib/db"
import { setSession } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { verifyPassword } from "@/lib/password"

async function userLogin(formData: FormData) {
  "use server"

  const email = formData.get("email") as string
  const password = formData.get("password") as string

  const users = await query("SELECT * FROM users WHERE email = ?", [email])

  if (users.length > 0) {
    const isValidPassword = await verifyPassword(password, users[0].password)
    if (isValidPassword) {
      await setSession({
        id: users[0].id,
        name: users[0].name,
        email: users[0].email,
        role: "user",
        password_changed: users[0].password_changed,
      })

      if (!users[0].password_changed) {
        redirect("/user/reset-password") // Direct redirect
      } else {
        redirect("/user/dashboard") // Direct redirect
      }
    }
  }

  redirect("/user/login?error=invalid") // Direct redirect for invalid credentials
}

export default function UserLogin({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">User Login</CardTitle>
          <CardDescription className="text-center">Enter your credentials to access your dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={userLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="user@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" placeholder="password" required />
            </div>
            {searchParams.error && (
              <p className="text-red-500 text-sm text-center">Invalid credentials. Please try again.</p>
            )}
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">Demo: user@rigmarketing.com / password</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
