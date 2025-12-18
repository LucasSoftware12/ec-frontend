import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const csrfCookie = req.cookies.get('csrf_token')?.value
  const csrfHeader = req.headers.get('x-csrf-token')

  if (!csrfCookie || !csrfHeader || csrfCookie !== csrfHeader) {
    return NextResponse.json({ error: 'CSRF token inválido' }, { status: 403 })
  }

  let body: any = null
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Solicitud inválida' }, { status: 400 })
  }

  try {
    const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080'
    const res = await fetch(`${apiBase}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    const data = await res.json()

    if (!res.ok) {
      const status = res.status || 401
      const message = data?.message || (status === 401 ? 'Credenciales inválidas' : 'Error de autenticación')
      return NextResponse.json({ error: message }, { status })
    }

    const response = NextResponse.json(
      { user: data.user, accessToken: data.accessToken },
      { status: 200 }
    )

    response.cookies.set('auth_token', data.accessToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60,
    })

    return response
  } catch (error) {
    return NextResponse.json({ error: 'Error de conexión con el servidor' }, { status: 502 })
  }
}

