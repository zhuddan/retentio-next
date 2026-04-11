'use client'

import type { FormEvent } from 'react'
import { Card, Form } from '@heroui/react'
import { useSearchParams } from 'next/navigation'
import { startTransition, useActionState, useCallback, useMemo, useState } from 'react'
import { LOGIN_PATH, REGISTER_PATH } from '@/config'
import { loginAction, registerAction } from '@/modules/auth/auth.action'
import AppButton from '@/components/app/AppButton'
import AppError from '@/components/app/AppError'
import AppInput from '@/components/app/AppInput'
import AppLink from '@/components/app/AppLink'
import AppPasswordInput from '@/components/app/AppPasswordInput'
import TermsAgreement from '@/components/auth/TermsAgreement'
import { showWarningToast } from '@/lib/ui'

export default function AuthForm({ type }: { type: 'login' | 'register' }) {
  const searchParams = useSearchParams()

  const redirectPath = useMemo(() => {
    return searchParams.get('redirect') || '/'
  }, [searchParams])

  const isLogin = type === 'login'

  const authAction = isLogin ? loginAction : registerAction

  const [state, action, isPending] = useActionState(authAction, {
    data: {
      username: '',
      password: '',
      terms: 'false',
    },
  })

  // 1. 管理复选框的受控状态
  const [isTermsAccepted, setIsTermsAccepted] = useState(state?.data?.terms === 'true')

  // 2. 表单提交的拦截与校验逻辑
  const handleSubmit = useCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.target as HTMLFormElement)
    // 校验表单中的 terms 字段
    if (!formData.get('terms')) {
      showWarningToast('请同意服务条款和隐私政策')
      return
    }
    startTransition(() => action(formData))
  }, [action])


  return (
    <div className="flex-1 sm:min-h-[calc(100vh-270px)] pt-8 max-w-5xl w-full px-2 sm:px-4 md:px-6 mx-auto box-border space-y-2">
      <div className="max-w-lg mx-auto space-y-4 py-8 px-2 sm:p-0">
        <Card>
          <Card.Header>
            <Card.Title>{isLogin ? '登录' : '注册'}</Card.Title>
            <Card.Description>{isLogin ? '登录你的账号' : '创建一个新账号'}</Card.Description>
          </Card.Header>
          <Form
            action={action}
            onSubmit={handleSubmit}
            validationErrors={state?.validationErrors}
          >
            <Card.Content>
              <div className="w-full justify-center items-center space-y-4">
                <AppInput
                  label="用户名"
                  name="username"
                  isRequired
                  placeholder="请输入用户名"
                  variant="secondary"
                  defaultValue={state?.data?.username}
                />

                {
                  !isLogin && (
                    <AppInput
                      label="邮箱"
                      name="email"
                      type="email"
                      isRequired
                      placeholder="请输入邮箱"
                      variant="secondary"
                      defaultValue={state?.data?.email}
                    />
                  )
                }
                <AppPasswordInput
                  isRequired
                  label="密码"
                  name="password"
                  variant="secondary"
                  placeholder="请输入密码"
                  defaultValue={state?.data?.password}
                  minLength={isLogin ? 6 : 8}
                />

                {
                  !isLogin && (
                    <AppPasswordInput
                      isRequired
                      label="确认密码"
                      name="confirmPassword"
                      variant="secondary"
                      placeholder="请再次输入密码"
                      defaultValue={state?.data?.confirmPassword}
                      minLength={8}
                    />
                  )
                }
                <input
                  name="redirect"
                  type="hidden"
                  value={redirectPath}
                />
              </div>
            </Card.Content>
            <Card.Footer>
              <div className="flex flex-col gap-4 w-full">
                <TermsAgreement
                  defaultSelected={isTermsAccepted}
                  onChange={setIsTermsAccepted}
                />
                <div className="flex gap-4">
                  <AppButton
                    isPending={isPending}
                    className="w-full"
                    type="submit"
                    size="lg"
                  >
                    {isLogin ? '登录' : '注册'}
                  </AppButton>
                </div>
                <p className="text-sm text-center text-default-500">
                  暂无账号？
                  <AppLink
                    className="ml-1 text-sm"
                    color="primary"
                    href={isLogin ? REGISTER_PATH : LOGIN_PATH}
                  >
                    {isLogin ? '去注册' : '去登录'}
                  </AppLink>
                </p>
              </div>
            </Card.Footer>
          </Form>
        </Card>
        <AppError error={state?.error} />
      </div>
    </div>
  )
}
