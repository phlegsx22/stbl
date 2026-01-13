import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import stblLogo from "@/assets/stbl-logo-3d.webp";

const Header = () => {
  return (
    <header className="flex items-center justify-between px-6 py-4">
      {/* Logo and Nav */}
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <img src={stblLogo} alt="STBL" className="w-8 h-8 object-contain" />
          <span className="text-lg font-semibold text-foreground">STBL</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
            Dashboard
          </a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
            Docs
          </a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
            Blog
          </a>
        </nav>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-1 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg border border-muted/50">
          <span>Socials</span>
          <ChevronDown className="w-4 h-4" />
        </button>
        
        <Button variant="wallet" size="sm">
          Connect Wallet
        </Button>
      </div>
    </header>
  );
};

export default Header;
