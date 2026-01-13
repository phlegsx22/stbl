import AnimatedGrid from "@/components/AnimatedGrid";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      {/* Purple border container */}
      <div className="min-h-screen m-3 md:m-4 rounded-2xl border-4 border-primary/70 overflow-hidden relative border-glow">
        {/* Animated Grid Background */}
        <AnimatedGrid />
        
        {/* Content */}
        <div className="relative z-10 flex flex-col min-h-[calc(100vh-2rem)]">
          <Header />
          <HeroSection />
        </div>
      </div>
    </div>
  );
};

export default Index;
