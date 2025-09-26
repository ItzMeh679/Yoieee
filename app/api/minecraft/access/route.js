import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs'
import { getUserByClerkId, upsertMinecraftAccess } from '../../../../lib/supabase'
import { hasMinecraftAccess } from '../../../../lib/minecraft'

export async function GET() {
  try {
    const { userId } = auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: user, error } = await getUserByClerkId(userId)

    if (error || !user) {
      return NextResponse.json({ 
        hasAccess: false, 
        message: 'User not found' 
      })
    }

    const membership = user.memberships?.[0]
    if (!membership) {
      return NextResponse.json({ 
        hasAccess: false, 
        message: 'No active membership found' 
      })
    }

    const access = hasMinecraftAccess(membership.tier)
    
    if (access) {
      // Update minecraft access record
      const currentAccess = user.minecraft_access?.[0]
      await upsertMinecraftAccess(user.id, {
        last_access: new Date().toISOString(),
        access_count: (currentAccess?.access_count || 0) + 1
      })
    }

    return NextResponse.json({
      hasAccess: access,
      tier: membership.tier,
      serverInfo: access ? {
        ip: process.env.MINECRAFT_SERVER_IP,
        version: '1.20+',
        type: 'Survival + Events'
      } : null
    })
  } catch (error) {
    console.error('Minecraft access error:', error)
    return NextResponse.json({ error: 'Failed to check access' }, { status: 500 })
  }
}