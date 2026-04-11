
'use server'
import { cookies } from 'next/headers'

const BASE_URL = 'https://api.wordupx.com:8443'

export async function getToken(): Promise<string | null> {
  try {
    const cookieStore = await cookies()
    return cookieStore.get('retentio-token')?.value || null
  } catch {
    return null
  }
}

export async function setToken(token: string): Promise<void> {
  try {
    const cookieStore = await cookies()
    cookieStore.set('retentio-token', token, {
      path: '/',
    })
  } catch (error) {
    console.error('Failed to set token cookie on server:', error)
  }
}

export async function removeToken(): Promise<void> {
  try {
    const cookieStore = await cookies()
    cookieStore.delete('retentio-token')
  } catch (error) {
    console.error('Failed to remove token cookie on server:', error)
  }
}

export async function request<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const token = await getToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })
  if (!res.ok) {
    const text = await res.json().catch(() => 'Unknown error')
    throw new Error(text)
  }
  return res.json()
}

