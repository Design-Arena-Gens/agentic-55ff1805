import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { name, email, phone, message } = await request.json()
    if (!name || !email) {
      return NextResponse.json({ ok: false, error: 'Missing fields' }, { status: 400 })
    }
    // Simulate lead capture; in production, send to CRM or email provider
    console.log('New lead:', { name, email, phone, message })
    return NextResponse.json({ ok: true })
  } catch (e) {
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
