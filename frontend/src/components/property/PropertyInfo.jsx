import {
  FaAward,
  FaBed,
  FaCalendarCheck,
  FaCheckCircle,
  FaClock,
  FaMapMarkerAlt,
  FaRoute,
  FaShieldAlt,
  FaWalking,
} from "react-icons/fa";
import { PropertyBadge, PropertyRating } from "./PropertyShared";

function PropertyInfo({ property, showContactInfo, campusLabel = "campus" }) {
  const formattedDate = new Date(property.created_at).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
  });

  const verificationStatus = property.verification_status || "PENDING";

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-2.5">
          <PropertyBadge text={property.property_type} variant="info" />
          <PropertyBadge
            text={property.gender === "UNISEX" ? "Unisex Accommodation" : `${property.gender} only`}
            variant="rose"
          />
          {verificationStatus === "VERIFIED" ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700">
              <FaCheckCircle className="h-3 w-3" />
              Verified Property
            </span>
          ) : verificationStatus === "PENDING" ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-700">
              <FaClock className="h-3 w-3" />
              Pending Verification
            </span>
          ) : null}
          {property.owner_is_top_host && (
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 text-[11px] font-extrabold text-indigo-700">
              <FaAward className="h-3 w-3" />
              Top Host
            </span>
          )}
        </div>

        <div className="flex justify-between items-start gap-4">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-foreground tracking-tight flex-1">
            {property.title}
          </h1>
          <div className="mt-1">
            <PropertyRating rating={property.average_rating} count={property.total_reviews} />
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-gray-500 mt-2">
          <FaMapMarkerAlt className="text-gray-400 h-4.5 w-4.5 flex-shrink-0" />
          <span className="text-sm font-semibold">
            {property.address}, {property.city}
          </span>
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
        {property.distance !== null && property.distance !== undefined && (
          <div className="flex items-center gap-3">
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
              <FaRoute className="text-indigo-600 h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                Distance to {campusLabel}
              </p>
              <p className="text-sm font-extrabold text-gray-800">
                {Number(property.distance).toFixed(1)} km
              </p>
              {property.walk_minutes && (
                <p className="text-[11px] text-gray-500 font-medium flex items-center gap-1">
                  <FaWalking className="h-3 w-3" /> ~{property.walk_minutes} min walk · {property.bike_minutes} min ride
                </p>
              )}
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
        <h2 className="text-xl font-bold text-gray-900 dark:text-foreground">About this accommodation</h2>
        <p className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line">
          {property.description}
        </p>
      </div>

      {property.house_rules && (
        <div className="space-y-2 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
          <h3 className="text-sm font-extrabold text-gray-900 dark:text-foreground uppercase tracking-wide">
            House Rules
          </h3>
          <p className="text-xs text-gray-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
            {property.house_rules}
          </p>
        </div>
      )}

      <div className="pt-6 border-t border-gray-150 space-y-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-foreground">Meet your Host</h2>
        <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-3xl p-5 flex items-center gap-4 shadow-sm">
          <div className="h-12 w-12 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-extrabold text-lg flex items-center justify-center flex-shrink-0 uppercase">
            {property.owner_name ? property.owner_name[0] : "H"}
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-extrabold text-gray-900 dark:text-foreground">
                {property.owner_name || "Host Representative"}
              </p>
              {property.owner_verified && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                  <FaShieldAlt className="h-2.5 w-2.5" />
                  ID Verified Host
                </span>
              )}
              {property.owner_is_top_host && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded-full">
                  <FaAward className="h-2.5 w-2.5" />
                  Top Host
                </span>
              )}
            </div>
            {showContactInfo ? (
              <div className="text-xs text-gray-600 dark:text-slate-300 mt-1.5 space-y-1">
                <p>
                  Email: <span className="font-semibold text-gray-850">{property.owner_email}</span>
                </p>
                {property.owner_phone && (
                  <p>
                    Phone: <span className="font-semibold text-gray-850">{property.owner_phone}</span>
                  </p>
                )}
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
