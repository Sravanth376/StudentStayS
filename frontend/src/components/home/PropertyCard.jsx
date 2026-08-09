import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { 
  PropertyImage, 
  PropertyBadge, 
  PropertyPrice, 
  PropertyRating, 
  PropertyMeta 
} from "@/components/property/PropertyShared";

function PropertyCard({ property }) {
  return (
    <Link to={`/properties/${property.id}`}>
      <Card className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm hover:shadow-airbnb hover:-translate-y-1 transition-all duration-300 select-none">
        
        <PropertyImage 
          src={property.image} 
          title={property.title} 
          className="h-56"
        >
          <div className="absolute left-3 top-3 flex items-center gap-1.5 z-10">
            <PropertyBadge text={property.property_type} variant="info" />
            <PropertyBadge text="Verified" variant="success" />
          </div>
          
          <button
            className="absolute right-3 top-3 rounded-full bg-card/90 backdrop-blur-md p-2.5 shadow-sm transition hover:scale-108 active:scale-95 cursor-pointer text-slate-400 dark:text-slate-500 hover:text-rose-500 dark:hover:text-rose-455 z-10 border border-border"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <FaHeart className="h-4 w-4 transition-colors" />
          </button>
        </PropertyImage>

        <CardContent className="space-y-4 p-5">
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

          <div className="flex items-center justify-between pt-3 border-t border-border mt-1">
            <PropertyPrice price={property.rent} />
            <span className="text-[10px] font-extrabold uppercase tracking-wide text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100/50 dark:border-indigo-900/50 px-3 py-1 rounded-full">
              {property.gender}
            </span>
          </div>
        </CardContent>

      </Card>
    </Link>
  );
}

export default PropertyCard;