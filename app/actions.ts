"use server"

import { redirect } from "next/navigation"
import { query } from "@/lib/db"
import { requireAuth, clearSession } from "@/lib/auth"
import { hashPassword } from "@/lib/password"
import { revalidatePath } from "next/cache" // Import revalidatePath

export async function addNewMember(formData: FormData) {
  await requireAuth(["admin"])

  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const password = formData.get("password") as string
  const role = formData.get("role") as string

  const hashedPassword = await hashPassword(password)

  if (role === "user") {
    await query("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)", [
      name,
      email,
      hashedPassword,
      role,
    ])
  } else if (role === "marketing") {
    await query("INSERT INTO marketing (name, email, password, role) VALUES (?, ?, ?, ?)", [
      name,
      email,
      hashedPassword,
      role,
    ])
  }

  revalidatePath("/admin/dashboard") // Revalidate admin dashboard to show new members
  redirect("/admin/dashboard")
}

export async function insertCompanyData(prevState: any, formData: FormData) {
  const user = await requireAuth(["user"])

  const companyName = formData.get("company_name") as string
  const email = formData.get("email") as string
  const phoneNo = formData.get("phone_no") as string
  const website = formData.get("website") as string
  const location = formData.get("location") as string

  if (!user || !user.id) {
    return { success: false, message: "User not authenticated or ID missing." }
  }

  try {
    const result = await query(
      "INSERT INTO company_data (company_name, email, phone_no, website, location, created_by) VALUES (?, ?, ?, ?, ?, ?)",
      [companyName, email, phoneNo, website, location, user.id],
    )

    if (result && result.length > 0) {
      revalidatePath("/user/dashboard") // Revalidate user dashboard to show new data
      return { success: true, message: "Company data added successfully!" }
    } else {
      return { success: false, message: "Failed to add company data." }
    }
  } catch (error: any) {
    console.error("Error inserting company data:", error)
    return { success: false, message: `Error: ${error.message || "Unknown database error"}` }
  }
}

export async function deleteCompanyData(formData: FormData) {
  await requireAuth(["marketing"])

  const id = Number.parseInt(formData.get("id") as string)
  await query("DELETE FROM company_data WHERE id = ?", [id])

  revalidatePath("/marketing/dashboard") // Revalidate marketing dashboard to reflect deletion
  redirect("/marketing/dashboard")
}

export async function logout() {
  await clearSession()
  redirect("/")
}
