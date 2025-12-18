'use client'

import { useEffect, useState } from 'react'
import Cookies from 'js-cookie'
import { decodeJwt } from 'jose'

export default function AdminDebugPage() {
  const [debugInfo, setDebugInfo] = useState<any>({})
  const [token, setToken] = useState<string | null>(null)

  useEffect(() => {
    const cookieToken = Cookies.get('auth_token')
    setToken(cookieToken || null)

    let decoded = null
    let error = null

    if (cookieToken) {
      try {
        decoded = decodeJwt(cookieToken)
      } catch (e: any) {
        error = e.message
      }
    }

    setDebugInfo({
      cookiePresent: !!cookieToken,
      tokenLength: cookieToken?.length,
      decodedPayload: decoded,
      decodeError: error,
      userAgent: navigator.userAgent,
      cookies: document.cookie,
    })
  }, [])

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Admin Access Debug</h1>

      <div className="space-y-4">
        <div className="p-4 border rounded bg-gray-50">
          <h2 className="font-semibold mb-2">Token Status</h2>
          <p>
            <strong>Present:</strong> {debugInfo.cookiePresent ? 'Yes' : 'No'}
          </p>
          <p>
            <strong>Length:</strong> {debugInfo.tokenLength || 0}
          </p>
        </div>

        <div className="p-4 border rounded bg-gray-50">
          <h2 className="font-semibold mb-2">Decoded Payload</h2>
          <pre className="bg-gray-900 text-white p-4 rounded overflow-auto text-xs">{JSON.stringify(debugInfo.decodedPayload, null, 2)}</pre>
        </div>

        {debugInfo.decodeError && (
          <div className="p-4 border border-red-200 bg-red-50 rounded text-red-700">
            <h2 className="font-semibold">Error</h2>
            <p>{debugInfo.decodeError}</p>
          </div>
        )}

        <div className="p-4 border rounded bg-gray-50">
          <h2 className="font-semibold mb-2">Role Check</h2>
          {debugInfo.decodedPayload ? (
            <div>
              <p>
                <strong>Role Field:</strong> {debugInfo.decodedPayload.role || 'MISSING'}
              </p>
              <p>
                <strong>Is Admin?</strong> {debugInfo.decodedPayload.role === 'ADMIN' ? 'YES ✅' : 'NO ❌'}
              </p>
            </div>
          ) : (
            <p className="text-gray-500">No token to check</p>
          )}
        </div>

        <div className="p-4 border rounded bg-gray-50">
          <h2 className="font-semibold mb-2">Raw Cookies</h2>
          <div className="break-all text-xs font-mono">{debugInfo.cookies}</div>
        </div>
      </div>
    </div>
  )
}
