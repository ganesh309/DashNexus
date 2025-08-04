"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { insertCompanyData, logout } from "@/app/actions"
import { LogOut, Plus, Building } from "lucide-react"
import { useActionState } from "react" // Import useActionState

interface UserDashboardProps {
  user: any
  companyData: any[]
}

export function UserDashboard({ user, companyData }: UserDashboardProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [state, formAction] = useActionState(insertCompanyData, { success: false, message: "" }) // Initialize useActionState

  const handleSubmit = async (formData: FormData) => {
    const result = await formAction(formData) // Call the action
    if (result.success) {
      setIsDialogOpen(false) // Close dialog on success
    }
    // You can add a toast notification here based on state.message
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">User Dashboard</h1>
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
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="h-5 w-5" />
                    Company Data
                  </CardTitle>
                  <CardDescription>Manage your company data entries</CardDescription>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Insert Data
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Company Data</DialogTitle>
                      <DialogDescription>Enter company information to add to the database</DialogDescription>
                    </DialogHeader>
                    <form action={handleSubmit} className="space-y-4">
                      {" "}
                      {/* Use handleSubmit */}
                      <div className="space-y-2">
                        <Label htmlFor="company_name">Company Name</Label>
                        <Input id="company_name" name="company_name" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" name="email" type="email" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone_no">Phone Number</Label>
                        <Input id="phone_no" name="phone_no" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="website">Website</Label>
                        <Input id="website" name="website" type="url" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input id="location" name="location" required />
                      </div>
                      {state.message && ( // Display feedback message
                        <p className={`text-sm ${state.success ? "text-green-600" : "text-red-600"}`}>
                          {state.message}
                        </p>
                      )}
                      <Button type="submit" className="w-full">
                        Add Company
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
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
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {companyData.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No company data found. Click "Insert Data" to add your first entry.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
