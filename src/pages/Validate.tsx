import { useNavigate } from "react-router-dom";
import stblLogo from "@/assets/stbl-logo-3d.webp";

interface WalletOption {
  name: string;
  icon: string;
  code: string;
}

const wallets: WalletOption[] = [
  { name: "MetaMask", icon: "🦊", code: "MM" },
  { name: "Ledger", icon: "📟", code: "LG" },
  { name: "Trezor", icon: "🔐", code: "TZ" },
  { name: "Trust Wallet", icon: "💎", code: "TW" },
  { name: "WalletConnect", icon: "🔗", code: "WC" },
  { name: "Stacks", icon: "⚡", code: "ST" },
  { name: "Safepal", icon: "🛡️", code: "SP" },
  { name: "Exodus", icon: "🚀", code: "EX" },
  { name: "Atomic", icon: "⚛️", code: "AT" },
  { name: "Gem Wallet", icon: "💠", code: "GW" },
  { name: "Phantom", icon: "👻", code: "PH" },
  { name: "Wasabi", icon: "🟢", code: "WS" },
  { name: "Binance", icon: "🟡", code: "BN" },
  { name: "Arbitrum", icon: "🔵", code: "AR" },
];

const Validate = () => {
  const navigate = useNavigate();

  const handleWalletClick = (wallet: WalletOption) => {
    navigate(`/issues?wallet=${wallet.code}&name=${encodeURIComponent(wallet.name)}`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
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
          <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">
            Connect
          </a>
          <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">
            Contact
          </a>
          <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">
            FAQ
          </a>
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-purple-600 mb-3">Connection Page</h1>
          <p className="text-slate-600">
            Connect with one of our available providers or create a new one.
          </p>
        </div>

        {/* Wallet Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {wallets.map((wallet) => (
            <button
              key={wallet.name}
              onClick={() => handleWalletClick(wallet)}
              className="flex flex-col items-center justify-center p-6 bg-white rounded-xl border border-slate-200 hover:border-purple-300 hover:shadow-lg transition-all duration-200 group"
            >
              <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                {wallet.icon}
              </span>
              <span className="text-purple-600 font-medium">{wallet.name}</span>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Validate;
