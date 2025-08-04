import { requireAuth } from "@/lib/auth"
import { query } from "@/lib/db"
import { AdminDashboard } from "@/components/admin-dashboard"

export default async function AdminDashboardPage() {
  await requireAuth(["admin"])

  const companyData = await query("SELECT * FROM company_data")
  const users = await query("SELECT * FROM users")
  const marketingUsers = await query("SELECT * FROM marketing")

  return <AdminDashboard companyData={companyData} users={users} marketingUsers={marketingUsers} />
}
