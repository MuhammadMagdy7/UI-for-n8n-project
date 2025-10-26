import { NextRequest, NextResponse } from 'next/server'
import { clearAndUpdateSheet } from '@/lib/googleSheets'
import { z } from 'zod'

const updateSheetSchema = z.object({
  groups: z.array(z.object({
    groupId: z.string(),
    name: z.string(),
    country: z.string(),
  })).min(1, 'At least one group is required'),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validation = updateSheetSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid data', details: validation.error.issues },
        { status: 400 }
      )
    }

    const { groups } = validation.data

    await clearAndUpdateSheet(groups)

    return NextResponse.json({ 
      success: true, 
      message: `Updated sheet with ${groups.length} groups` 
    })
  } catch (error) {
    console.error('Error updating sheet:', error)
    return NextResponse.json(
      { 
        error: error instanceof Error ? error.message : 'Failed to update sheet' 
      },
      { status: 500 }
    )
  }
}
