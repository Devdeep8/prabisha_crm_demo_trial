import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { userService } from '@/services/user.service'

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, organizationName } = await request.json()

    if (!name || !email || !password || !organizationName) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await userService.getUserByEmail(email)
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      )
    }

    // Create organization first
    const organization = await db.organization.create({
      data: {
        name: organizationName,
      }
    })

    // Create user with DIRECTOR role for new organization
    const user = await userService.createUser({
      name,
      email,
      password,
      role: 'DIRECTOR',
      organizationId: organization.id
    })

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        organizationId: user.organizationId
      }
    })
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}