"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { deleteCompanyData, logout } from "@/app/actions"
import { LogOut, Trash2, Database } from "lucide-react"
import { useActionState } from "react" // Import useActionState

interface MarketingDashboardProps {
  user: any
  companyData: any[]
}

export function MarketingDashboard({ user, companyData }: MarketingDashboardProps) {
  const [state, formAction] = useActionState(deleteCompanyData, { success: false, message: "" }) // Initialize useActionState

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Marketing Dashboard</h1>
              <p className="text-gray-600">Welcome, {user.name}</p>
            </div>
            <form action={logout}>
              <Button variant="outline" size="sm">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Company Data Management
            </CardTitle>
            <CardDescription>View and manage all company data entries</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Website</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {companyData.map((company) => (
                  <TableRow key={company.id}>
                    <TableCell className="font-medium">{company.company_name}</TableCell>
                    <TableCell>{company.email}</TableCell>
                    <TableCell>{company.phone_no}</TableCell>
                    <TableCell>{company.website}</TableCell>
                    <TableCell>{company.location}</TableCell>
                    <TableCell>
                      <form action={formAction} className="inline">
                        {" "}
                        {/* Use formAction */}
                        <input type="hidden" name="id" value={company.id} />
                        <Button variant="destructive" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </form>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {companyData.length === 0 && (
              <div className="text-center py-8 text-gray-500">No company data available.</div>
            )}
            {state.message && ( // Display feedback message for delete action
              <p className={`text-sm mt-4 ${state.success ? "text-green-600" : "text-red-600"}`}>{state.message}</p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
