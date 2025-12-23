'use client'

import { useEffect, useState } from 'react'
import { Sidebar, MobileSidebar } from '@/components/layout/Sidebar'
import { Topbar } from '@/components/layout/Topbar'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [user, setUser] = useState<any>(null)
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    // Prevent multiple auth checks
    let checked = false
    
    const checkAuth = () => {
      if (checked) return
      checked = true
      
      try {
        const userData = localStorage.getItem('user')
        if (!userData) {
          console.log('No user data, redirecting to login')
          window.location.replace('/login')
          return
        }
        
        const parsedUser = JSON.parse(userData)
        if (!parsedUser.id || !parsedUser.organizationId) {
          console.log('Invalid user data, redirecting to login')
          localStorage.removeItem('user')
          window.location.replace('/login')
          return
        }
        
        setUser(parsedUser)
      } catch (error) {
        console.error('Auth check error:', error)
        localStorage.removeItem('user')
        window.location.replace('/login')
      } finally {
        setIsChecking(false)
      }
    }

    checkAuth()
  }, [])

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Authentication required</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
        <div className="hidden border-r bg-muted/40 md:block">
          <div className="flex h-full max-h-screen flex-col gap-2">
            <Sidebar />
          </div>
        </div>
        <div className="flex flex-col">
          <Topbar user={user} />
          <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <div className="flex items-center gap-2 md:hidden mb-4">
              <MobileSidebar />
            </div>
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}