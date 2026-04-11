'use server'
import type { Metadata } from 'next'
import AuthForm from '@/components/auth/AuthForm'

export default async function Page() {
  return <AuthForm type="login" />
}

export async function generateMetadata() {
  return {
    title: '登录',
  } satisfies Metadata
}
