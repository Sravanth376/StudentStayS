import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getMyProperties, deleteProperty, getOwnerDashboard } from "@/services/propertyService";
import PropertyStats from "@/components/owner/PropertyStats";
import PropertySearch from "@/components/owner/PropertySearch";
import PropertyFilters from "@/components/owner/PropertyFilters";
import PropertyCard from "@/components/owner/PropertyCard";
import LoadingSkeleton from "@/components/owner/LoadingSkeleton";
import EmptyState from "@/components/owner/EmptyState";
import DeleteConfirmationModal from "@/components/common/DeleteConfirmationModal";

function MyProperties() {
  const [properties, setProperties] = useState([]);
  const [stats, setStats] = useState(null);
  const [loadingListings, setLoadingListings] = useState(true);
  const [loadingStats, setLoadingStats] = useState(true);
  const [confirmDeleteProperty, setConfirmDeleteProperty] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    propertyType: "ALL",
    availability: "ALL",
    gender: "ALL",
    sortBy: "NEWEST",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const navigate = useNavigate();

  const fetchStats = async () => {
    try {
      setLoadingStats(true);
      const data = await getOwnerDashboard();
      setStats(data);
    } catch (err) {
      console.error("Error loading stats:", err);
    } finally {
      setLoadingStats(false);
    }
  };

  const fetchListings = useCallback(async () => {
    try {
      setLoadingListings(true);
      setError("");

      const params = {
        page: currentPage,
        search: searchTerm,
        property_type: filters.propertyType,
        availability: filters.availability,
        gender: filters.gender,
        ordering: filters.sortBy,
      };

      const response = await getMyProperties(params);
      setProperties(response.results || []);
      setTotalCount(response.count || 0);
    } catch (err) {
      console.error("Error fetching properties:", err);
      setError("Failed to load listings. Please check your network connection.");
    } finally {
      setLoadingListings(false);
    }
  }, [currentPage, searchTerm, filters]);

  // Sync parameter alterations with the listings fetch API
  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  // Sync statistics summary on load
  useEffect(() => {
    fetchStats();
  }, []);

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
    setCurrentPage(1); // Reset page selection on filter alteration
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1); // Reset page selection on search query change
  };

  const handleDeleteClick = (property) => {
    setConfirmDeleteProperty(property);
  };

  const handleConfirmDelete = async () => {
    if (!confirmDeleteProperty) return;
    const id = confirmDeleteProperty.id;

    try {
      setDeletingId(id);
      setError("");
      await deleteProperty(id);
      setConfirmDeleteProperty(null);
      // Re-trigger dashboard stats and paginated listings sync
      fetchStats();
      fetchListings();
    } catch (err) {
      console.error(err);
      setError("Failed to delete property. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const totalPages = Math.ceil(totalCount / 5);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 relative min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Host Properties</h1>
          <p className="mt-2 text-sm text-gray-500">
            Monitor listings, manage availability status, and modify rentals in real time.
          </p>
        </div>
        <button
          onClick={() => navigate("/add-property")}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-2xl text-sm font-semibold transition-all shadow-sm cursor-pointer self-start sm:self-center"
        >
          Add New Property
        </button>
      </div>

      {error && (
        <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700 flex justify-between items-center">
          <span>{error}</span>
          <button
            onClick={fetchListings}
            className="underline hover:text-red-950 font-bold ml-4 cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Stats Summary Panel */}
      {!loadingStats && stats && <PropertyStats stats={stats} />}

      {/* Search and Filters Controls */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 bg-gray-50/50 p-4 border border-gray-200 rounded-2xl mb-8">
        <PropertySearch searchTerm={searchTerm} onSearchChange={handleSearchChange} />
        <PropertyFilters filters={filters} onFilterChange={handleFilterChange} />
      </div>

      {/* Results Segment */}
      {loadingListings ? (
        <LoadingSkeleton />
      ) : totalCount === 0 ? (
        <div className="max-w-xl mx-auto pt-10">
          <EmptyState
            title={searchTerm || filters.propertyType !== "ALL" || filters.availability !== "ALL" || filters.gender !== "ALL" ? "No matching listings" : "No properties listed yet"}
            description={
              searchTerm || filters.propertyType !== "ALL" || filters.availability !== "ALL" || filters.gender !== "ALL"
                ? "We couldn't find any properties matching your current search criteria. Try modifying your filter rules or search query."
                : "You have not created any property profiles. Start adding your PG, Hostel, or Apartments to receive bookings from students nearby."
            }
          >
            {!(searchTerm || filters.propertyType !== "ALL" || filters.availability !== "ALL" || filters.gender !== "ALL") && (
              <button
                onClick={() => navigate("/add-property")}
                className="mt-2 bg-indigo-650 hover:bg-indigo-750 text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-sm transition-all cursor-pointer"
              >
                Add Your First Property
              </button>
            )}
          </EmptyState>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onEdit={(id) => navigate(`/owner/properties/${id}/edit`)}
                onDelete={handleDeleteClick}
              />
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12 pt-6 border-t border-gray-150">
              <button
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-xl border border-gray-300 text-sm font-semibold hover:bg-gray-50 text-gray-700 disabled:opacity-40 disabled:hover:bg-white cursor-pointer transition-colors"
              >
                Previous
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`h-9 w-9 flex items-center justify-center rounded-xl text-sm font-bold transition-all cursor-pointer ${
                        currentPage === pageNum
                          ? "bg-indigo-600 text-white"
                          : "border border-transparent hover:border-gray-300 hover:bg-gray-50 text-gray-700"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-xl border border-gray-300 text-sm font-semibold hover:bg-gray-50 text-gray-700 disabled:opacity-40 disabled:hover:bg-white cursor-pointer transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={confirmDeleteProperty !== null}
        onClose={() => setConfirmDeleteProperty(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Property Listing?"
        description={
          confirmDeleteProperty
            ? `Are you sure you want to delete "${confirmDeleteProperty.title}"? All bookings and records linked to this property will be lost.`
            : ""
        }
        loading={deletingId !== null}
      />
    </div>
  );
}

export default MyProperties;