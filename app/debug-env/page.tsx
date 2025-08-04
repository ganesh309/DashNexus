import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Terminal } from "lucide-react"

export default function DebugEnvPage() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Environment Variable Debugger</CardTitle>
            <CardDescription>
              This page displays the Supabase environment variables as seen by the application.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <Terminal className="h-4 w-4" />
              <AlertTitle>NEXT_PUBLIC_SUPABASE_URL</AlertTitle>
              <AlertDescription className="break-all">
                {supabaseUrl ? (
                  <span className="text-green-600 font-mono">{supabaseUrl}</span>
                ) : (
                  <span className="text-red-600 font-mono">NOT SET</span>
                )}
              </AlertDescription>
            </Alert>

            <Alert>
              <Terminal className="h-4 w-4" />
              <AlertTitle>SUPABASE_SERVICE_ROLE_KEY</AlertTitle>
              <AlertDescription className="break-all">
                {supabaseServiceRoleKey ? (
                  <span className="text-green-600 font-mono">
                    {supabaseServiceRoleKey.substring(0, 10)}... (Key is present)
                  </span>
                ) : (
                  <span className="text-red-600 font-mono">NOT SET</span>
                )}
              </AlertDescription>
            </Alert>

            <p className="text-sm text-gray-600">
              If these values are "NOT SET" or incorrect, you need to configure them in your Vercel Project Settings.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
