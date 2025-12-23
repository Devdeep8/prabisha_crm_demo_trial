'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Users, TrendingUp, Package, MessageSquare, Plus } from 'lucide-react'
import Link from 'next/link'
import { formatCurrency } from '@/lib/utils'

interface DashboardStats {
  users: number
  clients: number
  products: number
  recentUpdates: number
  totalValue: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    users: 0,
    clients: 0,
    products: 0,
    recentUpdates: 0,
    totalValue: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      const response = await fetch(`/api/organizations/stats?organizationId=${user.organizationId}`)
      
      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    {
      title: 'Total Clients',
      value: stats.clients,
      icon: Users,
      description: 'Active clients in your CRM',
      color: 'text-blue-600'
    },
    {
      title: 'Pipeline Value',
      value: formatCurrency(stats.totalValue),
      icon: TrendingUp,
      description: 'Total value of all deals',
      color: 'text-green-600'
    },
    {
      title: 'Products',
      value: stats.products,
      icon: Package,
      description: 'Products and services',
      color: 'text-purple-600'
    },
    {
      title: 'Recent Updates',
      value: stats.recentUpdates,
      icon: MessageSquare,
      description: 'Updates in last 30 days',
      color: 'text-orange-600'
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's an overview of your CRM.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks to get you started
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2 md:grid-cols-2">
              <Button asChild className="h-auto p-4 flex flex-col items-start">
                <Link href="/dashboard/clients">
                  <Plus className="h-4 w-4 mb-2" />
                  <div className="text-left">
                    <div className="font-medium">Add New Client</div>
                    <div className="text-sm text-muted-foreground">
                      Create a new client record
                    </div>
                  </div>
                </Link>
              </Button>
              
              <Button asChild variant="outline" className="h-auto p-4 flex flex-col items-start">
                <Link href="/dashboard/updates">
                  <MessageSquare className="h-4 w-4 mb-2" />
                  <div className="text-left">
                    <div className="font-medium">Post Update</div>
                    <div className="text-sm text-muted-foreground">
                      Share team updates
                    </div>
                  </div>
                </Link>
              </Button>
              
              <Button asChild variant="outline" className="h-auto p-4 flex flex-col items-start">
                <Link href="/dashboard/internal-products">
                  <Package className="h-4 w-4 mb-2" />
                  <div className="text-left">
                    <div className="font-medium">Add Product</div>
                    <div className="text-sm text-muted-foreground">
                      Create new product/service
                    </div>
                  </div>
                </Link>
              </Button>
              
              <Button asChild variant="outline" className="h-auto p-4 flex flex-col items-start">
                <Link href="/dashboard/users">
                  <Users className="h-4 w-4 mb-2" />
                  <div className="text-left">
                    <div className="font-medium">Invite Team</div>
                    <div className="text-sm text-muted-foreground">
                      Add team members
                    </div>
                  </div>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Getting Started</CardTitle>
            <CardDescription>
              New to the CRM? Here's how to make the most of it.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Badge variant="outline">1</Badge>
                <div className="flex-1">
                  <p className="text-sm font-medium">Add your first clients</p>
                  <p className="text-xs text-muted-foreground">
                    Start building your client database
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant="outline">2</Badge>
                <div className="flex-1">
                  <p className="text-sm font-medium">Set up products</p>
                  <p className="text-xs text-muted-foreground">
                    Define your services and pricing
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant="outline">3</Badge>
                <div className="flex-1">
                  <p className="text-sm font-medium">Invite your team</p>
                  <p className="text-xs text-muted-foreground">
                    Collaborate with your colleagues
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant="outline">4</Badge>
                <div className="flex-1">
                  <p className="text-sm font-medium">Post updates</p>
                  <p className="text-xs text-muted-foreground">
                    Keep everyone in the loop
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}