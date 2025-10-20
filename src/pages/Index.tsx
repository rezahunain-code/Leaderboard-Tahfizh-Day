import Hero from "@/components/Hero";
import Leaderboard from "@/components/Leaderboard";
import TeacherAccess from "@/components/TeacherAccess";
import HowItWorks from "@/components/HowItWorks";
import AboutEvent from "@/components/AboutEvent";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <Leaderboard />
      <TeacherAccess />
      <HowItWorks />
      <AboutEvent />
    </main>
  );
};

export default Index;
