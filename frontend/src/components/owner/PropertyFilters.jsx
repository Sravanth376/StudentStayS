function PropertyFilters({ filters, onFilterChange }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange(name, value);
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full lg:w-auto">
      {/* Type Filter */}
      <select
        name="propertyType"
        value={filters.propertyType}
        onChange={handleChange}
        className="rounded-2xl border border-gray-300 bg-white px-4 py-3.5 text-sm font-semibold text-gray-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
      >
        <option value="ALL">All Categories</option>
        <option value="HOSTEL">Hostel</option>
        <option value="PG">PG</option>
        <option value="APARTMENT">Apartment</option>
      </select>

      {/* Availability Filter */}
      <select
        name="availability"
        value={filters.availability}
        onChange={handleChange}
        className="rounded-2xl border border-gray-300 bg-white px-4 py-3.5 text-sm font-semibold text-gray-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
      >
        <option value="ALL">All Status</option>
        <option value="AVAILABLE">Available</option>
        <option value="OCCUPIED">Occupied</option>
      </select>

      {/* Gender Rules */}
      <select
        name="gender"
        value={filters.gender}
        onChange={handleChange}
        className="rounded-2xl border border-gray-300 bg-white px-4 py-3.5 text-sm font-semibold text-gray-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
      >
        <option value="ALL">All Genders</option>
        <option value="UNISEX">Unisex</option>
        <option value="BOYS">Boys Only</option>
        <option value="GIRLS">Girls Only</option>
      </select>

      {/* Sort Filter */}
      <select
        name="sortBy"
        value={filters.sortBy}
        onChange={handleChange}
        className="rounded-2xl border border-gray-300 bg-white px-4 py-3.5 text-sm font-semibold text-gray-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
      >
        <option value="NEWEST">Newest First</option>
        <option value="OLDEST">Oldest First</option>
        <option value="RENT_LOW_HIGH">Rent: Low to High</option>
        <option value="RENT_HIGH_LOW">Rent: High to Low</option>
      </select>
    </div>
  );
}

export default PropertyFilters;
