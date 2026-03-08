import Heroimg from "../assets/heroimg.jpg";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="rounded-2xl mt-3.5 mr-1.5 ml-1.5 bg-slate-950 text-white">
      
      {/* main container */}
      <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12">
        
        {/* LEFT — Image */}
        <div className="flex-1">
          <img
            src={Heroimg}
            alt="PassForge hero"
            className="w-full h-[60vh] object-cover rounded-2xl"
          />
        </div>

        {/* RIGHT — Text */}
        <div className="flex-1 space-y-6">
          
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Buy Game Passes <span className="text-green-400">Smarter</span>
          </h1>

          <p className="text-gray-400 text-lg max-w-lg">
            PassForge is a modern platform where gamers can discover and purchase
            gold passes, royal passes, and exclusive in-game deals at discounted
            prices. Built for speed, simplicity, and gamers who want the best value.
          </p>

          {/* Buttons */}
          <div className="flex gap-4">
            <Link to="/store"
              className="px-6 py-3 rounded-lg bg-green-400 text-black font-semibold
                         hover:bg-green-300 transition duration-200"
            >
              Explore Store
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Home;
