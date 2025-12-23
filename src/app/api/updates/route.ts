import { NextRequest, NextResponse } from 'next/server'
import { updateService } from '@/services/update.service'

// GET /api/updates - Get all updates for an organization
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

    const updates = await updateService.getUpdates(organizationId)
    return NextResponse.json(updates)
  } catch (error) {
    console.error('Get updates error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/updates - Create a new update
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { organizationId, authorId, ...updateData } = body

    if (!organizationId || !authorId) {
      return NextResponse.json(
        { error: 'Organization ID and author ID are required' },
        { status: 400 }
      )
    }

    const update = await updateService.createUpdate(updateData, organizationId, authorId)
    return NextResponse.json(update, { status: 201 })
  } catch (error) {
    console.error('Create update error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}