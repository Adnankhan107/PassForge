import { useState } from "react";
import { passes } from "../data/Passes";
import PassCard from "../components/PassCard";

function Store() {
  const [activeFilter, setActiveFilter] = useState("All");
  const categories = ["All", "Fortnite", "Clash Royale", "Clash of Clans"];

  const filteredPasses =
    activeFilter === "All"
      ? passes
      : passes.filter(pass => pass.game === activeFilter);

  return (
    <div className="mt-10 mx-[6px] flex flex-col items-center">
      
      <div className="w-full max-w-7xl">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-5">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Store
          </h1>

          <div className="flex gap-3 pb-2 overflow-x-auto sm:pb-0 scrollbar-hide">
            {categories.map(game => (
              <button
                key={game}
                onClick={() => setActiveFilter(game)}
                className={`px-5 py-2 text-sm font-semibold rounded-full transition-all duration-200 whitespace-nowrap border ${
                  activeFilter === game
                    ? "bg-green-400 text-black border-green-400 shadow-sm shadow-green-400/20"
                    : "bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700 hover:text-white"
                }`}
              >
                {game}
              </button>
            ))}
          </div>
        </div>

        {filteredPasses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPasses.map(pass => (
              <PassCard key={pass.id} {...pass} />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center py-20 text-gray-400 border border-dashed border-gray-800 rounded-2xl">
            No passes found for this game right now.
          </div>
        )}

      </div>
    </div>
  );
}

export default Store;