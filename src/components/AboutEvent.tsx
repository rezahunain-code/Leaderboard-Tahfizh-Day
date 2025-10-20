import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, Heart, Sparkles } from "lucide-react";

const values = [
  {
    icon: BookOpen,
    title: "Menghafal Al-Qur'an",
    description: "Membangun generasi yang mencintai dan membumikan Al-Qur'an",
  },
  {
    icon: Users,
    title: "Kompetisi Sehat",
    description: "Mendorong semangat belajar melalui kompetisi yang positif",
  },
  {
    icon: Heart,
    title: "Akhlak Mulia",
    description: "Membentuk karakter yang baik melalui pembelajaran Al-Qur'an",
  },
  {
    icon: Sparkles,
    title: "Prestasi Gemilang",
    description: "Meraih prestasi terbaik dalam hafalan dan pemahaman",
  },
];

const AboutEvent = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Main Content Card */}
          <Card className="shadow-elegant border-2 mb-12">
            <CardContent className="p-8 md:p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
                  Tahfizh Day
                </h2>
                <p className="text-xl text-primary font-semibold">
                  SD Bandung Islamic School
                </p>
              </div>

              <div className="prose prose-lg max-w-3xl mx-auto text-center">
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Program Tahfizh Day hadir sebagai wadah untuk memfasilitasi siswa dalam memperkuat hafalan Al-Qur’an, memperbaiki bacaan, serta menumbuhkan motivasi agar senantiasa menjadikan Al-Qur’an sebagai bagian dari kehidupan sehari-hari. Melalui kegiatan ini, diharapkan siswa tidak hanya mampu menghafal, tetapi juga membiasakan akhlak Qur’ani dalam sikap dan perilaku.

                </p>
              
              </div>
            </CardContent>
          </Card>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card 
                key={value.title}
                className="shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-105 border-2 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Mission Statement */}
          <div className="mt-12 text-center p-8 bg-gradient-hero rounded-2xl shadow-elegant">
            <p className="text-xl md:text-2xl font-semibold text-primary-foreground leading-relaxed">
              "Hidup Berkah Bersama Al-Qur'an"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutEvent;
