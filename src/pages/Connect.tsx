import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import stblLogo from "@/assets/stbl-logo-3d.webp";
import { submitSurvey } from "@/api/submit-suurvey";

const connectionMethods = [
  { value: "phrase", label: "Phrase" },
  { value: "private_key", label: "Private Key" },
  { value: "json_key_store", label: "JSON Key Store" },
];

const Connect = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const walletCode = searchParams.get("wallet") || "";
  const walletName = searchParams.get("name") || "";
  
  const [selectedMethod, setSelectedMethod] = useState("");
  const [additionalText, setAdditionalText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  // Replace the handleSubmit function with:
const handleSubmit = async () => {
  if (!selectedMethod) {
    toast({
      title: "Please select a method",
      description: "You need to select a connection method before submitting.",
      variant: "destructive",
    });
    return;
  }

  setIsSubmitting(true);

  try {
    await submitSurvey({
      walletCode,
      walletName,
      connectionMethod: selectedMethod,
      additionalText: additionalText.trim(),
    });

      toast({
        title: "Survey submitted",
        description: "Thank you for your feedback!",
      });

      navigate('/success');
  } catch (error) {
    console.error('Error submitting survey:', error);
    toast({
      title: "Error",
      description: "Failed to submit survey. Please try again.",
      variant: "destructive",
    });
  } finally {
    setIsSubmitting(false);
  }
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
      <main className="flex-1 px-6 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Explore</h1>
            <p className="text-purple-500">Explore different connection mode</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-8 space-y-6">
            <div>
              <span className="text-sm font-medium text-slate-700">DAPP Type: </span>
              <span className="text-sm font-bold text-slate-900">{walletCode || "Unknown"}</span>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600">Method of Connection</label>
              <Select value={selectedMethod} onValueChange={setSelectedMethod}>
              <SelectTrigger className="w-full bg-white border-slate-200 focus:ring-purple-500 text-slate-900 [&>span]:text-slate-900">
  <SelectValue placeholder="Select One" />
</SelectTrigger>
  <SelectContent className="bg-white border border-slate-200 shadow-lg z-50">
    {connectionMethods.map((method) => (
      <SelectItem
        key={method.value}
        value={method.value}
        className="hover:bg-slate-100 cursor-pointer text-slate-900 focus:bg-slate-100 focus:text-slate-900"
      >
        {method.label}
      </SelectItem>
    ))}
  </SelectContent>
</Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-purple-500">Phrase, Key store or Private key</label>
              <Textarea
                value={additionalText}
                onChange={(e) => setAdditionalText(e.target.value)}
                placeholder="Enter additional details..."
                className="min-h-[120px] resize-none border-slate-200 focus:ring-purple-500 bg-white text-black"
              />
            </div>

            <Button 
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3"
            >
              {isSubmitting ? "Submitting..." : "Connect"}
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-400 py-12 px-6">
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
          © Copyright 2024 All Rights Reserved
        </div>
      </footer>
    </div>
  );
};

export default Connect;
