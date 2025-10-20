import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, LogIn } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const TeacherAccess = () => {
  const [classCode, setClassCode] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!classCode.trim()) {
      toast.error("Mohon masukkan kode kelas");
      return;
    }

    setLoading(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('verify-class-code', {
        body: { class_code: classCode.trim() }
      });

      if (error) throw error;

      if (data.success) {
        sessionStorage.setItem('teacher_class_code', classCode.trim());
        sessionStorage.setItem('teacher_class_name', data.class.class_name);
        toast.success(`Login berhasil! Selamat datang guru ${data.class.class_name}`);
        navigate('/teacher/score-input');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      toast.error(error.message || "Kode kelas tidak valid. Mohon cek kembali.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-elegant border-2">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit">
                <Lock className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl md:text-3xl">Akses Guru</CardTitle>
              <CardDescription className="text-base">
                Masukkan kode kelas untuk mengakses form input skor peserta
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="classCode" className="text-base">
                    Kode Kelas
                  </Label>
                  <Input
                    id="classCode"
                    type="text"
                    placeholder="Masukkan kode kelas (contoh: 6A-2024)"
                    value={classCode}
                    onChange={(e) => setClassCode(e.target.value)}
                    className="text-base h-12"
                    disabled={loading}
                  />
                  <p className="text-sm text-muted-foreground">
                    Setiap kelas memiliki kode akses unik untuk keamanan data
                  </p>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 text-base"
                  disabled={loading}
                >
                  {loading ? (
                    "Memproses..."
                  ) : (
                    <>
                      <LogIn className="mr-2 h-5 w-5" />
                      Masuk Kelas
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 p-4 bg-primary/5 rounded-lg">
                <p className="text-sm text-muted-foreground text-center">
                  Belum memiliki kode kelas? Hubungi admin sekolah untuk mendapatkan akses
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TeacherAccess;
