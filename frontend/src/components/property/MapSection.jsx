import { FaExternalLinkAlt, FaMapMarkerAlt, FaWalking, FaMotorcycle } from "react-icons/fa";

function MapSection({ lat, lng, distance, walkMinutes, bikeMinutes, campusLabel = "campus" }) {
  const parsedLat = lat ? parseFloat(lat) : 16.5449;
  const parsedLng = lng ? parseFloat(lng) : 81.5212;
  const delta = 0.006;

  const bbox = `${parsedLng - delta},${parsedLat - delta},${parsedLng + delta},${parsedLat + delta}`;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${parsedLat},${parsedLng}`;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${parsedLat},${parsedLng}`;

  return (
    <div className="space-y-4 pt-6 border-t border-gray-150">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-foreground">Location & Distance</h2>
          {distance !== null && distance !== undefined && (
            <p className="text-xs text-gray-500 mt-1 flex flex-wrap items-center gap-3 font-medium">
              <span className="inline-flex items-center gap-1 font-bold text-indigo-600">
                <FaMapMarkerAlt /> {Number(distance).toFixed(2)} km from {campusLabel}
              </span>
              {walkMinutes && (
                <span className="inline-flex items-center gap-1">
                  <FaWalking /> ~{walkMinutes} min walk
                </span>
              )}
              {bikeMinutes && (
                <span className="inline-flex items-center gap-1">
                  <FaMotorcycle /> ~{bikeMinutes} min ride
                </span>
              )}
            </p>
          )}
        </div>
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 border border-indigo-200 bg-indigo-50 px-3 py-1.5 rounded-xl transition-colors"
        >
          <span>Open in Maps</span>
          <FaExternalLinkAlt className="h-3 w-3" />
        </a>
      </div>

      <div className="bg-gray-50 border border-gray-200 dark:border-border aspect-video rounded-3xl overflow-hidden shadow-xs">
        <iframe
          title="Property location map"
          src={osmEmbedUrl}
          className="w-full h-full border-0"
          loading="lazy"
        />
      </div>
      <p className="text-[11px] text-gray-400 font-medium">
        GPS Coordinates: {parsedLat.toFixed(6)}, {parsedLng.toFixed(6)}
      </p>
    </div>
  );
}

export default MapSection;
