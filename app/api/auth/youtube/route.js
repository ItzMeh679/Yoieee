// app/api/auth/youtube/route.js
import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs'
import { getYouTubeAuthUrl, exchangeCodeForTokens, verifyMembership } from '../../../../lib/youtube'
import { supabase } from '../../../../lib/supabase'

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const code = searchParams.get('code')
    
    if (!code) {
      // Redirect to YouTube OAuth
      const authUrl = await getYouTubeAuthUrl()
      return NextResponse.redirect(authUrl)
    }
    
    const { userId } = auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    // Exchange code for tokens
    const tokens = await exchangeCodeForTokens(code)
    
    // Verify membership
    const membershipTier = await verifyMembership(
      tokens.access_token, 
      process.env.YOUTUBE_CHANNEL_ID
    )
    
    if (membershipTier) {
      // First, get the user's ID from Supabase
      const { data: user, error: userError } = await supabase
        .from('users')
        .select('id')
        .eq('clerk_id', userId)
        .single()
      
      if (userError) {
        console.error('Error finding user:', userError)
        return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/memberships?error=user_not_found`)
      }
      
      // Update user with YouTube token
      await supabase
        .from('users')
        .update({
          youtube_token: tokens.access_token,
          updated_at: new Date().toISOString()
        })
        .eq('clerk_id', userId)
      
      // Create or update membership
      const { error: membershipError } = await supabase
        .from('memberships')
        .upsert({
          user_id: user.id,
          tier: membershipTier,
          status: 'active',
          price: getTierPrice(membershipTier),
          currency: 'INR',
          start_date: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
      
      if (membershipError) {
        console.error('Error updating membership:', membershipError)
      }
      
      return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/memberships?verified=true`)
    } else {
      return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/memberships?error=no_membership`)
    }
    
  } catch (error) {
    console.error('YouTube auth error:', error)
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/memberships?error=auth_failed`)
  }
}

function getTierPrice(tier) {
  const prices = {
    'YOIEEE_FAN': 89,
    'YOIEEE_INSIDER': 199,
    'YOIEEE_ELITE': 599,
    'YOIEEE_SUPREME': 1999
  }
  return prices[tier] || 0
}