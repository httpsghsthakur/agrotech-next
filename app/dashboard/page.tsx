import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const supabase = createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    // If no user is logged in, send them to the login page
    redirect('/login')
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <div className="w-full max-w-2xl p-8 space-y-6 text-center">
        <h1 className="text-3xl font-bold">Welcome to the AgroTech Dashboard!</h1>
        <p className="text-lg text-gray-400">
          You are logged in as: <span className="font-medium text-green-400">{user.email}</span>
        </p>
        <p className="pt-4">
          This is where your real-time farm data will be displayed.
        </p>
      </div>
    </div>
  )
}