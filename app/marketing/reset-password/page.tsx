import { redirect } from "next/navigation"
import { requireAuth, setSession } from "@/lib/auth" // Import setSession
import { query } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { hashPassword } from "@/lib/password"

async function resetPassword(formData: FormData) {
  "use server"

  const user = await requireAuth(["marketing"], "/marketing/login") // Ensure user is authenticated for this action
  const newPassword = formData.get("password") as string
  const confirmPassword = formData.get("confirmPassword") as string

  if (newPassword !== confirmPassword) {
    redirect("/marketing/reset-password?error=mismatch")
  }

  const hashedPassword = await hashPassword(newPassword)
  await query("UPDATE marketing SET password = ?, password_changed = TRUE WHERE id = ?", [hashedPassword, user.id])

  // IMPORTANT: Update the session to reflect the password_changed status
  await setSession({ ...user, password_changed: true })

  redirect("/marketing/dashboard")
}

export default async function ResetPassword({ searchParams }: { searchParams: { error?: string } }) {
  const user = await requireAuth(["marketing"], "/marketing/login") // Redirect to marketing login if not authenticated

  if (user.password_changed) {
    redirect("/marketing/dashboard") // If password already changed, go to dashboard
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-violet-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Reset Password</CardTitle>
          <CardDescription className="text-center">Please change your password to continue</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={resetPassword} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">New Password</Label>
              <Input id="password" name="password" type="password" required minLength={6} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input id="confirmPassword" name="confirmPassword" type="password" required minLength={6} />
            </div>
            {searchParams.error === "mismatch" && (
              <p className="text-red-500 text-sm text-center">Passwords do not match. Please try again.</p>
            )}
            <Button type="submit" className="w-full">
              Update Password
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
