import { Link } from "react-router-dom";
import Fortnite from "../assets/fortnite.png";
import ShoppingCartIcon from "../assets/shopping-cart.png";
import ClashofClans from "../assets/clash-of-clans.webp";
import ClashRoyale from "../assets/clash-royale.webp";

function DealsCard({ image, title, description, buttonText, showIcon, linkTo }) {
  return (
    <div className="flex flex-col gap-4 text-white">
      {/* Image Container */}
      <div className="overflow-hidden rounded-xl aspect-video">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer" 
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2">
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
          {description}
        </p>
      </div>

      {/* Button */}
      <Link
        to={linkTo}
        className="flex items-center justify-center gap-2 w-fit px-6 py-2.5 bg-green-400 hover:bg-green-300 transition-colors rounded-lg font-medium text-sm text-black mt-auto"
      >
      {buttonText}
      {showIcon && (
      <img src={ShoppingCartIcon} alt="cart" className="w-4 h-4" />
      )}
      </Link>
    </div>
  );
}

export default function Deals() {
  return (
    <div className="bg-slate-950  ml-1.5 mr-1.5 mt-3 rounded-2xl mb-1.5 p-8">
      
  
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-8 flex items-center gap-3">
        <span className="text-white">Hot</span>
        <span className="text-green-400">Deals</span>
        <div className="flex-1 h-0.5 bg-gradient-to-r from-green-400/60 to-transparent ml-4"></div>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        
        <DealsCard 
          image={Fortnite}
          title="Fortnite"
          description="Check out the latest updates in Fortnite, from classic Battle Royale to Blitz and Delulu. There's always something new!"
          buttonText="See In Store"
          showIcon={true}
          linkTo="/store"
        />

        <DealsCard 
          image={ClashofClans}
          title="Clash of clans"
          description="The Clash of Clans Gold Pass is a seasonal subscription that unlocks exclusive rewards and powerful boosts to accelerate your progress"
          buttonText="See In Store"
          showIcon={true}
          linkTo="/store"
        />

        <DealsCard 
          image={ClashRoyale}
          title="Clash Royale"
          description="Pass Royale in Clash Royale is a seasonal battle pass that offers exclusive rewards and perks for players who purchase the Diamond Pass"
          buttonText="See In Store"
          showIcon={true}
          linkTo="/store"
        />

      </div>
    </div>
  );
}