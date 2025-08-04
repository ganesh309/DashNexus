import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">RigMarketing Management System</h1>
          <p className="text-xl text-gray-600">Role-based access for marketing data management</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-center text-blue-600">Admin Panel</CardTitle>
              <CardDescription className="text-center">Manage users, view data, and control access</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button asChild className="w-full">
                <Link href="/admin/login">Admin Login</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-center text-green-600">User Panel</CardTitle>
              <CardDescription className="text-center">Insert and manage company data</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button asChild className="w-full bg-transparent" variant="outline">
                <Link href="/user/login">User Login</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-center text-purple-600">Marketing Panel</CardTitle>
              <CardDescription className="text-center">View and manage marketing data</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button asChild className="w-full" variant="secondary">
                <Link href="/marketing/login">Marketing Login</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Card className="inline-block">
            <CardContent className="p-4">
              <p className="text-sm text-gray-600 mb-2">Need to set up your database?</p>
              <Button asChild variant="outline" size="sm">
                <Link href="/setup">Database Setup</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
