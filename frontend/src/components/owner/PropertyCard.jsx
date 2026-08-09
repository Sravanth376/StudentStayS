import { Link } from "react-router-dom";
import { FaBed, FaRegCalendarAlt } from "react-icons/fa";
import { 
  PropertyImage, 
  PropertyBadge, 
  PropertyPrice, 
  PropertyRating, 
  PropertyMeta 
} from "@/components/property/PropertyShared";

function PropertyCard({ property, onEdit, onDelete }) {
  const isAvailable = property.is_available && property.available_rooms > 0;
  const formattedDate = new Date(property.created_at).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-airbnb hover:-translate-y-1 transition-all duration-300 flex flex-col h-full select-none">
      
      <PropertyImage 
        src={property.image} 
        title={property.title} 
        className="h-48"
      >
        <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
          <PropertyBadge 
            text={isAvailable ? "Available" : "Occupied"} 
            variant={isAvailable ? "success" : "rose"} 
          />
          <PropertyBadge text={property.property_type} variant="info" />
        </div>
      </PropertyImage>

      {/* Property Details */}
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

          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-100/50 dark:border-slate-800/80">
            <div className="flex items-center gap-1.5">
              <FaBed className="text-slate-405 dark:text-slate-500 h-4 w-4" />
              <span>Rooms left: {property.available_rooms}</span>
            </div>
            <div className="flex items-center gap-1.5 border-l border-slate-200 dark:border-slate-800 pl-3">
              <FaRegCalendarAlt className="text-slate-405 dark:text-slate-500 h-3.5 w-3.5" />
              <span>Listed {formattedDate}</span>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-border flex items-center justify-between mt-1">
          <PropertyPrice price={property.rent} />

          <div className="flex items-center gap-1.5">
            <Link
              to={`/properties/${property.id}`}
              className="bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-border px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              View
            </Link>
            <button
              onClick={() => onEdit(property.id)}
              className="bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-400 border border-indigo-100/50 dark:border-indigo-900/50 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(property)}
              className="bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-455 border border-rose-100/50 dark:border-rose-900/50 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              Delete
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}

export default PropertyCard;
