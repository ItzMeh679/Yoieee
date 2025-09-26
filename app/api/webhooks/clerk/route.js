import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { Webhook } from 'svix'
import { createUser, updateUser, deleteUser } from '../../../../lib/supabase'

export async function POST(request) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET
  
  if (!WEBHOOK_SECRET) {
    throw new Error('Please add CLERK_WEBHOOK_SECRET to .env.local')
  }

  const headerPayload = headers()
  const svix_id = headerPayload.get('svix-id')
  const svix_timestamp = headerPayload.get('svix-timestamp')
  const svix_signature = headerPayload.get('svix-signature')

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error occurred -- no svix headers', { status: 400 })
  }

  const payload = await request.json()
  const body = JSON.stringify(payload)

  const wh = new Webhook(WEBHOOK_SECRET)
  let evt

  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    })
  } catch (err) {
    console.error('Error verifying webhook:', err)
    return new Response('Error occurred', { status: 400 })
  }

  const { id } = evt.data
  const eventType = evt.type

  if (eventType === 'user.created') {
    try {
      const userData = {
        clerk_id: id,
        email: evt.data.email_addresses[0]?.email_address || '',
        name: `${evt.data.first_name || ''} ${evt.data.last_name || ''}`.trim(),
        image_url: evt.data.image_url
      }
      await createUser(userData)
    } catch (error) {
      console.error('Error creating user:', error)
    }
  }

  if (eventType === 'user.updated') {
    try {
      const userData = {
        email: evt.data.email_addresses[0]?.email_address || '',
        name: `${evt.data.first_name || ''} ${evt.data.last_name || ''}`.trim(),
        image_url: evt.data.image_url,
        updated_at: new Date().toISOString()
      }
      await updateUser(id, userData)
    } catch (error) {
      console.error('Error updating user:', error)
    }
  }

  if (eventType === 'user.deleted') {
    try {
      await deleteUser(id)
    } catch (error) {
      console.error('Error deleting user:', error)
    }
  }

  return NextResponse.json({}, { status: 200 })
}