import { FaMap } from "react-icons/fa";

function MapSection({ lat, lng }) {
  return (
    <div className="space-y-4 pt-6 border-t border-gray-150">
      <h2 className="text-xl font-bold text-gray-905">Location Map</h2>
      <div className="bg-gray-50 border border-gray-250 aspect-video rounded-3xl overflow-hidden flex flex-col items-center justify-center text-center p-6 relative">
        <FaMap className="text-gray-300 text-5xl mb-3" />
        <h4 className="font-bold text-gray-805 text-sm">Interactive Map Location</h4>
        <p className="text-xs text-gray-450 mt-1 max-w-xs leading-normal">
          GPS coordinates: {lat || "16.5449"}, {lng || "81.5212"}. Location search maps will display here in future updates.
        </p>
      </div>
    </div>
  );
}

export default MapSection;
