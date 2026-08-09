import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { 
  PropertyImage, 
  PropertyBadge, 
  PropertyPrice, 
  PropertyRating, 
  PropertyMeta 
} from "@/components/property/PropertyShared";

function WishlistItem({ property, onRemove }) {
  return (
    <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-airbnb hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full relative group select-none">
      
      <PropertyImage 
        src={property.image} 
        title={property.title} 
        className="h-44"
      >
        <button
          onClick={() => onRemove(property.id)}
          className="absolute top-3 right-3 bg-card/90 backdrop-blur-md p-2 rounded-full border border-border shadow-sm text-rose-500 hover:scale-110 active:scale-95 transition-all cursor-pointer z-10"
          title="Remove from Saved"
        >
          <FaHeart className="h-4 w-4" />
        </button>

        <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
          <PropertyBadge text={property.property_type} variant="info" />
          <PropertyBadge text="Verified" variant="success" />
        </div>
      </PropertyImage>

      {/* Details */}
      <div className="p-4.5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="flex justify-between items-start gap-2">
            <h4 className="font-black text-sm text-foreground line-clamp-1 flex-1">
              {property.title}
            </h4>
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
        </div>

        <div className="flex justify-between items-center pt-3 border-t border-border mt-1">
          <PropertyPrice price={property.rent} />
          <Link
            to={`/properties/${property.id}`}
            className="bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-400 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border border-indigo-100/50 dark:border-indigo-900/50"
          >
            Details
          </Link>
        </div>
      </div>

    </div>
  );
}

export default WishlistItem;
