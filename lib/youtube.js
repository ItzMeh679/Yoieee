import { google } from 'googleapis'

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/youtube`
)

export async function getYouTubeAuthUrl() {
  const scopes = [
    'https://www.googleapis.com/auth/youtube.readonly',
    'https://www.googleapis.com/auth/youtube.channel-memberships.creator'
  ]
  
  const url = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: scopes,
    include_granted_scopes: true,
  })
  
  return url
}

export async function exchangeCodeForTokens(code) {
  const { tokens } = await oauth2Client.getToken(code)
  return tokens
}

export async function verifyMembership(accessToken, channelId) {
  try {
    oauth2Client.setCredentials({ access_token: accessToken })
    const youtube = google.youtube({ version: 'v3', auth: oauth2Client })
    
    // Get the user's subscriptions to check if they're subscribed to your channel
    const subscriptionsResponse = await youtube.subscriptions.list({
      part: 'snippet,subscriberSnippet',
      mine: true,
      forChannelId: channelId
    })
    
    if (!subscriptionsResponse.data.items || subscriptionsResponse.data.items.length === 0) {
      return null // Not subscribed
    }
    
    // Check if they have channel membership
    // Note: This requires special API access and may not work for all channels
    try {
      const membershipsResponse = await youtube.members.list({
        part: 'snippet',
        hasAccessToLevel: 'any',
        maxResults: 1
      })
      
      // If we can call the members API, they likely have membership access
      // You'll need to implement tier detection based on your channel's membership levels
      return detectMembershipTier(membershipsResponse.data)
      
    } catch (membershipError) {
      console.log('Membership API not accessible:', membershipError.message)
      
      // Fallback: Check if they're a subscriber with special status
      const subscription = subscriptionsResponse.data.items[0]
      if (subscription.subscriberSnippet && subscription.subscriberSnippet.totalSubscriptionCount) {
        // This is a basic fallback - you may need to implement other verification methods
        return 'YOIEEE_FAN' // Default tier for subscribers
      }
    }
    
    return null
    
  } catch (error) {
    console.error('Membership verification error:', error)
    throw error
  }
}

function detectMembershipTier(membershipData) {
  // This function needs to be customized based on your YouTube channel's membership tiers
  // Since YouTube API access to membership data is limited, you might need alternative approaches
  
  if (!membershipData || !membershipData.items) {
    return 'YOIEEE_FAN' // Default tier
  }
  
  // Example tier detection logic - customize based on your actual membership levels
  const memberInfo = membershipData.items[0]
  
  // You'll need to map YouTube's membership levels to your app's tiers
  // This is a simplified example
  if (memberInfo.snippet && memberInfo.snippet.membershipsDuration) {
    const duration = memberInfo.snippet.membershipsDuration
    if (duration >= 12) return 'YOIEEE_SUPREME'
    if (duration >= 6) return 'YOIEEE_ELITE'
    if (duration >= 1) return 'YOIEEE_INSIDER'
  }
  
  return 'YOIEEE_FAN'
}

// Alternative verification method using comment analysis
export async function verifyMembershipByComments(accessToken, channelId) {
  try {
    oauth2Client.setCredentials({ access_token: accessToken })
    const youtube = google.youtube({ version: 'v3', auth: oauth2Client })
    
    // Get recent videos from your channel
    const searchResponse = await youtube.search.list({
      part: 'id',
      channelId: channelId,
      type: 'video',
      order: 'date',
      maxResults: 5
    })
    
    if (!searchResponse.data.items || searchResponse.data.items.length === 0) {
      return null
    }
    
    // Check comments on recent videos for member badges
    for (const video of searchResponse.data.items) {
      const commentsResponse = await youtube.commentThreads.list({
        part: 'snippet',
        videoId: video.id.videoId,
        maxResults: 100,
        searchTerms: accessToken // This won't work directly - you'd need the user's channel ID
      })
      
      // Look for member badges in comments - this is complex and may not be reliable
      // You might need to use a different approach
    }
    
    return null
    
  } catch (error) {
    console.error('Comment verification error:', error)
    return null
  }
}