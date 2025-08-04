import { requireAuth } from "@/lib/auth"
import { query } from "@/lib/db"
import { redirect } from "next/navigation"
import { UserDashboard } from "@/components/user-dashboard"

export default async function UserDashboardPage() {
  const user = await requireAuth(["user"], "/user/login") // Redirect to user login if not authenticated

  if (!user.password_changed) {
    redirect("/user/reset-password") // If password not changed, redirect to reset page
  }

  const companyData = await query("SELECT * FROM company_data WHERE created_by = ?", [user.id])

  return <UserDashboard user={user} companyData={companyData} />
}
