import { supabase } from "@/integrations/supabase/client";

/**
 * Fungsi untuk menambah skor peserta.
 * Akan update jika sudah ada, atau insert jika belum ada.
 */
export async function updateScore(participantId: string, increment: number, updatedBy: string) {
  try {
    // Ambil skor lama
    const { data: existing, error: fetchError } = await supabase
      .from("scores")
      .select("id, score")
      .eq("participant_id", participantId)
      .maybeSingle();

    if (fetchError) throw fetchError;

    if (existing) {
      // Update skor lama
      const { error: updateError } = await supabase
        .from("scores")
        .update({
          score: Math.min(100, Math.max(0, existing.score + increment)), // jaga agar 0–100
          updated_at: new Date().toISOString(),
          updated_by: updatedBy,
        })
        .eq("id", existing.id);

      if (updateError) throw updateError;
      console.log("✅ Skor diperbarui:", existing.id);
    } else {
      // Tambahkan skor baru
      const { error: insertError } = await supabase
        .from("scores")
        .insert([
          {
            participant_id: participantId,
            score: increment,
            updated_by: updatedBy,
          },
        ]);

      if (insertError) throw insertError;
      console.log("✅ Skor baru ditambahkan");
    }
  } catch (error) {
    console.error("❌ Gagal update skor:", error);
  }
}
