// Re-export from auth.service for backward compatibility
export { authApi } from '@/service/auth.service'
export type {
  LoginParams,
  RegisterParams,
  ProfileResponse,
  AuthResult,
  ApiResult,
} from '@/service/auth.service'
