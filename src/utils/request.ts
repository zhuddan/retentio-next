const BASE_URL = 'https://api.wordupx.com:8443'

/**
 * Get token from cookie (works in both client and server environments)
 */
async function getToken(): Promise<string | null> {
  // Server-side
  if (typeof window === 'undefined') {
    try {
      const { cookies } = await import('next/headers')
      const cookieStore = await cookies()
      return cookieStore.get('retentio-token')?.value || null
    } catch {
      return null
    }
  }
  // Client-side
  const match = document.cookie.match(new RegExp('(^| )retentio-token=([^;]+)'))
  return match ? match[2] : null
}

/**
 * Set token in cookie (works in both client and server environments)
 */
async function setToken(token: string): Promise<void> {
  // Server-side
  if (typeof window === 'undefined') {
    try {
      const { cookies } = await import('next/headers')
      const cookieStore = await cookies()
      cookieStore.set('retentio-token', token, {
        path: '/',
        // You may want to add more options like httpOnly, secure, sameSite, etc.
      })
    } catch (error) {
      console.error('Failed to set token cookie on server:', error)
    }
  } else {
    // Client-side
    document.cookie = `retentio-token=${token}; path=/`
  }
}

/**
 * Remove token cookie (works in both client and server environments)
 */
async function removeToken(): Promise<void> {
  // Server-side
  if (typeof window === 'undefined') {
    try {
      const { cookies } = await import('next/headers')
      const cookieStore = await cookies()
      cookieStore.delete('retentio-token')
    } catch (error) {
      console.error('Failed to remove token cookie on server:', error)
    }
  } else {
    // Client-side: set expiration date in the past
    document.cookie = 'retentio-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
  }
}

async function request<T>(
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
    const text = await res.text().catch(() => 'Unknown error')
    throw new Error(text)
  }

  return res.json()
}

export { request, getToken, setToken, removeToken, BASE_URL }
