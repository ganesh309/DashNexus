import { checkTablesExist } from "@/lib/db"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, XCircle, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function SetupPage() {
  const tablesStatus = await checkTablesExist()
  const allTablesExist = Object.values(tablesStatus).every(Boolean)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">RigMarketing Database Setup</h1>
          <p className="text-gray-600">Check your database configuration and table status</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {allTablesExist ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600" />
              )}
              Database Status
            </CardTitle>
            <CardDescription>
              {allTablesExist ? "All tables are properly configured" : "Some tables are missing"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(tablesStatus).map(([tableName, exists]) => (
                <div key={tableName} className="flex items-center gap-2 p-3 border rounded-lg">
                  {exists ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-600" />
                  )}
                  <span className="font-medium">{tableName}</span>
                  <span className="text-sm text-gray-500 ml-auto">{exists ? "Ready" : "Missing"}</span>
                </div>
              ))}
            </div>

            {!allTablesExist && (
              <Alert className="border-orange-200 bg-orange-50">
                <AlertTriangle className="h-4 w-4 text-orange-600" />
                <AlertDescription className="text-orange-800">
                  <strong>Setup Required:</strong>
                  <ol className="list-decimal list-inside mt-2 space-y-1">
                    <li>Go to your Supabase dashboard</li>
                    <li>Navigate to SQL Editor</li>
                    <li>
                      Run <code className="bg-orange-100 px-1 rounded">scripts/01-create-tables.sql</code>
                    </li>
                    <li>
                      Run <code className="bg-orange-100 px-1 rounded">scripts/02-seed-data.sql</code>
                    </li>
                    <li>Refresh this page to verify</li>
                  </ol>
                </AlertDescription>
              </Alert>
            )}

            <div className="flex gap-4 pt-4">
              <Button asChild variant={allTablesExist ? "default" : "secondary"}>
                <Link href="/">Go to Home</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/admin/login">Admin Login</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Environment Variables</CardTitle>
            <CardDescription>Check your Supabase configuration</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                {process.env.NEXT_PUBLIC_SUPABASE_URL ? (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                ) : (
                  <XCircle className="h-4 w-4 text-red-600" />
                )}
                <span>NEXT_PUBLIC_SUPABASE_URL</span>
                <span className="text-sm text-gray-500 ml-auto">
                  {process.env.NEXT_PUBLIC_SUPABASE_URL ? "Set" : "Missing"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {process.env.SUPABASE_SERVICE_ROLE_KEY ? (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                ) : (
                  <XCircle className="h-4 w-4 text-red-600" />
                )}
                <span>SUPABASE_SERVICE_ROLE_KEY</span>
                <span className="text-sm text-gray-500 ml-auto">
                  {process.env.SUPABASE_SERVICE_ROLE_KEY ? "Set" : "Missing"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
