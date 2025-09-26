import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs'
import { supabase, isSupabaseConfigured } from '../../../lib/supabase'

export async function GET() {
  try {
    const { userId } = auth()
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    if (!isSupabaseConfigured()) {
      return NextResponse.json({
        membership: null,
        hasAccess: false,
        message: 'Database not configured - using demo mode'
      })
    }
    
    // Get user from database
    const { data: user, error: userError } = await supabase
      .from('users')
      .select(`
        id,
        clerk_id,
        memberships (
          tier,
          status,
          start_date,
          end_date,
          price,
          currency
        )
      `)
      .eq('clerk_id', userId)
      .single()
    
    if (userError && userError.code === 'PGRST116') {
      // User doesn't exist, create them
      const { data: newUser, error: createError } = await supabase
        .from('users')
        .insert([{
          clerk_id: userId,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
        .select()
        .single()
      
      if (createError) {
        console.error('Error creating user:', createError)
        return NextResponse.json({ error: 'Failed to create user' }, { status: 500 })
      }
      
      return NextResponse.json({
        membership: null,
        hasAccess: false,
        message: 'Please verify your YouTube membership to access Minecraft server'
      })
    }
    
    if (userError) {
      console.error('Error fetching user:', userError)
      return NextResponse.json({ error: 'Database error' }, { status: 500 })
    }
    
    // Check if user has any active memberships
    const activeMembership = user.memberships?.find(m => m.status === 'active')
    
    if (!activeMembership) {
      return NextResponse.json({
        membership: null,
        hasAccess: false,
        message: 'No active membership found. Please verify your YouTube membership.'
      })
    }
    
    // Check if membership grants Minecraft access
    const minecraftTiers = ['YOIEEE_INSIDER', 'YOIEEE_ELITE', 'YOIEEE_SUPREME']
    const hasMinecraftAccess = minecraftTiers.includes(activeMembership.tier)
    
    return NextResponse.json({
      membership: activeMembership,
      hasAccess: hasMinecraftAccess,
      message: hasMinecraftAccess 
        ? 'Active membership with Minecraft access' 
        : 'Upgrade to Insider tier or higher for Minecraft access'
    })
    
  } catch (error) {
    console.error('Memberships API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const { userId } = auth()
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const { action } = await request.json()
    
    if (action === 'verify_youtube') {
      // Redirect to YouTube OAuth flow
      const { getYouTubeAuthUrl } = await import('../../../lib/youtube')
      const authUrl = await getYouTubeAuthUrl()
      
      return NextResponse.json({ 
        success: true, 
        authUrl,
        message: 'Redirect to YouTube for verification'
      })
    }
    
    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    
  } catch (error) {
    console.error('Memberships POST error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}