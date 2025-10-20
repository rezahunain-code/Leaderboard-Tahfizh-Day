import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LogOut, Minus, Plus, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface Participant {
  id: string;
  name: string;
  class_code: string;
  scores: Array<{ score: number; updated_at: string }>;
}

const TeacherScoreInput = () => {
  const navigate = useNavigate();
  const [classCode, setClassCode] = useState("");
  const [className, setClassName] = useState("");
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [updatingScores, setUpdatingScores] = useState<Set<string>>(new Set());
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [participantToReset, setParticipantToReset] = useState<{ id: string; name: string } | null>(null);
  const [resetAllDialogOpen, setResetAllDialogOpen] = useState(false);
  const [resettingAll, setResettingAll] = useState(false);

  useEffect(() => {
    const storedClassCode = sessionStorage.getItem('teacher_class_code');
    const storedClassName = sessionStorage.getItem('teacher_class_name');

    if (!storedClassCode) {
      toast.error("Mohon login terlebih dahulu");
      navigate('/');
      return;
    }

    setClassCode(storedClassCode);
    setClassName(storedClassName || '');
    loadParticipants(storedClassCode);
      const channel = supabase
    .channel("teacher-scores-realtime")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "scores" },
      (payload) => {
        const updatedScore = payload.new?.score;
        const participantId = payload.new?.participant_id;
        if (participantId && typeof updatedScore === "number") {
          setScores((prev) => ({ ...prev, [participantId]: updatedScore }));
        }
      }
    )
    .subscribe();

  // Cleanup saat komponen unmount
  return () => {
    supabase.removeChannel(channel);
  };
  }, [navigate]);

  const loadParticipants = async (code: string) => {
    try {
      const { data, error } = await supabase.functions.invoke('verify-class-code', {
        body: { class_code: code }
      });

      if (error) throw error;

      setParticipants(data.participants || []);
      
      // Tambahkan di dalam loadParticipants, setelah setParticipants(data.participants || [])
      const { data: scoresData, error: scoresError } = await supabase
        .from('scores')
        .select('participant_id, score');

      if (scoresError) throw scoresError;

      // Gabungkan skor berdasarkan participant_id
      const initialScores: Record<string, number> = {};
      data.participants?.forEach((p: Participant) => {
        const existingScore = scoresData?.find((s) => s.participant_id === p.id)?.score ?? 0;
        initialScores[p.id] = existingScore;
      });
      setScores(initialScores);
    } catch (error: any) {
      console.error('Error loading participants:', error);
      toast.error("Gagal memuat data peserta");
    } finally {
      setLoading(false);
    }
  };

  const handleScoreChange = async (participantId: string, delta: number) => {
    // Prevent multiple simultaneous updates for the same participant
    if (updatingScores.has(participantId)) return;

    const currentScore = scores[participantId] || 0;
    const newScore = Math.max(0, Math.min(100, currentScore + delta));
    
    // No change needed
    if (newScore === currentScore) return;

    // Optimistic update
    setScores(prev => ({ ...prev, [participantId]: newScore }));
    setUpdatingScores(prev => new Set(prev).add(participantId));

    try {
      const { error } = await supabase.functions.invoke('update-score', {
        body: {
          class_code: classCode,
          participant_id: participantId,
          score: newScore
        }
      });

      if (error) throw error;

      toast.success(`Skor berhasil ${delta > 0 ? 'ditambah' : 'dikurangi'}`);
    } catch (error: any) {
      console.error('Error updating score:', error);
      toast.error("Gagal mengupdate skor");
      // Revert on error
      setScores(prev => ({ ...prev, [participantId]: currentScore }));
    } finally {
      setUpdatingScores(prev => {
        const newSet = new Set(prev);
        newSet.delete(participantId);
        return newSet;
      });
    }
  };

  const handleResetScore = async () => {
    if (!participantToReset) return;

    const participantId = participantToReset.id;
    const currentScore = scores[participantId] || 0;
    
    // If already 0, no need to reset
    if (currentScore === 0) {
      toast.info("Skor sudah 0");
      setResetDialogOpen(false);
      setParticipantToReset(null);
      return;
    }

    // Optimistic update
    setScores(prev => ({ ...prev, [participantId]: 0 }));
    setUpdatingScores(prev => new Set(prev).add(participantId));
    setResetDialogOpen(false);

    try {
      const { error } = await supabase.functions.invoke('update-score', {
        body: {
          class_code: classCode,
          participant_id: participantId,
          score: 0
        }
      });

      if (error) throw error;

      toast.success(`Skor ${participantToReset.name} berhasil direset`);
    } catch (error: any) {
      console.error('Error resetting score:', error);
      toast.error("Gagal mereset skor");
      // Revert on error
      setScores(prev => ({ ...prev, [participantId]: currentScore }));
    } finally {
      setUpdatingScores(prev => {
        const newSet = new Set(prev);
        newSet.delete(participantId);
        return newSet;
      });
      setParticipantToReset(null);
    }
  };

  const handleResetAllScores = async () => {
    setResettingAll(true);
    setResetAllDialogOpen(false);

    // Optimistic update - set all scores to 0
    const resetScores: Record<string, number> = {};
    participants.forEach(p => {
      resetScores[p.id] = 0;
    });
    
    const previousScores = { ...scores };
    setScores(resetScores);

    try {
      // Reset all participant scores
      const resetPromises = participants.map(participant =>
        supabase.functions.invoke('update-score', {
          body: {
            class_code: classCode,
            participant_id: participant.id,
            score: 0
          }
        })
      );

      const results = await Promise.all(resetPromises);
      
      // Check if any failed
      const failures = results.filter(r => r.error);
      
      if (failures.length > 0) {
        throw new Error(`${failures.length} peserta gagal direset`);
      }

      toast.success(`Semua skor kelas ${className} berhasil direset`);
    } catch (error: any) {
      console.error('Error resetting all scores:', error);
      toast.error(error.message || "Gagal mereset semua skor");
      // Revert on error
      setScores(previousScores);
    } finally {
      setResettingAll(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('teacher_class_code');
    sessionStorage.removeItem('teacher_class_name');
    toast.success("Logout berhasil");
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Memuat data...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Input Skor Peserta</h1>
              <p className="text-muted-foreground">{className} ({classCode})</p>
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={() => setResetAllDialogOpen(true)} 
                variant="outline"
                disabled={resettingAll}
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset Semua
              </Button>
              <Button onClick={handleLogout} variant="outline">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>

          {/* Participants List */}
          <div className="space-y-3">
            {participants.map((participant, index) => {
              const isUpdating = updatingScores.has(participant.id);
              const currentScore = scores[participant.id] || 0;
              
              return (
                <Card key={participant.id} className="shadow-card hover:shadow-elegant transition-all">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      {/* Number */}
                      <div className="flex-shrink-0 w-8 text-center">
                        <span className="text-sm font-semibold text-muted-foreground">
                          {index + 1}
                        </span>
                      </div>
                      
                      {/* Name */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-foreground truncate">
                          {participant.name}
                        </h3>
                      </div>
                      
                      {/* Score Controls */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleScoreChange(participant.id, -1)}
                          disabled={isUpdating || currentScore === 0}
                          className="h-10 w-10"
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        
                        <div className="w-16 text-center">
                          <div className="text-2xl font-bold text-primary">
                            {currentScore}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            poin
                          </div>
                        </div>
                        
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleScoreChange(participant.id, 1)}
                          disabled={isUpdating || currentScore === 100}
                          className="h-10 w-10"
                        >
                          <Plus className="h-4 w-4" />
                        </Button>

                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => {
                            setParticipantToReset({ id: participant.id, name: participant.name });
                            setResetDialogOpen(true);
                          }}
                          disabled={isUpdating}
                          className="h-10 w-10 ml-2"
                          title="Reset Skor"
                        >
                          <RotateCcw className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reset Single Participant Dialog */}
      <AlertDialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset Skor Peserta?</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah Anda yakin ingin mereset skor <strong>{participantToReset?.name}</strong> menjadi 0? 
              Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setParticipantToReset(null)}>
              Batal
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleResetScore}>
              Reset Skor
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Reset All Participants Dialog */}
      <AlertDialog open={resetAllDialogOpen} onOpenChange={setResetAllDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset Semua Skor Kelas?</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah Anda yakin ingin mereset <strong>SEMUA</strong> skor peserta di kelas <strong>{className}</strong> menjadi 0?
              <br /><br />
              Tindakan ini akan mereset {participants.length} peserta dan tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction onClick={handleResetAllScores} className="bg-destructive hover:bg-destructive/90">
              Reset Semua Skor
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default TeacherScoreInput;