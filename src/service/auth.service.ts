import { request, setToken, removeToken } from '@/utils/request'

interface LoginParams {
  username: string;
  password: string;
}

interface RegisterParams {
  username: string;
  password: string;
  email: string;
}

interface LoginResponse {
  data: { token: string };
  meta: { expires: string };
}

interface RegisterResponse {
  data: { email: string; username: string };
  meta: { created_at: string };
}

interface ProfileResponse {
  data: { email: string; username: string };
  meta: { created_at: string };
}

interface AuthResult {
  user: { username: string; email: string; createdAt: string };
  token: string;
}

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string }

async function fetchProfileWithToken(token: string): Promise<AuthResult> {
  await setToken(token)
  try {
    const profile = await request<ProfileResponse>('/api/profile')
    return {
      user: {
        username: profile.data.username,
        email: profile.data.email,
        createdAt: profile.meta.created_at,
      },
      token,
    }
  } catch {
    await removeToken()
    throw new Error('Failed to fetch profile')
  }
}

export const authApi = {
  async loginAndFetchProfile(params: LoginParams): Promise<ApiResult<AuthResult>> {
    try {
      const loginRes = await request<LoginResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(params),
      })
      const result = await fetchProfileWithToken(loginRes.data.token)
      return { ok: true, data: result }
    } catch {
      await removeToken()
      return { ok: false, error: 'loginFailed' }
    }
  },

  async registerAndLogin(params: RegisterParams): Promise<ApiResult<AuthResult>> {
    try {
      await request<RegisterResponse>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(params),
      })
      const loginRes = await request<LoginResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username: params.username, password: params.password }),
      })
      const result = await fetchProfileWithToken(loginRes.data.token)
      return { ok: true, data: result }
    } catch {
      await removeToken()
      return { ok: false, error: 'registerFailed' }
    }
  },

  getProfile: () => request<ProfileResponse>('/api/profile'),

  async logout(): Promise<void> {
    try {
      await request<unknown>('/auth/logout', { method: 'POST' })
    } catch {
      // Clear local state regardless of API result
    } finally {
      await removeToken()
    }
  },
}

export type { LoginParams, RegisterParams, ProfileResponse, AuthResult }
