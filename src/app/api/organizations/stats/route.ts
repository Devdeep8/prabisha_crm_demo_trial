import { NextRequest, NextResponse } from 'next/server'
import { organizationService } from '@/services/organization.service'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const organizationId = searchParams.get('organizationId')

    if (!organizationId) {
      return NextResponse.json(
        { error: 'Organization ID is required' },
        { status: 400 }
      )
    }

    const stats = await organizationService.getOrganizationStats(organizationId)
    return NextResponse.json(stats)
  } catch (error) {
    console.error('Get organization stats error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}