import { redirect } from "next/navigation"
import { query, checkTablesExist } from "@/lib/db"
import { setSession } from "@/lib/auth"
import { verifyPassword } from "@/lib/password"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertTriangle } from "lucide-react"

async function adminLogin(formData: FormData) {
  "use server"

  const username = formData.get("username") as string
  const password = formData.get("password") as string

  const admins = await query("SELECT * FROM admin WHERE username = ?", [username])

  if (admins.length > 0) {
    const isValidPassword = await verifyPassword(password, admins[0].password)
    if (isValidPassword) {
      await setSession({
        id: admins[0].id,
        username: admins[0].username,
        role: "admin",
      })
      redirect("/admin/dashboard") // Direct redirect
    }
  }

  redirect("/admin/login?error=invalid") // Direct redirect for invalid credentials
}

export default async function AdminLogin({ searchParams }: { searchParams: { error?: string } }) {
  // Check if tables exist
  const tablesStatus = await checkTablesExist()
  const allTablesExist = Object.values(tablesStatus).every(Boolean)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        {!allTablesExist && (
          <Alert className="border-orange-200 bg-orange-50">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800">
              <strong>Database Setup Required!</strong>
              <br />
              Please run the database setup scripts in your Supabase dashboard:
              <br />
              1. Go to SQL Editor in Supabase
              <br />
              2. Run `scripts/01-create-tables.sql`
              <br />
              3. Run `scripts/02-seed-data.sql`
              <br />
              <br />
              Missing tables:{" "}
              {Object.entries(tablesStatus)
                .filter(([_, exists]) => !exists)
                .map(([table]) => table)
                .join(", ")}
            </AlertDescription>
          </Alert>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-center">Admin Login</CardTitle>
            <CardDescription className="text-center">
              Enter your admin credentials to access the dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={adminLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input id="username" name="username" type="text" placeholder="admin" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" placeholder="password" required />
              </div>
              {searchParams.error === "invalid" && (
                <p className="text-red-500 text-sm text-center">Invalid credentials. Please try again.</p>
              )}
              {/* The 'database' error is now handled by the allTablesExist check */}
              <Button type="submit" className="w-full" disabled={!allTablesExist}>
                {allTablesExist ? "Login" : "Setup Database First"}
              </Button>
            </form>
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">Default: admin / password</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
