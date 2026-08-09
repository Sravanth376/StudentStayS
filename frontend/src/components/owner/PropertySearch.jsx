import { FaSearch } from "react-icons/fa";

function PropertySearch({ searchTerm, onSearchChange }) {
  return (
    <div className="relative flex-1 w-full">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
        <FaSearch className="h-4 w-4" />
      </div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full rounded-2xl border border-gray-300 bg-white py-3.5 pl-11 pr-4 text-sm font-medium text-gray-905 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
        placeholder="Search properties by title, city, or address..."
      />
    </div>
  );
}

export default PropertySearch;
