'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Plus, Search, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import { UPDATE_TYPE_LABELS } from '@/lib/constants'

interface Update {
  id: string
  title: string
  content: string
  type: string
  isPublic: boolean
  createdAt: string
  author: {
    id: string
    name: string
    email: string
  }
  client?: {
    id: string
    name: string
    company?: string
  }
}

export default function UpdatesPage() {
  const [updates, setUpdates] = useState<Update[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showNewForm, setShowNewForm] = useState(false)
  const [newUpdate, setNewUpdate] = useState({
    title: '',
    content: '',
    type: 'GENERAL',
    isPublic: true
  })
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  useEffect(() => {
    if (user) {
      fetchUpdates()
    }
  }, [user])

  const fetchUpdates = async () => {
    try {
      const response = await fetch(`/api/updates?organizationId=${user.organizationId}`)
      if (response.ok) {
        const data = await response.json()
        setUpdates(data)
      }
    } catch (error) {
      console.error('Failed to fetch updates:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const response = await fetch('/api/updates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newUpdate,
          organizationId: user.organizationId,
          authorId: user.id
        })
      })

      if (response.ok) {
        setNewUpdate({ title: '', content: '', type: 'GENERAL', isPublic: true })
        setShowNewForm(false)
        fetchUpdates()
      }
    } catch (error) {
      console.error('Failed to create update:', error)
    }
  }

  const filteredUpdates = updates.filter(update =>
    update.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    update.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    update.author.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'CLIENT_WIN':
        return 'bg-green-100 text-green-800'
      case 'CLIENT_UPDATE':
        return 'bg-blue-100 text-blue-800'
      case 'PRODUCT_LAUNCH':
        return 'bg-purple-100 text-purple-800'
      case 'MILESTONE':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Updates</h1>
            <p className="text-muted-foreground">Team updates and announcements</p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Post Update
          </Button>
        </div>
        <div className="text-center py-8">Loading updates...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Updates</h1>
          <p className="text-muted-foreground">Team updates and announcements</p>
        </div>
        <Button onClick={() => setShowNewForm(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Post Update
        </Button>
      </div>

      {/* New Update Form */}
      {showNewForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Update</CardTitle>
            <CardDescription>Share news with your team</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={newUpdate.title}
                    onChange={(e) => setNewUpdate(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Update title"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Type</Label>
                  <select
                    id="type"
                    value={newUpdate.type}
                    onChange={(e) => setNewUpdate(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="GENERAL">General</option>
                    <option value="CLIENT_WIN">Client Win</option>
                    <option value="CLIENT_UPDATE">Client Update</option>
                    <option value="PRODUCT_LAUNCH">Product Launch</option>
                    <option value="MILESTONE">Milestone</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  value={newUpdate.content}
                  onChange={(e) => setNewUpdate(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="What's the news?"
                  rows={4}
                  required
                />
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="isPublic"
                  checked={newUpdate.isPublic}
                  onChange={(e) => setNewUpdate(prev => ({ ...prev, isPublic: e.target.checked }))}
                  className="rounded"
                />
                <Label htmlFor="isPublic">Visible to all team members</Label>
              </div>
              <div className="flex space-x-2">
                <Button type="submit">Post Update</Button>
                <Button type="button" variant="outline" onClick={() => setShowNewForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Search */}
      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search updates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
        </div>
      </div>

      {/* Updates List */}
      <Card>
        <CardHeader>
          <CardTitle>All Updates</CardTitle>
          <CardDescription>
            Recent updates and announcements from your team.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredUpdates.length === 0 ? (
            <div className="text-center py-8">
              <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-2 text-sm font-semibold">No updates</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {searchTerm ? 'No updates match your search.' : 'Be the first to share an update with the team.'}
              </p>
              <div className="mt-6">
                <Button onClick={() => setShowNewForm(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Post First Update
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredUpdates.map((update) => (
                <div key={update.id} className="border rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                        {update.author.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium">{update.author.name}</p>
                        <p className="text-sm text-muted-foreground">{formatDate(update.createdAt)}</p>
                      </div>
                    </div>
                    <Badge className={getTypeColor(update.type)}>
                      {UPDATE_TYPE_LABELS[update.type as keyof typeof UPDATE_TYPE_LABELS]}
                    </Badge>
                  </div>
                  
                  <h3 className="text-lg font-semibold mb-2">{update.title}</h3>
                  <p className="text-muted-foreground mb-4">{update.content}</p>
                  
                  {update.client && (
                    <div className="text-sm text-muted-foreground">
                      Related to: <Link href={`/dashboard/clients/${update.client.id}`} className="text-blue-600 hover:underline">
                        {update.client.name}
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}