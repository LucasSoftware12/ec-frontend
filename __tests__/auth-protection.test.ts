import { middleware } from '../middleware';
import { NextResponse } from 'next/server';
import * as jose from 'jose';

// Mock de next/server
jest.mock('next/server', () => ({
  NextResponse: {
    redirect: jest.fn().mockImplementation((url) => ({
      status: 307,
      url: url.toString(),
    })),
    next: jest.fn().mockReturnValue({ status: 200 }),
  },
}));

// Mock de jose
jest.mock('jose', () => ({
  decodeJwt: jest.fn(),
}));

describe('Middleware Auth Protection', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('debe redirigir al login si se intenta acceder a /admin sin token', () => {
    // Simular request sin token (caso post-logout)
    const req = {
      nextUrl: { pathname: '/admin/dashboard' },
      cookies: { get: () => undefined }, // Token eliminado
      url: 'http://localhost:3000/admin/dashboard',
    } as any;

    middleware(req);

    // Verificar redirección
    expect(NextResponse.redirect).toHaveBeenCalledWith(
      new URL('/login', 'http://localhost:3000/admin/dashboard')
    );
  });

  it('debe permitir el acceso a /admin con token válido de ADMIN', () => {
    // Mock del token decodificado
    (jose.decodeJwt as jest.Mock).mockReturnValue({ role: 'ADMIN' });

    const req = {
      nextUrl: { pathname: '/admin/dashboard' },
      cookies: { get: () => ({ value: 'valid-admin-token' }) },
      url: 'http://localhost:3000/admin/dashboard',
    } as any;

    middleware(req);

    // Verificar que NO redirige (pasa al siguiente middleware/handler)
    expect(NextResponse.redirect).not.toHaveBeenCalled();
    expect(NextResponse.next).toHaveBeenCalled();
  });

  it('debe redirigir al home si el usuario tiene rol USER e intenta acceder a admin', () => {
    (jose.decodeJwt as jest.Mock).mockReturnValue({ role: 'USER' });

    const req = {
      nextUrl: { pathname: '/admin/dashboard' },
      cookies: { get: () => ({ value: 'valid-user-token' }) },
      url: 'http://localhost:3000/admin/dashboard',
    } as any;

    middleware(req);

    expect(NextResponse.redirect).toHaveBeenCalledWith(
      new URL('/', 'http://localhost:3000/admin/dashboard')
    );
  });
});
