import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function HoppersGame() {
  return (
    <div className="max-w-[96%] mx-auto w-full py-4 flex flex-col justify-start select-none animate-in fade-in duration-300">
      
      {/* Back button */}
      <div className="flex items-center justify-between mb-4">
        <Link
          to="/games/category/7"
          className="inline-flex items-center gap-2 text-sm font-black text-[#a16207] hover:text-[#F4B942] transition-colors uppercase tracking-wider font-display"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
          Back to Explorers Hub
        </Link>
      </div>

      {/* Frame wrapper with white-gold border matching style specification */}
      <div className="w-full bg-[#FFFCF8] border-2 border-[#FFD76A]/45 shadow-2xl rounded-[24px] overflow-hidden p-1.5">
        <iframe
          src="/games/hoppers-forest-quest/index.html"
          title="Hopper's Forest Quest"
          className="w-full rounded-[18px] bg-white border border-[#FFD76A]/20"
          style={{ height: "calc(100vh - 130px)", minHeight: "780px" }}
        />
      </div>

    </div>
  );
}
