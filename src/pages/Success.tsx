import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import stblLogo from "@/assets/stbl-logo-3d.webp";

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
        <div className="flex items-center justify-center gap-3">
          <div className="w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
          <h2 className="text-xl font-semibold text-slate-900">Verification Pending</h2>
        </div>
      </div>
    </div>
  );
};

export default Success;
