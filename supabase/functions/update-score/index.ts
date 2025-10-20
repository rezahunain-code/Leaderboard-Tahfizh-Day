import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { class_code, participant_id, score } = await req.json()

    if (!class_code || !participant_id || score === undefined) {
      return new Response(
        JSON.stringify({ error: 'Data tidak lengkap' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
      )
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Verify class code and participant belong together
    const { data: participant, error: verifyError } = await supabase
      .from('participants')
      .select('id, class_code')
      .eq('id', participant_id)
      .eq('class_code', class_code)
      .single()

    if (verifyError || !participant) {
      console.error('Verification failed:', verifyError)
      return new Response(
        JSON.stringify({ error: 'Akses tidak valid' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 403 }
      )
    }

    // Update or insert score
    const { error: scoreError } = await supabase
      .from('scores')
      .upsert({
        participant_id,
        score,
        updated_at: new Date().toISOString(),
        updated_by: class_code
      }, {
        onConflict: 'participant_id'
      })

    if (scoreError) {
      console.error('Failed to update score:', scoreError)
      return new Response(
        JSON.stringify({ error: 'Gagal mengupdate skor' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
      )
    }

    return new Response(
      JSON.stringify({ success: true, message: 'Skor berhasil diupdate' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    )

  } catch (error) {
    console.error('Error in update-score:', error)
    const errorMessage = error instanceof Error ? error.message : 'Terjadi kesalahan'
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    )
  }
})