'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, BarChart3, MessageSquare, Package } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to CRM
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Manage your clients, products, and team in one place
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/login">Sign In</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card>
            <CardHeader>
              <Users className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>Client Management</CardTitle>
              <CardDescription>
                Keep track of all your clients and their status
              </CardDescription>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader>
              <Package className="h-8 w-8 text-green-600 mb-2" />
              <CardTitle>Product Catalog</CardTitle>
              <CardDescription>
                Manage your products and services
              </CardDescription>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader>
              <MessageSquare className="h-8 w-8 text-purple-600 mb-2" />
              <CardTitle>Team Updates</CardTitle>
              <CardDescription>
                Share updates and announcements
              </CardDescription>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader>
              <BarChart3 className="h-8 w-8 text-orange-600 mb-2" />
              <CardTitle>Analytics</CardTitle>
              <CardDescription>
                Track your business metrics
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="text-center">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Demo Accounts</CardTitle>
              <CardDescription>
                Try the CRM with these demo accounts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4 text-left">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold text-blue-600">Director</h4>
                  <p className="text-sm text-gray-600 mb-2">director@demo.com</p>
                  <p className="text-sm font-mono bg-gray-100 p-2 rounded">director123</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold text-green-600">Admin</h4>
                  <p className="text-sm text-gray-600 mb-2">admin@demo.com</p>
                  <p className="text-sm font-mono bg-gray-100 p-2 rounded">admin123</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold text-purple-600">Member</h4>
                  <p className="text-sm text-gray-600 mb-2">member@demo.com</p>
                  <p className="text-sm font-mono bg-gray-100 p-2 rounded">member123</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}