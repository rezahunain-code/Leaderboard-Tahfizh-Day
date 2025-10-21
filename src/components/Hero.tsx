import { Button } from "@/components/ui/button";
import { ArrowDown, Trophy } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";
import bisLogo from "@/assets/bis-logo.png";

const Hero = () => {
  const scrollToLeaderboard = () => {
    document.getElementById('leaderboard')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-gradient-hero"></div>
      </div>

      {/* Decorative Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)`
        }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="flex flex-col items-center animate-fade-in">
          {/* Logo */}
          <div className="mb-8 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-elegant">
            <img 
              src={bisLogo} 
              alt="Bandung Islamic School Logo" 
              className="h-24 w-auto md:h-32"
            />
          </div>

          {/* Trophy Icon */}
          <div className="mb-6 p-4 bg-secondary/20 backdrop-blur-sm rounded-full">
            <Trophy className="h-12 w-12 md:h-16 md:w-16 text-secondary" />
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-4 drop-shadow-lg lg:leading-snug md:leading-snug leading-snug">
            Leaderboard <br/>
            Tahfizh Day
          </h1>
          
          {/* Arabic Title */}
          <h2 className="text-2xl md:text-4xl font-semibold text-primary-foreground/95 mt-3 mb-6 drop-shadow-md">
            Lomba Menghafal Al-Qur'an
          </h2>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-4 max-w-3xl drop-shadow-md">
            SD Bandung Islamic School
          </p>
          
          <p className="text-base md:text-lg text-primary-foreground/80 mb-12 max-w-2xl drop-shadow">
            Pantau peringkat dan skor hafalan peserta secara langsung
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="hero" 
              size="lg"
              onClick={scrollToLeaderboard}
              className="text-lg px-8 py-6 min-w-[200px]"
            >
              Lihat 10 Teratas
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              variant="hero-outline" 
              size="lg"
              onClick={scrollToLeaderboard}
              className="text-lg px-8 py-6 min-w-[200px]"
            >
              Lihat Semua Peserta
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-8 w-8 text-primary-foreground/60" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
