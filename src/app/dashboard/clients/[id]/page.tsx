'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Edit, Mail, Phone, Building } from 'lucide-react'
import Link from 'next/link'
import { formatCurrency, formatDate } from '@/lib/utils'
import { CLIENT_STATUS_LABELS } from '@/lib/constants'

interface Client {
  id: string
  name: string
  email?: string
  phone?: string
  company?: string
  status: string
  value?: number
  notes?: string
  createdAt: string
  updatedAt: string
  creator?: {
    id: string
    name: string
    email: string
  }
  updates?: Array<{
    id: string
    title: string
    content: string
    createdAt: string
    author: {
      name: string
    }
  }>
}

export default function ClientDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [client, setClient] = useState<Client | null>(null)
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  useEffect(() => {
    if (user && params.id) {
      fetchClient()
    }
  }, [user, params.id])

  const fetchClient = async () => {
    try {
      const response = await fetch(`/api/clients/${params.id}?organizationId=${user.organizationId}`)
      if (response.ok) {
        const data = await response.json()
        setClient(data)
      } else {
        router.push('/dashboard/clients')
      }
    } catch (error) {
      console.error('Failed to fetch client:', error)
      router.push('/dashboard/clients')
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'LEAD':
        return 'bg-blue-100 text-blue-800'
      case 'ACTIVE':
        return 'bg-green-100 text-green-800'
      case 'CHURNED':
        return 'bg-red-100 text-red-800'
      case 'PROSPECT':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="text-lg">Loading client details...</div>
        </div>
      </div>
    )
  }

  if (!client) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="icon" asChild>
            <Link href="/dashboard/clients">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div className="text-lg">Client not found</div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="icon" asChild>
            <Link href="/dashboard/clients">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{client.name}</h1>
            <p className="text-muted-foreground">Client details and activity</p>
          </div>
        </div>
        <Button>
          <Edit className="mr-2 h-4 w-4" />
          Edit Client
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Client Information */}
        <Card>
          <CardHeader>
            <CardTitle>Client Information</CardTitle>
            <CardDescription>Basic information about this client</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Status</label>
                <div className="mt-1">
                  <Badge className={getStatusColor(client.status)}>
                    {CLIENT_STATUS_LABELS[client.status as keyof typeof CLIENT_STATUS_LABELS]}
                  </Badge>
                </div>
              </div>
              {client.value && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Deal Value</label>
                  <p className="mt-1 font-medium">{formatCurrency(client.value)}</p>
                </div>
              )}
            </div>
            
            {client.company && (
              <div>
                <label className="text-sm font-medium text-muted-foreground">Company</label>
                <div className="mt-1 flex items-center space-x-2">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <p>{client.company}</p>
                </div>
              </div>
            )}
            
            {client.email && (
              <div>
                <label className="text-sm font-medium text-muted-foreground">Email</label>
                <div className="mt-1 flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <a href={`mailto:${client.email}`} className="text-blue-600 hover:underline">
                    {client.email}
                  </a>
                </div>
              </div>
            )}
            
            {client.phone && (
              <div>
                <label className="text-sm font-medium text-muted-foreground">Phone</label>
                <div className="mt-1 flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <a href={`tel:${client.phone}`} className="text-blue-600 hover:underline">
                    {client.phone}
                  </a>
                </div>
              </div>
            )}
            
            {client.notes && (
              <div>
                <label className="text-sm font-medium text-muted-foreground">Notes</label>
                <p className="mt-1 text-sm">{client.notes}</p>
              </div>
            )}
            
            <div className="pt-4 border-t">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="text-muted-foreground">Created</label>
                  <p>{formatDate(client.createdAt)}</p>
                </div>
                <div>
                  <label className="text-muted-foreground">Last Updated</label>
                  <p>{formatDate(client.updatedAt)}</p>
                </div>
              </div>
              {client.creator && (
                <div className="mt-2">
                  <label className="text-muted-foreground">Created by</label>
                  <p>{client.creator.name}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Updates */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Updates</CardTitle>
            <CardDescription>Latest activity related to this client</CardDescription>
          </CardHeader>
          <CardContent>
            {client.updates && client.updates.length > 0 ? (
              <div className="space-y-4">
                {client.updates.map((update) => (
                  <div key={update.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{update.title}</h4>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(update.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{update.content}</p>
                    <p className="text-xs text-muted-foreground">
                      By {update.author.name}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No updates yet</p>
                <Button variant="outline" className="mt-4" size="sm">
                  Add First Update
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}