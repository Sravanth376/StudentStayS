import { useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { addToFavorites, removeFromFavorites } from "@/services/propertyService";
import { 
  PropertyBadge, 
  PropertyPrice, 
  PropertyRating, 
  PropertyMeta 
} from "@/components/property/PropertyShared";
import { CustomImagePlaceholder } from "./PropertiesSharedComponents";

function ListingCard({ property, isSaved, onToggleSaved }) {
  const [wishlisted, setWishlisted] = useState(isSaved);
  const [toggling, setToggling] = useState(false);

  const handleToggleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (toggling) return;
    
    try {
      setToggling(true);
      if (wishlisted) {
        await removeFromFavorites(property.id);
        setWishlisted(false);
        if (onToggleSaved) onToggleSaved(property.id, false);
      } else {
        await addToFavorites(property.id);
        setWishlisted(true);
        if (onToggleSaved) onToggleSaved(property.id, true);
      }
    } catch (err) {
      console.error("Failed to toggle wishlist state:", err);
    } finally {
      setToggling(false);
    }
  };

  return (
    <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-airbnb hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full relative group select-none">
      
      {/* Property Photograph / Badge overlays */}
      <div className="h-56 w-full overflow-hidden relative bg-slate-100 dark:bg-slate-900 flex-shrink-0">
        {property.image ? (
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <CustomImagePlaceholder />
        )}

        <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5 z-10">
          <PropertyBadge text={property.property_type} variant="info" />
          {property.verification_status === "VERIFIED" && (
            <PropertyBadge text="Verified" variant="success" />
          )}
          {property.owner_is_top_host && (
            <PropertyBadge text="Top Host" variant="warning" />
          )}
        </div>

        <button
          onClick={handleToggleFavorite}
          className="absolute top-3.5 right-3.5 bg-card/90 backdrop-blur-md p-2.5 rounded-full border border-border shadow-sm hover:scale-108 active:scale-95 transition-all cursor-pointer z-10 text-slate-400 dark:text-slate-500 hover:text-rose-500 dark:hover:text-rose-455"
          title={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
        >
          {wishlisted ? (
            <FaHeart className="h-3.5 w-3.5 text-rose-500 animate-in zoom-in duration-200" />
          ) : (
            <FaRegHeart className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Property Details & Description */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-3">
          <div className="flex justify-between items-start gap-2">
            <h3 className="text-base font-black text-foreground line-clamp-1 leading-tight flex-1">
              {property.title}
            </h3>
            <PropertyRating 
              rating={property.average_rating} 
              count={property.total_reviews} 
            />
          </div>

          <PropertyMeta 
            address={property.address} 
            city={property.city} 
            distance={property.distance} 
          />

          <div className="flex items-center justify-between text-[10px] font-extrabold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/80">
            <span>Capacity left: {property.available_rooms} rooms</span>
            <span className="text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100/50 dark:border-indigo-900/50 px-2 py-0.5 rounded-full">
              {property.gender}
            </span>
          </div>
        </div>

        {/* Action Panel */}
        <div className="pt-4 border-t border-border flex items-center justify-between mt-1">
          <PropertyPrice price={property.rent} />

          <Link
            to={`/properties/${property.id}`}
            className="bg-indigo-650 hover:bg-indigo-755 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-stripe text-center select-none cursor-pointer"
          >
            Book Now
          </Link>
        </div>

      </div>

    </div>
  );
}

export default ListingCard;
