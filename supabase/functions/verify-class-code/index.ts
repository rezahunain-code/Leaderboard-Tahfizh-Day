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
    const { class_code } = await req.json()

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Verify class code exists
    const { data: classData, error: classError } = await supabase
      .from('classes')
      .select('class_code, class_name')
      .eq('class_code', class_code)
      .single()

    if (classError || !classData) {
      console.error('Class verification failed:', classError)
      return new Response(
        JSON.stringify({ error: 'Kode kelas tidak valid' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
      )
    }

    // Get participants for this class
    const { data: participants, error: participantsError } = await supabase
      .from('participants')
      .select(`
        id,
        name,
        class_code,
        scores (
          score,
          updated_at
        )
      `)
      .eq('class_code', class_code)
      .order('name', { ascending: true })

    if (participantsError) {
      console.error('Failed to fetch participants:', participantsError)
      return new Response(
        JSON.stringify({ error: 'Gagal mengambil data peserta' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
      )
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        class: classData,
        participants: participants || []
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    )

  } catch (error) {
    console.error('Error in verify-class-code:', error)
    const errorMessage = error instanceof Error ? error.message : 'Terjadi kesalahan'
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    )
  }
})