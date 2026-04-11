'use server'
import type { Metadata } from 'next'
import AuthForm from '@/components/auth/AuthForm'

export default async function Page() {
  return <AuthForm type="register" />
}

export async function generateMetadata() {
  return {
    title: '注册',
  } satisfies Metadata
}
