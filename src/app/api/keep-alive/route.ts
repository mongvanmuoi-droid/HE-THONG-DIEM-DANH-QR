import { supabase } from '@/lib/supabase/client'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const { error } = await supabase.from('config').select('id').limit(1)
    if (error) {
      return Response.json(
        { ok: false, error: error.message, timestamp: new Date().toISOString() },
        { status: 500 }
      )
    }
    return Response.json({ ok: true, timestamp: new Date().toISOString() })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return Response.json(
      { ok: false, error: message, timestamp: new Date().toISOString() },
      { status: 500 }
    )
  }
}
