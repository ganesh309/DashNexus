import { requireAuth } from "@/lib/auth"
import { query } from "@/lib/db"
import { MarketingDashboard } from "@/components/marketing-dashboard"
import { redirect } from "next/navigation"

export default async function MarketingDashboardPage() {
  const user = await requireAuth(["marketing"], "/marketing/login") // Redirect to marketing login if not authenticated

  if (!user.password_changed) {
    redirect("/marketing/reset-password") // If password not changed, redirect to reset page
  }

  const companyData = await query("SELECT * FROM company_data")

  return <MarketingDashboard user={user} companyData={companyData} />
}
