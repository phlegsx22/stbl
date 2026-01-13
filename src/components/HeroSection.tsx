import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Timeline from "./Timeline";
import stblLogo from "@/assets/stbl-logo-3d.webp";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="flex-1 flex items-center px-6 md:px-16 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-center w-full max-w-7xl mx-auto">
        {/* Left side - Content */}
        <div className="space-y-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-tight">
            A stablecoin that lets<br />
            you spend and earn.
          </h1>
          
          <Timeline />
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button variant="primary" size="lg">
              Connect Wallet
            </Button>
            <Button 
              variant="validate" 
              size="lg"
              onClick={() => navigate('/validate')}
            >
              Validate
            </Button>
          </div>
        </div>

        {/* Right side - 3D Logo */}
        <div className="flex justify-center md:justify-end">
          <img 
            src={stblLogo} 
            alt="STBL 3D Logo" 
            className="w-80 h-80 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px] object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
