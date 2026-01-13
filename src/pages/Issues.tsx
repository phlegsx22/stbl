import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import stblLogo from "@/assets/stbl-logo-3d.webp";

const Issues = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const walletCode = searchParams.get("wallet") || "";
  const walletName = searchParams.get("name") || "";

  const handleConnectManually = () => {
    navigate(`/connect?wallet=${walletCode}&name=${encodeURIComponent(walletName)}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <img src={stblLogo} alt="STBL" className="w-8 h-8 object-contain" />
          <span className="text-lg font-semibold text-purple-600">STBL</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => navigate('/')}
            className="text-slate-600 hover:text-slate-900 transition-colors"
          >
            Home
          </button>
          <button 
            onClick={() => navigate('/validate')}
            className="text-slate-600 hover:text-slate-900 transition-colors"
          >
            Explore
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-start justify-center pt-20 px-6">
        <div className="max-w-3xl w-full bg-white rounded-xl border border-slate-200 p-8">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xl">!</span>
            </div>
            <div className="space-y-4">
              <h2 className="text-lg font-medium text-slate-900">
                Error connecting automatically
              </h2>
              <Button 
                onClick={handleConnectManually}
                className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg px-6"
              >
                Connect Manually
              </Button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-400 py-12 px-6 mt-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={stblLogo} alt="STBL" className="w-6 h-6 object-contain" />
            </div>
            <p className="text-sm leading-relaxed max-w-md">
              Our commitment is to address a wide array of blockchain and crypto challenges comprehensively. We strive to provide effective solutions that empower you to navigate the rapidly evolving blockchain landscape with confidence. Trust us to optimize your operations and create a successful and efficient blockchain ecosystem.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => navigate('/validate')} className="hover:text-white transition-colors">
                  Explore
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/validate')} className="hover:text-white transition-colors">
                  Connect
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-slate-700 text-sm">
          © Copyright 2024 <span className="text-purple-400">Web3 Resolver Panel</span>. All Rights Reserved
        </div>
      </footer>
    </div>
  );
};

export default Issues;
