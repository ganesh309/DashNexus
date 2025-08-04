import { redirect } from "next/navigation"
import { query } from "@/lib/db"
import { setSession } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { verifyPassword } from "@/lib/password"

async function marketingLogin(formData: FormData) {
  "use server"

  const email = formData.get("email") as string
  const password = formData.get("password") as string

  const marketingUsers = await query("SELECT * FROM marketing WHERE email = ?", [email])

  if (marketingUsers.length > 0) {
    const isValidPassword = await verifyPassword(password, marketingUsers[0].password)
    if (isValidPassword) {
      await setSession({
        id: marketingUsers[0].id,
        name: marketingUsers[0].name,
        email: marketingUsers[0].email,
        role: "marketing",
        password_changed: marketingUsers[0].password_changed,
      })

      if (!marketingUsers[0].password_changed) {
        redirect("/marketing/reset-password") // Direct redirect
      } else {
        redirect("/marketing/dashboard") // Direct redirect
      }
    }
  }

  redirect("/marketing/login?error=invalid") // Direct redirect for invalid credentials
}

export default function MarketingLogin({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-violet-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Marketing Login</CardTitle>
          <CardDescription className="text-center">
            Enter your credentials to access the marketing dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={marketingLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="marketing@example.com" required />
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
            <p className="text-sm text-gray-600">Demo: marketing@rigmarketing.com / password</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
