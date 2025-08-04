import { createClient } from "@supabase/supabase-js"

// Ensure these environment variables are correctly set in your Vercel Project Settings
// NEXT_PUBLIC_SUPABASE_URL is accessible on both client and server
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
// SUPABASE_SERVICE_ROLE_KEY is only accessible on the server (for security)
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Create a single supabase client for interacting with your database
const supabase = createClient(supabaseUrl, supabaseKey)

export async function query(sql: string, params: any[] = []) {
  try {
    // Handle different SQL operations
    if (sql.includes("SELECT * FROM admin WHERE username")) {
      const { data, error } = await supabase.from("admin").select("*").eq("username", params[0])

      if (error) {
        console.error("Database error:", error)
        // If table doesn't exist, return empty array
        if (error.code === "42P01") {
          console.warn("Admin table does not exist. Please run the database setup scripts.")
          return []
        }
        throw error
      }
      return data || []
    }

    if (sql.includes("SELECT * FROM users WHERE email")) {
      const { data, error } = await supabase.from("users").select("*").eq("email", params[0])

      if (error) {
        console.error("Database error:", error)
        if (error.code === "42P01") {
          console.warn("Users table does not exist. Please run the database setup scripts.")
          return []
        }
        throw error
      }
      return data || []
    }

    if (sql.includes("SELECT * FROM marketing WHERE email")) {
      const { data, error } = await supabase.from("marketing").select("*").eq("email", params[0])

      if (error) {
        console.error("Database error:", error)
        if (error.code === "42P01") {
          console.warn("Marketing table does not exist. Please run the database setup scripts.")
          return []
        }
        throw error
      }
      return data || []
    }

    if (sql.includes("SELECT * FROM company_data WHERE created_by")) {
      const { data, error } = await supabase.from("company_data").select("*").eq("created_by", params[0])

      if (error) {
        console.error("Database error:", error)
        if (error.code === "42P01") {
          console.warn("Company_data table does not exist. Please run the database setup scripts.")
          return []
        }
        throw error
      }
      return data || []
    }

    if (sql.includes("SELECT * FROM company_data") && !sql.includes("WHERE")) {
      const { data, error } = await supabase.from("company_data").select("*").order("created_at", { ascending: false })

      if (error) {
        console.error("Database error:", error)
        if (error.code === "42P01") {
          console.warn("Company_data table does not exist. Please run the database setup scripts.")
          return []
        }
        throw error
      }
      return data || []
    }

    if (sql.includes("SELECT * FROM users") && !sql.includes("WHERE")) {
      const { data, error } = await supabase.from("users").select("*").order("created_at", { ascending: false })

      if (error) {
        console.error("Database error:", error)
        if (error.code === "42P01") {
          console.warn("Users table does not exist. Please run the database setup scripts.")
          return []
        }
        throw error
      }
      return data || []
    }

    if (sql.includes("SELECT * FROM marketing") && !sql.includes("WHERE")) {
      const { data, error } = await supabase.from("marketing").select("*").order("created_at", { ascending: false })

      if (error) {
        console.error("Database error:", error)
        if (error.code === "42P01") {
          console.warn("Marketing table does not exist. Please run the database setup scripts.")
          return []
        }
        throw error
      }
      return data || []
    }

    if (sql.includes("INSERT INTO users")) {
      const { data, error } = await supabase
        .from("users")
        .insert({
          name: params[0],
          email: params[1],
          password: params[2],
          role: params[3],
        })
        .select()

      if (error) {
        console.error("Database error:", error)
        throw error
      }
      return data || []
    }

    if (sql.includes("INSERT INTO marketing")) {
      const { data, error } = await supabase
        .from("marketing")
        .insert({
          name: params[0],
          email: params[1],
          password: params[2],
          role: params[3],
        })
        .select()

      if (error) {
        console.error("Database error:", error)
        throw error
      }
      return data || []
    }

    if (sql.includes("INSERT INTO company_data")) {
      const { data, error } = await supabase
        .from("company_data")
        .insert({
          company_name: params[0],
          email: params[1],
          phone_no: params[2],
          website: params[3],
          location: params[4],
          created_by: params[5],
        })
        .select()

      if (error) {
        console.error("Database error:", error)
        throw error
      }
      return data || []
    }

    if (sql.includes("UPDATE users SET password")) {
      const { data, error } = await supabase
        .from("users")
        .update({
          password: params[0],
          password_changed: true,
        })
        .eq("id", params[1])
        .select()

      if (error) {
        console.error("Database error:", error)
        throw error
      }
      return data || []
    }

    if (sql.includes("UPDATE marketing SET password")) {
      const { data, error } = await supabase
        .from("marketing")
        .update({
          password: params[0],
          password_changed: true,
        })
        .eq("id", params[1])
        .select()

      if (error) {
        console.error("Database error:", error)
        throw error
      }
      return data || []
    }

    if (sql.includes("DELETE FROM company_data WHERE id")) {
      const { error } = await supabase.from("company_data").delete().eq("id", params[0])

      if (error) {
        console.error("Database error:", error)
        throw error
      }
      return []
    }

    return []
  } catch (error) {
    console.error("Database query error:", error)
    throw error
  }
}

// Helper function to check if tables exist
export async function checkTablesExist() {
  try {
    const { data: adminData, error: adminError } = await supabase.from("admin").select("count", { count: "exact" })
    const { data: usersData, error: usersError } = await supabase.from("users").select("count", { count: "exact" })
    const { data: marketingData, error: marketingError } = await supabase
      .from("marketing")
      .select("count", { count: "exact" })
    const { data: companyData, error: companyError } = await supabase
      .from("company_data")
      .select("count", { count: "exact" })

    return {
      admin: !adminError,
      users: !usersError,
      marketing: !marketingError,
      company_data: !companyError,
    }
  } catch (error) {
    console.error("Error checking tables:", error)
    return {
      admin: false,
      users: false,
      marketing: false,
      company_data: false,
    }
  }
}

// Helper function to get Supabase client (for direct usage if needed)
export function getSupabaseClient() {
  return supabase
}
