import { Card, CardContent } from "@/components/ui/card";
import { LogIn, PenTool, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: LogIn,
    title: "Login dengan Kode Kelas",
    description: "Guru memasukkan kode kelas yang telah diberikan untuk mengakses form input skor",
    number: 1,
  },
  {
    icon: PenTool,
    title: "Input Skor Peserta",
    description: "Masukkan skor hafalan untuk setiap peserta dari kelas yang diampu",
    number: 2,
  },
  {
    icon: TrendingUp,
    title: "Update Real-Time",
    description: "Skor otomatis ditampilkan di papan peringkat dan dapat dilihat secara langsung",
    number: 3,
  },
];

const HowItWorks = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Cara Kerja
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Proses sederhana untuk memperbarui dan melihat peringkat peserta
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card 
              key={step.number}
              className="relative shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-105 border-2 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Step Number Badge */}
              <div className="absolute -top-4 -right-4 h-12 w-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold shadow-elegant">
                {step.number}
              </div>

              <CardContent className="p-6 md:p-8 text-center">
                {/* Icon */}
                <div className="mx-auto mb-6 p-4 bg-primary/10 rounded-full w-fit">
                  <step.icon className="h-10 w-10 md:h-12 md:w-12 text-primary" />
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Connection Lines (Desktop Only) */}
        <div className="hidden md:block max-w-5xl mx-auto relative -mt-32 mb-32 pointer-events-none">
          <svg 
            className="w-full h-8" 
            viewBox="0 0 1000 50" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M 200 25 L 450 25" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeDasharray="5,5"
              className="text-primary/30"
            />
            <path 
              d="M 550 25 L 800 25" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeDasharray="5,5"
              className="text-primary/30"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
