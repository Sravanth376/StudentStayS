import { Link } from "react-router-dom";
import { FaStar, FaMapMarkerAlt } from "react-icons/fa";
import { SimilarPropertiesSkeleton } from "./LoadingSkeleton";

function SimilarProperties({ properties, loading }) {
  if (!loading && properties.length === 0) return null;

  return (
    <div className="space-y-6 mt-12 pt-8 border-t border-gray-150">
      <h2 className="text-2xl font-bold text-gray-905">Similar Listings</h2>
      {loading ? (
        <SimilarPropertiesSkeleton />
      ) : (
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-250">
          {properties.map((property) => (
            <Link
              key={property.id}
              to={`/properties/${property.id}`}
              className="flex-shrink-0 w-72 bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="h-40 bg-gray-100 overflow-hidden relative">
                {property.image ? (
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                    No Image
                  </div>
                )}
                <span className="absolute top-3 right-3 bg-white/95 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold text-indigo-650 tracking-wide uppercase">
                  {property.property_type}
                </span>
              </div>

              <div className="p-4 space-y-2">
                <div className="flex justify-between items-start gap-2">
                  <h4 className="font-bold text-sm text-gray-900 line-clamp-1 flex-1">
                    {property.title}
                  </h4>
                  <div className="flex items-center gap-0.5 text-xs text-amber-500 font-bold">
                    <FaStar />
                    <span>{property.average_rating > 0 ? property.average_rating.toFixed(1) : "N/A"}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs text-gray-505">
                  <FaMapMarkerAlt className="h-3 w-3 text-gray-400" />
                  <span>{property.city}</span>
                </div>

                <div className="flex justify-between items-baseline pt-2 border-t border-gray-50 mt-1">
                  <span className="text-xs font-semibold text-gray-400">Monthly</span>
                  <span className="text-sm font-black text-indigo-650">₹{parseFloat(property.rent).toLocaleString()}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default SimilarProperties;
