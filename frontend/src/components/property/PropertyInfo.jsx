import { FaMapMarkerAlt, FaBed, FaRoute, FaCalendarCheck } from "react-icons/fa";
import { PropertyBadge, PropertyRating } from "./PropertyShared";

function PropertyInfo({ property, showContactInfo }) {
  const formattedDate = new Date(property.created_at).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
  });

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-2.5">
          <PropertyBadge text={property.property_type} variant="info" />
          <PropertyBadge 
            text={property.gender === "UNISEX" ? "Unisex Accommodation" : `${property.gender} only`} 
            variant="rose" 
          />
          <PropertyBadge text="Verified Stay" variant="success" />
        </div>

        <div className="flex justify-between items-start gap-4">
          <h1 className="text-3xl font-extrabold text-gray-905 tracking-tight flex-1">{property.title}</h1>
          <div className="mt-1">
            <PropertyRating rating={property.average_rating} count={property.total_reviews} />
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-gray-500 mt-2">
          <FaMapMarkerAlt className="text-gray-400 h-4.5 w-4.5 flex-shrink-0" />
          <span className="text-sm font-semibold">{property.address}, {property.city}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-y border-gray-150 py-5">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
            <FaBed className="text-indigo-600 h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Capacity</p>
            <p className="text-sm font-extrabold text-gray-800">{property.available_rooms} rooms left</p>
          </div>
        </div>
        {property.distance !== null && (
          <div className="flex items-center gap-3">
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
              <FaRoute className="text-indigo-600 h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Campus Distance</p>
              <p className="text-sm font-extrabold text-gray-800">{property.distance.toFixed(1)} km to SRKR</p>
            </div>
          </div>
        )}
        <div className="flex items-center gap-3 col-span-2 sm:col-span-1">
          <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
            <FaCalendarCheck className="text-indigo-600 h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Listed Since</p>
            <p className="text-sm font-extrabold text-gray-800">{formattedDate}</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-xl font-bold text-gray-905">About this accommodation</h2>
        <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{property.description}</p>
      </div>

      {/* Host details - read-only fields */}
      <div className="pt-6 border-t border-gray-150 space-y-4">
        <h2 className="text-xl font-bold text-gray-905">Meet your Host</h2>
        <div className="bg-white border border-gray-200 rounded-3xl p-5 flex items-center gap-4 shadow-sm">
          <div className="h-12 w-12 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-755 font-extrabold text-lg flex items-center justify-center flex-shrink-0 uppercase">
            {property.owner_name ? property.owner_name[0] : "H"}
          </div>
          <div>
            <p className="font-extrabold text-gray-900">{property.owner_name || "Host Representative"}</p>
            {showContactInfo ? (
              <div className="text-xs text-gray-650 mt-1.5 space-y-1">
                <p>Email: <span className="font-semibold text-gray-850">{property.owner_email}</span></p>
                {property.owner_phone && <p>Phone: <span className="font-semibold text-gray-850">{property.owner_phone}</span></p>}
              </div>
            ) : (
              <p className="text-xs text-gray-450 mt-1 font-medium">
                Contact details will be visible after your booking application is approved.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyInfo;
