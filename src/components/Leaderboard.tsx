import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Medal, Award } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface LeaderboardEntry {
  rank: number;
  name: string;
  class_code: string;
  score: number;
  participant_id: string;
}

interface ClassLeaderboard {
  class_code: string;
  class_name: string;
  participants: LeaderboardEntry[];
}

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Trophy className="h-5 w-5 text-secondary" />;
    case 2:
      return <Medal className="h-5 w-5 text-muted-foreground" />;
    case 3:
      return <Award className="h-5 w-5 text-accent" />;
    default:
      return null;
  }
};

const getRankStyle = (rank: number) => {
  switch (rank) {
    case 1:
      return "bg-gradient-to-br from-secondary/20 to-secondary/5 border-secondary/30";
    case 2:
      return "bg-gradient-to-br from-muted/30 to-muted/5 border-muted/30";
    case 3:
      return "bg-gradient-to-br from-accent/20 to-accent/5 border-accent/30";
    default:
      return "bg-gradient-card border-border/50";
  }
};

const Leaderboard = () => {
  const [classLeaderboards, setClassLeaderboards] = useState<ClassLeaderboard[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAllClasses, setShowAllClasses] = useState<Record<string, boolean>>({});

useEffect(() => {
  loadLeaderboard();

  // 🔹 Dengarkan perubahan di tabel scores
  const channel = supabase
    .channel('realtime-scores')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'scores' },
      (payload) => {
        console.log("📢 Realtime Update:", payload);
        loadLeaderboard(); // Refresh leaderboard tiap ada perubahan skor
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}, []);

const loadLeaderboard = async () => {
  try {
    // Ambil semua kelas
    const { data: classesData, error: classesError } = await supabase
      .from('classes')
      .select('class_code, class_name')
      .order('class_code', { ascending: true });

    if (classesError) throw classesError;

    // 🔹 Ambil langsung data dari tabel scores agar sinkron
    const { data: scoresData, error: scoresError } = await supabase
      .from('scores')
      .select(`
        score,
        participant_id,
        participants (
          id,
          name,
          class_code
        )
      `);

    if (scoresError) throw scoresError;

    // 🔹 Kelompokkan berdasarkan kelas
    const leaderboards: ClassLeaderboard[] = (classesData || []).map((classInfo) => {
      const classParticipants = (scoresData || [])
        .filter((s) => s.participants?.class_code === classInfo.class_code)
        .map((s) => ({
          participant_id: s.participant_id,
          name: s.participants.name,
          class_code: s.participants.class_code,
          score: s.score || 0,
          rank: 0,
        }))
        .sort((a, b) => b.score - a.score)
        .map((entry, index) => ({
          ...entry,
          rank: index + 1,
        }));

      return {
        class_code: classInfo.class_code,
        class_name: classInfo.class_name,
        participants: classParticipants,
      };
    });

    setClassLeaderboards(leaderboards);
  } catch (error) {
    console.error("Error loading leaderboard:", error);
  } finally {
    setLoading(false);
  }
};


  if (loading) {
    return (
      <section id="leaderboard" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">Memuat data peringkat...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="leaderboard" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Papan Peringkat Per Kelas
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Peringkat peserta Lomba Tahfizh Al-Qur'an diperbarui secara real-time
          </p>

          {/* Class Tabs */}
          <Tabs defaultValue={classLeaderboards[0]?.class_code} className="w-full">
            <TabsList className="flex flex-wrap justify-center gap-2 h-auto bg-muted/50 p-2">
              {classLeaderboards.map((classBoard) => (
                <TabsTrigger 
                  key={classBoard.class_code} 
                  value={classBoard.class_code}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {classBoard.class_name}
                </TabsTrigger>
              ))}
            </TabsList>

            {classLeaderboards.map((classBoard) => {
              const showAll = showAllClasses[classBoard.class_code] || false;
              const displayedParticipants = showAll 
                ? classBoard.participants 
                : classBoard.participants.slice(0, 10);
              
              return (
                <TabsContent key={classBoard.class_code} value={classBoard.class_code} className="mt-8">
                  <Card className="max-w-4xl mx-auto shadow-card border-2">
                    <CardHeader className="bg-gradient-to-br from-primary/10 to-primary/5 border-b">
                      <CardTitle className="text-2xl md:text-3xl text-center">
                        {classBoard.class_name}
                      </CardTitle>
                      <p className="text-center text-muted-foreground">
                        {showAll ? `Semua Peserta (${classBoard.participants.length})` : 'Top 10 Peserta'}
                      </p>
                    </CardHeader>
                    <CardContent className="p-6">
                      {classBoard.participants.length === 0 ? (
                        <p className="text-center text-muted-foreground py-8">
                          Belum ada data skor
                        </p>
                      ) : (
                        <>
                          <div className="space-y-3">
                            {displayedParticipants.map((participant) => (
                              <div
                                key={participant.participant_id}
                                className={`flex items-center gap-4 p-4 rounded-lg transition-all ${
                                  participant.rank <= 3 ? getRankStyle(participant.rank) : 'bg-muted/30'
                                }`}
                              >
                                {/* Rank Icon */}
                                <div className="flex-shrink-0 w-12 flex justify-center">
                                  {getRankIcon(participant.rank) || (
                                    <span className="text-xl font-bold text-primary">
                                      {participant.rank}
                                    </span>
                                  )}
                                </div>
                                
                                {/* Name */}
                                <div className="flex-1 min-w-0">
                                  <p className="text-lg font-semibold text-foreground">
                                    {participant.name}
                                  </p>
                                </div>
                                
                                {/* Score */}
                                <div className="flex-shrink-0 text-right">
                                  <span className="text-2xl font-bold text-primary">
                                    {participant.score}
                                  </span>
                                  <p className="text-xs text-muted-foreground">poin</p>
                                </div>
                              </div>
                            ))}
                          </div>
                          
                          {classBoard.participants.length > 10 && (
                            <div className="mt-6 text-center">
                              <button
                                onClick={() => setShowAllClasses(prev => ({
                                  ...prev,
                                  [classBoard.class_code]: !showAll
                                }))}
                                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                              >
                                {showAll ? 'Lihat Top 10' : 'Lihat Semua Peserta'}
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default Leaderboard;
