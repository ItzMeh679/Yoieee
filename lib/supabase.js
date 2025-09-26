import { createClient } from '@supabase/supabase-js'
import { createBrowserClient } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Validate environment variables
if (!supabaseUrl) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL environment variable')
}

if (!supabaseAnonKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable')
}

// Only create clients if we have the required environment variables
let supabase = null
let createBrowserSupabaseClient = null

if (supabaseUrl && supabaseAnonKey) {
  // For server-side usage
  supabase = createClient(supabaseUrl, supabaseAnonKey)
  
  // For client-side usage  
  createBrowserSupabaseClient = () => createBrowserClient(supabaseUrl, supabaseAnonKey)
} else {
  console.warn('Supabase clients not initialized due to missing environment variables')
}

export { supabase, createBrowserSupabaseClient }

// Helper functions for common operations with error handling
export async function getUserByClerkId(clerkId) {
  if (!supabase) {
    return { data: null, error: { message: 'Supabase client not initialized' } }
  }
  
  try {
    const { data, error } = await supabase
      .from('users')
      .select(`
        *,
        memberships(*),
        minecraft_access(*)
      `)
      .eq('clerk_id', clerkId)
      .single()
    
    return { data, error }
  } catch (err) {
    console.error('Error in getUserByClerkId:', err)
    return { data: null, error: err }
  }
}

export async function createUser(userData) {
  if (!supabase) {
    return { data: null, error: { message: 'Supabase client not initialized' } }
  }
  
  try {
    const { data, error } = await supabase
      .from('users')
      .insert([userData])
      .select()
      .single()
    
    return { data, error }
  } catch (err) {
    console.error('Error in createUser:', err)
    return { data: null, error: err }
  }
}

export async function updateUser(clerkId, userData) {
  if (!supabase) {
    return { data: null, error: { message: 'Supabase client not initialized' } }
  }
  
  try {
    const { data, error } = await supabase
      .from('users')
      .update(userData)
      .eq('clerk_id', clerkId)
      .select()
      .single()
    
    return { data, error }
  } catch (err) {
    console.error('Error in updateUser:', err)
    return { data: null, error: err }
  }
}

export async function deleteUser(clerkId) {
  if (!supabase) {
    return { error: { message: 'Supabase client not initialized' } }
  }
  
  try {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('clerk_id', clerkId)
    
    return { error }
  } catch (err) {
    console.error('Error in deleteUser:', err)
    return { error: err }
  }
}

export async function upsertMinecraftAccess(userId, accessData) {
  if (!supabase) {
    return { data: null, error: { message: 'Supabase client not initialized' } }
  }
  
  try {
    const { data, error } = await supabase
      .from('minecraft_access')
      .upsert({ user_id: userId, ...accessData })
      .select()
      .single()
    
    return { data, error }
  } catch (err) {
    console.error('Error in upsertMinecraftAccess:', err)
    return { data: null, error: err }
  }
}

// Utility function to check if Supabase is properly configured
export function isSupabaseConfigured() {
  return !!(supabaseUrl && supabaseAnonKey && supabase)
}

// Export configuration status for debugging
export const supabaseConfig = {
  url: !!supabaseUrl,
  key: !!supabaseAnonKey,
  initialized: !!supabase
}