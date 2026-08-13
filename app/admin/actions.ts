'use server'

import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { verifyPassword } from '@/lib/auth'
import { createSession, destroySession } from '@/lib/session'
import { loginSchema } from '@/lib/validations'

export async function loginAction(prevState: { error: string }, formData: FormData) {
  void prevState

  try {
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const validation = loginSchema.safeParse({ email, password })

    if (!validation.success) {
      return {
        error: 'Email atau password tidak valid',
      }
    }

    const admin = await prisma.admin.findUnique({
      where: { email: validation.data.email },
    })

    if (!admin) {
      return {
        error: 'Email atau password salah',
      }
    }

    const isPasswordValid = await verifyPassword(
      validation.data.password,
      admin.password
    )

    if (!isPasswordValid) {
      return {
        error: 'Email atau password salah',
      }
    }

    await createSession(admin.id)
  } catch (error) {
    console.error('Login error:', error)
    return {
      error: 'Terjadi kesalahan saat login. Silakan coba lagi.',
    }
  }

  redirect('/admin')
}

export async function logoutAction() {
  await destroySession()
  redirect('/admin/login')
}
