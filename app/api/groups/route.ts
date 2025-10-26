import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createGroupSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  groupId: z.string().min(1, 'Group ID is required'),
  country: z.string().min(2, 'Country is required').max(3, 'Country code must be 2-3 characters'),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const country = searchParams.get('country')

    let groups;
    if (country) {
      groups = await prisma.group.findMany({
        where: { country: country.toUpperCase() },
        orderBy: { createdAt: 'desc' },
      })
    } else {
      groups = await prisma.group.findMany({
        orderBy: { createdAt: 'desc' },
      })
    }
    
    return NextResponse.json(groups)
  } catch (error) {
    console.error('Error fetching groups:', error)
    return NextResponse.json(
      { error: 'Failed to fetch groups' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validation = createGroupSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid data', details: validation.error.issues },
        { status: 400 }
      )
    }

    const { name, groupId, country } = validation.data

    // Check if groupId already exists
    const existingGroup = await prisma.group.findUnique({
      where: { groupId },
    })

    if (existingGroup) {
      return NextResponse.json(
        { error: 'Group ID already exists' },
        { status: 409 }
      )
    }

    const group = await prisma.group.create({
      data: { name, groupId, country: country.toUpperCase() },
    })

    return NextResponse.json(group, { status: 201 })
  } catch (error) {
    console.error('Error creating group:', error)
    return NextResponse.json(
      { error: 'Failed to create group' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'Group ID is required' },
        { status: 400 }
      )
    }

    await prisma.group.delete({
      where: { id: parseInt(id) },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting group:', error)
    return NextResponse.json(
      { error: 'Failed to delete group' },
      { status: 500 }
    )
  }
}
